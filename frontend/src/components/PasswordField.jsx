import React, { useId, useState } from 'react';
import { Check, Circle, Eye, EyeOff } from 'lucide-react';
import { getPasswordRequirements } from '../api';

export const PasswordField = ({
  id,
  value,
  onChange,
  placeholder = '',
  autoComplete = 'new-password',
  required = false,
  showRequirements = true,
  leadingIcon,
  style = {}
}) => {
  const [visible, setVisible] = useState(false);
  const requirementsId = useId();
  const requirements = getPasswordRequirements(value);

  return (
    <>
      <div style={{ position: 'relative' }}>
        {leadingIcon && (
          <span aria-hidden="true" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', display: 'flex' }}>
            {leadingIcon}
          </span>
        )}
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          aria-describedby={showRequirements ? requirementsId : undefined}
          style={{
            width: '100%',
            padding: `12px ${showRequirements ? '44px' : '40px'} 12px ${leadingIcon ? '40px' : '12px'}`,
            background: 'rgba(10, 14, 23, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '10px',
            color: '#fff',
            outline: 'none',
            ...style
          }}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'}
          aria-pressed={visible}
          style={{
            position: 'absolute',
            top: '50%',
            right: '10px',
            transform: 'translateY(-50%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '32px',
            height: '32px',
            border: 0,
            borderRadius: '8px',
            background: 'transparent',
            color: '#94a3b8',
            cursor: 'pointer'
          }}
        >
          {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
        </button>
      </div>
      {showRequirements && (
        <ul
          id={requirementsId}
          aria-label="Requisitos da senha"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: '6px 12px',
            listStyle: 'none',
            margin: '10px 0 0',
            padding: 0,
            fontSize: '0.75rem'
          }}
        >
          {requirements.map(({ id: requirementId, label, met }) => (
            <li
              key={requirementId}
              style={{ display: 'flex', alignItems: 'center', gap: '6px', color: met ? '#34d399' : '#94a3b8' }}
            >
              {met ? <Check size={14} aria-hidden="true" /> : <Circle size={12} aria-hidden="true" />}
              <span>{label}</span>
              <span style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0 }}>
                {met ? 'Atendido' : 'Falta'}
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
};
