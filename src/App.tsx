import { useReducer } from 'react';
import { INITIAL_STATE } from './types/config';
import { reducer } from './state/reducer';
import { useGenerator } from './hooks/useGenerator';
import { PageConfigPanel } from './components/PageConfigPanel';
import { CardsConfigPanel } from './components/CardsConfigPanel';
import { ButtonsConfigPanel } from './components/ButtonsConfigPanel';
import { OutputPanel } from './components/OutputPanel';
import './App.css';

export default function App() {
  const [config, dispatch] = useReducer(reducer, INITIAL_STATE);
  const html = useGenerator(config);

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'system-ui, sans-serif', fontSize: 13, background: '#f0f4f8' }}>
      {/* Linke Spalte: Konfiguration */}
      <div style={{
        width: 440,
        flexShrink: 0,
        overflowY: 'auto',
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        borderRight: '1px solid #cbd5e0',
        background: '#f7fafc',
      }}>
        <h1 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#1a202c' }}>
          TcHMI Content Generator
        </h1>

        <PageConfigPanel
          pageName={config.pageName}
          prefix={config.prefix}
          dispatch={dispatch}
        />

        <CardsConfigPanel cards={config.cards} dispatch={dispatch} />

        <ButtonsConfigPanel buttons={config.buttons} dispatch={dispatch} />
      </div>

      {/* Rechte Spalte: Output */}
      <div style={{ flex: 1, padding: 16, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <OutputPanel html={html} />
      </div>
    </div>
  );
}
