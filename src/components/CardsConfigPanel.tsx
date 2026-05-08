import type { Dispatch } from 'react';
import type { CardConfig } from '../types/config';
import type { Action } from '../state/actions';
import { AddButton } from './shared/AddRemoveControls';
import { CardEditor } from './CardEditor';

interface Props {
  cards: CardConfig[];
  dispatch: Dispatch<Action>;
}

export function CardsConfigPanel({ cards, dispatch }: Props) {
  return (
    <section style={sectionStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <h3 style={headingStyle}>Karten ({cards.length})</h3>
        <AddButton
          onAdd={() => dispatch({ type: 'ADD_CARD' })}
          addLabel="+ Karte"
        />
      </div>
      {cards.length === 0 ? (
        <p style={{ fontSize: 12, color: '#999', margin: 0 }}>Noch keine Karten. Klicke auf "+ Karte".</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {cards.map((card, i) => (
            <CardEditor key={card.id} card={card} cardIndex={i} dispatch={dispatch} />
          ))}
        </div>
      )}
    </section>
  );
}

const sectionStyle: React.CSSProperties = {
  background: '#fff',
  border: '1px solid #e2e8f0',
  borderRadius: 6,
  padding: 14,
};

const headingStyle: React.CSSProperties = {
  margin: 0,
  fontSize: 13,
  fontWeight: 700,
  color: '#1a202c',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};
