export type ControlType =
  | 'TcHmiTextblock'
  | 'TcHmiCheckbox'
  | 'TcHmiNumericInput'
  | 'TcHmiButton'
  | 'TcHmiTimespanInput';

export const CONTROL_TYPE_ABBR: Record<ControlType, string> = {
  TcHmiTextblock:    'Lbl',
  TcHmiCheckbox:     'Cb',
  TcHmiNumericInput: 'Num',
  TcHmiButton:       'Btn',
  TcHmiTimespanInput:'Ts',
};

export const CONTROL_TYPE_FQTN: Record<ControlType, string> = {
  TcHmiTextblock:    'TcHmi.Controls.Beckhoff.TcHmiTextblock',
  TcHmiCheckbox:     'TcHmi.Controls.Beckhoff.TcHmiCheckbox',
  TcHmiNumericInput: 'TcHmi.Controls.Beckhoff.TcHmiNumericInput',
  TcHmiButton:       'TcHmi.Controls.Beckhoff.TcHmiButton',
  TcHmiTimespanInput:'TcHmi.Controls.Beckhoff.TcHmiTimespanInput',
};

export type ColumnWidthMode = 'factor' | 'px';

export interface ColumnConfig {
  widthMode: ColumnWidthMode;
  value: number;
}

export interface CardConfig {
  id: string;
  name: string;
  headerLabel: string;
  columns: ColumnConfig[];
  dataRowCount: number;
  /** cellTypes[rowIndex][colIndex], rowIndex 0 = Spalten-Header (immer TcHmiTextblock) */
  cellTypes: ControlType[][];
}

export interface ButtonConfig {
  id: string;
  name: string;
  label: string;
  popupContentPath: string;
  popupHeaderText: string;
  popupHeight: number;
}

export interface PageConfig {
  pageName: string;
  prefix: string;
  cards: CardConfig[];
  buttons: ButtonConfig[];
}

let _idCounter = 0;
export function newId(): string {
  return `id_${Date.now()}_${_idCounter++}`;
}

export function emptyCard(): CardConfig {
  return {
    id: newId(),
    name: 'Card1',
    headerLabel: '',
    columns: [
      { widthMode: 'factor', value: 1 },
      { widthMode: 'px', value: 120 },
    ],
    dataRowCount: 2,
    cellTypes: [
      ['TcHmiTextblock', 'TcHmiTextblock'],
      ['TcHmiTextblock', 'TcHmiTextblock'],
      ['TcHmiTextblock', 'TcHmiCheckbox'],
    ],
  };
}

export function emptyButton(): ButtonConfig {
  return {
    id: newId(),
    name: 'Btn1',
    label: 'Settings',
    popupContentPath: 'Pages/Settings/Settings.content',
    popupHeaderText: 'Settings',
    popupHeight: 600,
  };
}

export const INITIAL_STATE: PageConfig = {
  pageName: 'MyPage',
  prefix: 'mp',
  cards: [],
  buttons: [],
};
