import type { Dispatch } from 'react';
import type { ButtonConfig } from '../types/config';
import type { Action } from '../state/actions';
import { AddButton } from './shared/AddRemoveControls';
import { ButtonEditor } from './ButtonEditor';

interface Props {
  buttons: ButtonConfig[];
  dispatch: Dispatch<Action>;
}

export function ButtonsConfigPanel({ buttons, dispatch }: Props) {
  return (
    <section style={sectionStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <h3 style={headingStyle}>Buttons & Popup ({buttons.length})</h3>
        <AddButton
          onAdd={() => dispatch({ type: 'ADD_BUTTON' })}
          addLabel="+ Button"
        />
      </div>
      {buttons.length === 0 ? (
        <p style={{ fontSize: 12, color: '#999', margin: 0 }}>
          Noch keine Buttons. Alle Buttons teilen sich einen gemeinsamen TcHmiPopup.
        </p>
      ) : (
        <>
          <p style={{ fontSize: 11, color: '#718096', margin: '0 0 10px' }}>
            Alle Buttons teilen sich einen Popup (<code>{'{prefix}_Popup'}</code>).
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {buttons.map((btn, i) => (
              <ButtonEditor key={btn.id} button={btn} buttonIndex={i} dispatch={dispatch} />
            ))}
          </div>
        </>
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
