FROM nginx:alpine

RUN apk add --no-cache openssl

COPY nginx.conf /etc/nginx/nginx.conf
COPY generate-certs.sh /usr/local/bin/generate-certs.sh

EXPOSE 80 443

CMD ["nginx", "-g", "daemon off;"]
