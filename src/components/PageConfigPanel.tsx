import type { Dispatch } from 'react';
import type { Action } from '../state/actions';
import { LabeledInput } from './shared/LabeledInput';

interface Props {
  pageName: string;
  prefix: string;
  dispatch: Dispatch<Action>;
}

export function PageConfigPanel({ pageName, prefix, dispatch }: Props) {
  return (
    <section style={sectionStyle}>
      <h3 style={headingStyle}>Seite</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <LabeledInput
          label="Seiten-ID (pageName)"
          value={pageName}
          onChange={v => dispatch({ type: 'SET_PAGE_NAME', payload: v })}
        />
        <LabeledInput
          label="Prefix (alle Control-IDs)"
          value={prefix}
          onChange={v => dispatch({ type: 'SET_PREFIX', payload: v })}
        />
      </div>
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
  margin: '0 0 10px',
  fontSize: 13,
  fontWeight: 700,
  color: '#1a202c',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};
