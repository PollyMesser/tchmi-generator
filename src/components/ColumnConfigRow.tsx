import type { Dispatch } from 'react';
import type { ColumnConfig, ColumnWidthMode } from '../types/config';
import type { Action } from '../state/actions';
import { RemoveButton } from './shared/AddRemoveControls';

interface Props {
  col: ColumnConfig;
  colIndex: number;
  cardIndex: number;
  canRemove: boolean;
  dispatch: Dispatch<Action>;
}

export function ColumnConfigRow({ col, colIndex, cardIndex, canRemove, dispatch }: Props) {
  return (
    <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end' }}>
      <span style={{ fontSize: 11, color: '#888', minWidth: 20, lineHeight: '28px' }}>C{colIndex}</span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: '0 0 90px' }}>
        <label style={labelStyle}>Breite</label>
        <select
          value={col.widthMode}
          onChange={e =>
            dispatch({
              type: 'SET_COLUMN_MODE',
              payload: { cardIndex, colIndex, mode: e.target.value as ColumnWidthMode },
            })
          }
          style={selectStyle}
        >
          <option value="factor">flex (factor)</option>
          <option value="px">fix (px)</option>
        </select>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: '0 0 70px' }}>
        <label style={labelStyle}>Wert</label>
        <input
          type="number"
          min={1}
          value={col.value}
          disabled={col.widthMode === 'factor'}
          onChange={e =>
            dispatch({
              type: 'SET_COLUMN_VALUE',
              payload: { cardIndex, colIndex, value: Number(e.target.value) },
            })
          }
          style={{ ...inputStyle, background: col.widthMode === 'factor' ? '#f5f5f5' : '#fff' }}
        />
      </div>
      {canRemove && (
        <RemoveButton
          onRemove={() => dispatch({ type: 'REMOVE_COLUMN', payload: { cardIndex, colIndex } })}
        />
      )}
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 600,
  color: '#666',
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
};

const selectStyle: React.CSSProperties = {
  padding: '4px 6px',
  border: '1px solid #ccc',
  borderRadius: 4,
  fontSize: 12,
  fontFamily: 'inherit',
};

const inputStyle: React.CSSProperties = {
  padding: '4px 6px',
  border: '1px solid #ccc',
  borderRadius: 4,
  fontSize: 12,
  fontFamily: 'inherit',
  width: '100%',
  boxSizing: 'border-box' as const,
};
