import type { Dispatch } from 'react';
import type { ColumnConfig, ControlType } from '../types/config';
import type { Action } from '../state/actions';

const CONTROL_OPTIONS: ControlType[] = [
  'TcHmiTextblock',
  'TcHmiCheckbox',
  'TcHmiNumericInput',
  'TcHmiButton',
  'TcHmiTimespanInput',
];

const ABBR: Record<ControlType, string> = {
  TcHmiTextblock: 'Txt',
  TcHmiCheckbox: 'Cb',
  TcHmiNumericInput: 'Num',
  TcHmiButton: 'Btn',
  TcHmiTimespanInput: 'Ts',
};

interface Props {
  cardIndex: number;
  columns: ColumnConfig[];
  cellTypes: ControlType[][];
  dispatch: Dispatch<Action>;
}

export function CellTypeGrid({ cardIndex, columns, cellTypes, dispatch }: Props) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ borderCollapse: 'collapse', fontSize: 11, width: '100%' }}>
        <thead>
          <tr>
            <th style={thStyle}>Zeile</th>
            {columns.map((_, ci) => (
              <th key={ci} style={thStyle}>C{ci}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cellTypes.map((row, ri) => (
            <tr key={ri} style={{ background: ri === 0 ? '#f7fafc' : 'transparent' }}>
              <td style={tdLabelStyle}>
                {ri === 0 ? (
                  <span style={{ color: '#888', fontStyle: 'italic' }}>Header</span>
                ) : ri === 1 ? (
                  <span title="Setzt den Standard für alle Zeilen dieser Spalte">Z1 *</span>
                ) : (
                  `Z${ri}`
                )}
              </td>
              {row.map((ctrl, ci) => (
                <td key={ci} style={tdStyle}>
                  {ri === 0 ? (
                    <span style={{ color: '#aaa', fontSize: 10 }}>Textblock</span>
                  ) : (
                    <select
                      value={ctrl}
                      onChange={e =>
                        dispatch({
                          type: 'SET_CELL_TYPE',
                          payload: {
                            cardIndex,
                            rowIndex: ri,
                            colIndex: ci,
                            controlType: e.target.value as ControlType,
                          },
                        })
                      }
                      style={selectStyle}
                    >
                      {CONTROL_OPTIONS.map(opt => (
                        <option key={opt} value={opt}>{ABBR[opt]}</option>
                      ))}
                    </select>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const thStyle: React.CSSProperties = {
  padding: '3px 6px',
  background: '#edf2f7',
  border: '1px solid #cbd5e0',
  textAlign: 'center',
  fontSize: 10,
  fontWeight: 700,
  color: '#4a5568',
};

const tdStyle: React.CSSProperties = {
  padding: '3px 4px',
  border: '1px solid #e2e8f0',
  textAlign: 'center',
};

const tdLabelStyle: React.CSSProperties = {
  ...tdStyle,
  fontWeight: 600,
  color: '#4a5568',
  background: '#f7fafc',
  minWidth: 40,
};

const selectStyle: React.CSSProperties = {
  padding: '2px 4px',
  border: '1px solid #ccc',
  borderRadius: 3,
  fontSize: 11,
  fontFamily: 'inherit',
  width: '100%',
};
