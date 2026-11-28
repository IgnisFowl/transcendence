import React, { useState } from 'react';
import { Avatar, Badge, Button, Card, EmptyState, Field, Pill, Stat } from '../design/system';

const classNamesPt = {
  WIZARD: 'Mago',
  WARRIOR: 'Guerreiro',
  ROGUE: 'Ladino',
  CLERIC: 'Clérigo',
  BARD: 'Bardo',
  UNASSIGNED: 'Sem Classe'
};

export const ProfilePage = ({
  user,
  isSelf,
  friends = [],
  emails = [],
  history = { quests: [], gold: [] },
  onSaveProfile,
  onExport,
  onDelete,
  onLogout,
  onOpenFriend
}) => {
  const [bio, setBio] = useState(user.bio || '');
  const [phrase, setPhrase] = useState('');
  const xpNeeded = Math.max(user.level || 1, 1) * 100;

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>

      <Card>
        <Pill>Ficha do herói</Pill>

        {/* Cabeçalho dividido: informações à esquerda e sprite à direita */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '24px',
          marginTop: '16px',
          flexWrap: 'wrap'
        }}>

          {/* Informações do usuário */}
          <div style={{
            display: 'flex',
            gap: '16px',
            alignItems: 'center',
            flex: '1 1 260px',
            minWidth: 0
          }}>
            <Avatar name={user.username} src={user.avatarUrl} size={84} />

            <div>
              <h2 className="font-rpg gradient-text" style={{ margin: 0 }}>
                {user.username}
              </h2>

              <div style={{
                display: 'flex',
                gap: '8px',
                alignItems: 'center',
                marginTop: '8px',
                flexWrap: 'wrap'
              }}>
                <Badge>
                  {classNamesPt[user.characterClass] || user.characterClass}
                </Badge>

                <span style={{ color: '#94a3b8' }}>
                  Nível {user.level}
                </span>
              </div>

              {!user.avatarUrl && (
                <p style={{
                  color: '#64748b',
                  fontSize: '0.8rem',
                  marginTop: '8px'
                }}>
                  Retrato padrão, feito com a inicial do nome.
                </p>
              )}
            </div>
          </div>

          {/* Sprite da classe */}
          <div style={{
            flex: '0 0 140px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '120px'
          }}>
            <img
              src={new URL(`./sprites/${user.characterClass}.png`, import.meta.url).href}
              alt={`Sprite da classe ${classNamesPt[user.characterClass] || user.characterClass}`}
              style={{
                width: '140px',
                height: '140px',
                objectFit: 'contain'
              }}
              onError={(event) => {
                event.currentTarget.style.display = 'none';
              }}
            />
          </div>

        </div>
      </Card>

      {/* Estatísticas */}
      <Card>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '12px'
        }}>
          <Stat label="NÍVEL" value={user.level} color="#ff6b57" />
          <Stat label="XP" value={`${user.xp} / ${xpNeeded}`} color="#c084fc" />
          <Stat label="OURO" value={user.gold} color="#fbbf24" />
          <Stat label="FOR" value={user.stats?.str || 10} color="#f87171" />
          <Stat label="INT" value={user.stats?.int || 10} color="#60a5fa" />
          <Stat label="DES" value={user.stats?.dex || 10} color="#fbbf24" />
        </div>
      </Card>

      {isSelf && (
        <Card>
          <h3 className="font-rpg" style={{ marginTop: 0 }}>Missões cumpridas</h3>
          <p style={{ color: '#64748b', fontSize: '0.82rem', marginTop: 0 }}>O XP de cada missão concluída.</p>
          {history.quests.length === 0 ? (
            <EmptyState>Nenhuma missão concluída ainda.</EmptyState>
          ) : (
            history.quests.map((entry) => (
              <div key={entry.id} style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', padding: '8px 0', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div>
                  <div style={{ color: '#f8fafc' }}>{entry.title}</div>
                  <div style={{ color: '#64748b', fontSize: '0.78rem' }}>{entry.at}{entry.note ? ` · ${entry.note}` : ''}</div>
                </div>
                <div style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                  <div style={{ color: '#c084fc' }}>+{entry.xp} XP</div>
                  <div style={{ color: '#fbbf24', fontSize: '0.78rem' }}>+{entry.gold} ouro</div>
                </div>
              </div>
            ))
          )}
        </Card>
      )}

      {isSelf && (
        <Card>
          <h3 className="font-rpg" style={{ marginTop: 0 }}>Gastos de ouro</h3>
          <p style={{ color: '#64748b', fontSize: '0.82rem', marginTop: 0 }}>O ouro que saiu da bolsa num desafio, e o que voltou.</p>
          {history.gold.length === 0 ? (
            <EmptyState>Nenhum gasto ainda.</EmptyState>
          ) : (
            history.gold.map((entry) => (
              <div key={entry.id} style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', padding: '8px 0', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div>
                  <div style={{ color: '#f8fafc' }}>{entry.title}</div>
                  <div style={{ color: '#64748b', fontSize: '0.78rem' }}>{entry.at}{entry.note ? ` · ${entry.note}` : ''}</div>
                </div>
                <div style={{ color: entry.gold < 0 ? '#f87171' : '#34d399', whiteSpace: 'nowrap' }}>
                  {entry.gold > 0 ? `+${entry.gold}` : entry.gold} ouro
                </div>
              </div>
            ))
          )}
        </Card>
      )}

      {/* Bio */}
      {isSelf ? (
        <Card>
          <Field label="Bio">
            <textarea
              value={bio}
              maxLength={240}
              onChange={(event) => setBio(event.target.value)}
              style={{
                width: '100%',
                minHeight: '80px',
                padding: '10px',
                borderRadius: '10px',
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(10, 14, 23, 0.8)',
                color: '#fff'
              }}
            />
          </Field>

          <Button variant="secondary" onClick={() => onSaveProfile(bio)}>
            Salvar perfil
          </Button>
        </Card>
      ) : (
        <Card>
          <p style={{ color: '#cbd5e1', margin: 0 }}>
            {user.bio || 'Este herói ainda não escreveu uma bio.'}
          </p>
        </Card>
      )}

      {/* Conquistas */}
      <Card>
        <h3 className="font-rpg" style={{ marginTop: 0 }}>
          Conquistas
        </h3>

        {(user.achievements || []).length === 0 ? (
          <EmptyState>Nenhuma conquista ainda.</EmptyState>
        ) : (
          user.achievements.map((item) => (
            <p key={item.id} style={{ margin: '0 0 6px' }}>
              {item.title} — {item.description}
            </p>
          ))
        )}
      </Card>

      {/* Aliados */}
      {isSelf && (
        <Card>
          <h3 className="font-rpg" style={{ marginTop: 0 }}>
            Aliados online
          </h3>

          {friends.length === 0 ? (
            <EmptyState>
              Você ainda não tem aliados. Adicione um na Taverna.
            </EmptyState>
          ) : (
            friends.map((friend) => (
              <div
                key={friend.username}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '8px'
                }}
              >
                <button
                  onClick={() => onOpenFriend(friend.username)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#fff',
                    cursor: 'pointer',
                    padding: 0
                  }}
                >
                  <Avatar name={friend.username} src={friend.avatarUrl} size={32} />
                  {' '}{friend.username}
                </button>

                <Badge>
                  {friend.isOnline ? 'Online' : 'Offline'}
                </Badge>
              </div>
            ))
          )}
        </Card>
      )}

      {/* Configurações da conta */}
      {isSelf && (
        <Card>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <Button variant="secondary" onClick={onExport}>
              Exportar meus dados
            </Button>

            <Button variant="secondary" onClick={onLogout}>
              Sair
            </Button>
          </div>

          {emails.length > 0 && (
            <div style={{ marginTop: '14px' }}>
              <h3 className="font-rpg" style={{ fontSize: '1rem' }}>
                E-mails de confirmação
              </h3>

              {emails.slice(0, 3).map((email, index) => (
                <p
                  key={`${email.subject}-${index}`}
                  style={{ color: '#cbd5e1', fontSize: '0.85rem' }}
                >
                  Para {email.to}: {email.subject} — {email.delivery === 'sent' ? 'enviado' : 'registrado localmente; não enviado'}
                </p>
              ))}
            </div>
          )}

          <Field label="Digite EXCLUIR para apagar a conta">
            <input
              value={phrase}
              onChange={(event) => setPhrase(event.target.value)}
              placeholder="EXCLUIR"
              style={{
                width: '100%',
                padding: '8px',
                borderRadius: '8px',
                border: '1px solid rgba(239,68,68,0.4)',
                background: 'rgba(10, 14, 23, 0.8)',
                color: '#fff'
              }}
            />
          </Field>

          <Button
            disabled={phrase !== 'EXCLUIR'}
            onClick={() => onDelete(phrase)}
            style={{ background: '#ef4444' }}
          >
            Confirmar exclusão
          </Button>
        </Card>
      )}

    </div>
  );
};