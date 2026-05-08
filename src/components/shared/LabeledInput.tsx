interface Props {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  type?: 'text' | 'number';
  disabled?: boolean;
  min?: number;
  style?: React.CSSProperties;
}

export function LabeledInput({ label, value, onChange, type = 'text', disabled, min, style }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2, ...style }}>
      <label style={{ fontSize: 11, fontWeight: 600, color: '#666', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        disabled={disabled}
        min={min}
        onChange={e => onChange(e.target.value)}
        style={{
          padding: '4px 8px',
          border: '1px solid #ccc',
          borderRadius: 4,
          fontSize: 13,
          fontFamily: 'inherit',
          background: disabled ? '#f5f5f5' : '#fff',
          color: disabled ? '#999' : '#222',
          width: '100%',
          boxSizing: 'border-box',
        }}
      />
    </div>
  );
}
