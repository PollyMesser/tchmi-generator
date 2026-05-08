import { useState } from 'react';

interface Props {
  html: string;
}

export function OutputPanel({ html }: Props) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(html);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = html;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  const lines = html.split('\n').length;
  const chars = html.length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <h3 style={headingStyle}>Generierter Code</h3>
        <button onClick={handleCopy} style={copyBtnStyle(copied)}>
          {copied ? '✓ Kopiert' : 'Kopieren'}
        </button>
        <span style={{ fontSize: 11, color: '#999', marginLeft: 'auto' }}>
          {lines} Zeilen · {chars} Zeichen
        </span>
      </div>
      <textarea
        readOnly
        value={html}
        spellCheck={false}
        style={{
          flex: 1,
          resize: 'none',
          fontFamily: '"Cascadia Code", "Fira Code", "Consolas", monospace',
          fontSize: 11,
          lineHeight: 1.5,
          padding: 12,
          border: '1px solid #cbd5e0',
          borderRadius: 6,
          background: '#1a202c',
          color: '#e2e8f0',
          outline: 'none',
          minHeight: 400,
        }}
      />
    </div>
  );
}

const headingStyle: React.CSSProperties = {
  margin: 0,
  fontSize: 13,
  fontWeight: 700,
  color: '#1a202c',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

function copyBtnStyle(copied: boolean): React.CSSProperties {
  return {
    padding: '5px 14px',
    background: copied ? '#38a169' : '#0066cc',
    color: '#fff',
    border: 'none',
    borderRadius: 4,
    fontSize: 12,
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'background 0.2s',
  };
}
