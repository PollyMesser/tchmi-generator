import { useState } from 'react';
import type { Dispatch } from 'react';
import type { CardConfig } from '../types/config';
import type { Action } from '../state/actions';
import { LabeledInput } from './shared/LabeledInput';
import { AddButton, RemoveButton } from './shared/AddRemoveControls';
import { ColumnConfigRow } from './ColumnConfigRow';
import { CellTypeGrid } from './CellTypeGrid';

interface Props {
  card: CardConfig;
  cardIndex: number;
  dispatch: Dispatch<Action>;
}

export function CardEditor({ card, cardIndex, dispatch }: Props) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div style={cardStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: expanded ? 12 : 0 }}>
        <button onClick={() => setExpanded(e => !e)} style={toggleStyle}>
          {expanded ? '▾' : '▸'}
        </button>
        <span style={{ fontSize: 13, fontWeight: 600, flex: 1 }}>
          Karte: <span style={{ color: '#0066cc' }}>{card.name || '(ohne Name)'}</span>
        </span>
        <RemoveButton
          onRemove={() => dispatch({ type: 'REMOVE_CARD', payload: { cardIndex } })}
          label="Karte entfernen"
        />
      </div>

      {expanded && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <LabeledInput
              label="Name (für IDs)"
              value={card.name}
              onChange={v => dispatch({ type: 'SET_CARD_NAME', payload: { cardIndex, value: v } })}
            />
            <LabeledInput
              label="Header-Text"
              value={card.headerLabel}
              onChange={v => dispatch({ type: 'SET_CARD_HEADER_LABEL', payload: { cardIndex, value: v } })}
            />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span style={subLabelStyle}>Spalten ({card.columns.length})</span>
              <AddButton
                onAdd={() => dispatch({ type: 'ADD_COLUMN', payload: { cardIndex } })}
                addLabel="+ Spalte"
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {card.columns.map((col, ci) => (
                <ColumnConfigRow
                  key={ci}
                  col={col}
                  colIndex={ci}
                  cardIndex={cardIndex}
                  canRemove={card.columns.length > 1}
                  dispatch={dispatch}
                />
              ))}
            </div>
          </div>

          <div>
            <label style={subLabelStyle}>Datenzeilen (ohne Header)</label>
            <input
              type="number"
              min={1}
              value={card.dataRowCount}
              onChange={e =>
                dispatch({
                  type: 'SET_DATA_ROW_COUNT',
                  payload: { cardIndex, count: Math.max(1, Number(e.target.value)) },
                })
              }
              style={{
                marginTop: 4,
                padding: '4px 8px',
                border: '1px solid #ccc',
                borderRadius: 4,
                fontSize: 13,
                width: 70,
                fontFamily: 'inherit',
              }}
            />
          </div>

          <div>
            <span style={subLabelStyle}>Zellen-Controls</span>
            <div style={{ marginTop: 6 }}>
              <CellTypeGrid
                cardIndex={cardIndex}
                columns={card.columns}
                cellTypes={card.cellTypes}
                dispatch={dispatch}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  background: '#f7fafc',
  border: '1px solid #cbd5e0',
  borderRadius: 6,
  padding: 12,
};

const toggleStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  fontSize: 14,
  padding: '0 4px',
  color: '#4a5568',
};

const subLabelStyle: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 700,
  color: '#666',
  textTransform: 'uppercase' as const,
  letterSpacing: '0.04em',
};
