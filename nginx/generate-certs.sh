#!/bin/sh
set -eu

frontend_cert_dir=/etc/nginx/ssl
backend_cert_dir=/etc/backend-tls
mkdir -p "$frontend_cert_dir" "$backend_cert_dir"

if [ -s "$frontend_cert_dir/ca.crt" ] &&
   [ -s "$backend_cert_dir/backend.crt" ] &&
   [ -s "$backend_cert_dir/backend.key" ] &&
   [ -s "$frontend_cert_dir/frontend.crt" ] &&
   [ -s "$frontend_cert_dir/frontend.key" ]; then
    exit 0
fi

if [ -e "$frontend_cert_dir/ca.crt" ]; then
    echo "Incomplete TLS certificate volumes; remove the project frontend_tls_data and backend_tls_data volumes and retry." >&2
    exit 1
fi

umask 077
openssl req -x509 -newkey rsa:3072 -sha256 -days 3650 -nodes \
    -keyout "$frontend_cert_dir/ca.key" \
    -out "$frontend_cert_dir/ca.crt" \
    -subj "/CN=Side Quest local development CA" \
    -addext "basicConstraints=critical,CA:TRUE" \
    -addext "keyUsage=critical,keyCertSign,cRLSign"

openssl req -new -newkey rsa:2048 -nodes \
    -keyout "$backend_cert_dir/backend.key" \
    -out "$backend_cert_dir/backend.csr" \
    -subj "/CN=backend" \
    -addext "subjectAltName=DNS:backend"
openssl x509 -req -in "$backend_cert_dir/backend.csr" \
    -CA "$frontend_cert_dir/ca.crt" -CAkey "$frontend_cert_dir/ca.key" -CAcreateserial \
    -out "$backend_cert_dir/backend.crt" -days 365 -sha256 -copy_extensions copy

openssl req -new -newkey rsa:2048 -nodes \
    -keyout "$frontend_cert_dir/frontend.key" \
    -out "$frontend_cert_dir/frontend.csr" \
    -subj "/CN=localhost" \
    -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"
openssl x509 -req -in "$frontend_cert_dir/frontend.csr" \
    -CA "$frontend_cert_dir/ca.crt" -CAkey "$frontend_cert_dir/ca.key" -CAcreateserial \
    -out "$frontend_cert_dir/frontend.crt" -days 365 -sha256 -copy_extensions copy

rm "$frontend_cert_dir/ca.key" "$frontend_cert_dir/ca.srl" \
    "$backend_cert_dir/backend.csr" "$frontend_cert_dir/frontend.csr"
