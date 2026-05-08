interface Props {
  onAdd: () => void;
  addLabel?: string;
}

export function AddButton({ onAdd, addLabel = '+ Hinzufügen' }: Props) {
  return (
    <button
      onClick={onAdd}
      style={{
        padding: '5px 12px',
        background: '#0066cc',
        color: '#fff',
        border: 'none',
        borderRadius: 4,
        fontSize: 12,
        cursor: 'pointer',
        fontFamily: 'inherit',
      }}
    >
      {addLabel}
    </button>
  );
}

interface RemoveProps {
  onRemove: () => void;
  label?: string;
}

export function RemoveButton({ onRemove, label = '✕' }: RemoveProps) {
  return (
    <button
      onClick={onRemove}
      title="Entfernen"
      style={{
        padding: '3px 7px',
        background: '#e53e3e',
        color: '#fff',
        border: 'none',
        borderRadius: 4,
        fontSize: 12,
        cursor: 'pointer',
        fontFamily: 'inherit',
        flexShrink: 0,
      }}
    >
      {label}
    </button>
  );
}
