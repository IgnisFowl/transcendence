import React from 'react';
import { X, ShieldCheck } from 'lucide-react';

const documents = {
  privacy: {
    title: 'Política de Privacidade',
    sections: [
      {
        title: 'Dados armazenados',
        body: 'O Side Quest armazena nome de usuário, endereço de e-mail, hash de senha com bcrypt, papel, bio, classe, progresso, missões, amizades, mensagens enviadas, desafios, notificações, conquistas, histórico de recompensas e o nome do arquivo de avatar.'
      },
      {
        title: 'Uso e compartilhamento',
        body: 'Esses dados são usados para autenticação e para fornecer as funções do aplicativo. O endereço de e-mail não é criptografado pela aplicação. Se o administrador configurar SMTP, os dados necessários para a mensagem de confirmação serão enviados ao serviço de e-mail configurado.'
      },
      {
        title: 'Exportação, exclusão e e-mail',
        body: 'Na ficha do herói, você pode baixar uma exportação JSON dos dados associados à sua conta e pedir a exclusão digitando EXCLUIR. Com SMTP configurado, enviamos uma confirmação por e-mail. Sem SMTP, a exportação é registrada localmente, mas nenhum e-mail é enviado; a resposta na tela confirma a exclusão da conta.'
      }
    ]
  },
  terms: {
    title: 'Termos de Serviço',
    sections: [
      {
        title: 'Uso do aplicativo',
        body: 'Side Quest é um projeto educacional de acompanhamento de hábitos com elementos de jogo. Use uma conta que você controla, mantenha sua senha privada e não tente acessar contas, dados ou funções sem autorização.'
      },
      {
        title: 'Conteúdo e convivência',
        body: 'Você é responsável pelo conteúdo que envia. As mensagens da Taverna são visíveis aos usuários autenticados; não publique informações que não deseja compartilhar. Moderadores podem remover mensagens.'
      },
      {
        title: 'Disponibilidade e dados',
        body: 'O aplicativo é fornecido para fins de demonstração e pode ser alterado ou ficar indisponível. Exporte os dados que deseja guardar antes de excluir sua conta. A exclusão remove os dados associados mantidos pelo aplicativo.'
      }
    ]
  }
};

export const LegalModal = ({ document = 'privacy', onClose }) => {
  const content = documents[document] || documents.privacy;

  return (
    <div
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
        padding: '20px'
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '640px',
          position: 'relative',
          border: '1px solid rgba(255, 107, 87, 0.3)',
          maxHeight: '80vh',
          overflowY: 'auto'
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar documento"
          style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <ShieldCheck color="#10b981" size={26} />
          <h2 id="legal-modal-title" className="font-rpg gradient-text" style={{ fontSize: '1.5rem', margin: 0, paddingRight: '32px' }}>
            {content.title}
          </h2>
        </div>

        <div style={{ color: '#cbd5e1', fontSize: '0.9rem', lineHeight: '1.6' }}>
          {content.sections.map((section) => (
            <section key={section.title}>
              <h3 style={{ color: '#ff6b57', margin: '14px 0 6px', fontSize: '1rem' }}>{section.title}</h3>
              <p>{section.body}</p>
            </section>
          ))}
        </div>

        <div style={{ marginTop: '24px', textAlign: 'right' }}>
          <button type="button" className="btn-paymark" onClick={onClose} style={{ padding: '8px 20px' }}>
            Fechar
          </button>
        </div>
      </section>
    </div>
  );
};
