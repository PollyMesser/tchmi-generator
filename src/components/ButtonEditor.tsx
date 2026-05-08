import type { Dispatch } from 'react';
import type { ButtonConfig } from '../types/config';
import type { Action } from '../state/actions';
import { LabeledInput } from './shared/LabeledInput';
import { RemoveButton } from './shared/AddRemoveControls';

interface Props {
  button: ButtonConfig;
  buttonIndex: number;
  dispatch: Dispatch<Action>;
}

export function ButtonEditor({ button, buttonIndex, dispatch }: Props) {
  function set(field: string, value: string | number) {
    dispatch({ type: 'SET_BUTTON_FIELD', payload: { buttonIndex, field, value } });
  }

  return (
    <div style={cardStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <span style={{ fontSize: 13, fontWeight: 600, flex: 1 }}>
          Button: <span style={{ color: '#0066cc' }}>{button.name || '(ohne Name)'}</span>
        </span>
        <RemoveButton
          onRemove={() => dispatch({ type: 'REMOVE_BUTTON', payload: { buttonIndex } })}
          label="Button entfernen"
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <LabeledInput
          label="Name (für ID)"
          value={button.name}
          onChange={v => set('name', v)}
        />
        <LabeledInput
          label="Button-Text"
          value={button.label}
          onChange={v => set('label', v)}
        />
        <LabeledInput
          label="Popup Content Path"
          value={button.popupContentPath}
          onChange={v => set('popupContentPath', v)}
          style={{ gridColumn: '1 / -1' }}
        />
        <LabeledInput
          label="Popup Header-Text"
          value={button.popupHeaderText}
          onChange={v => set('popupHeaderText', v)}
        />
        <LabeledInput
          label="Popup Höhe (px)"
          value={button.popupHeight}
          type="number"
          min={100}
          onChange={v => set('popupHeight', Number(v))}
        />
      </div>
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  background: '#f7fafc',
  border: '1px solid #cbd5e0',
  borderRadius: 6,
  padding: 12,
};
