import type { ColumnWidthMode, ControlType } from '../types/config';

export type Action =
  | { type: 'SET_PAGE_NAME'; payload: string }
  | { type: 'SET_PREFIX'; payload: string }
  | { type: 'ADD_CARD' }
  | { type: 'REMOVE_CARD'; payload: { cardIndex: number } }
  | { type: 'SET_CARD_NAME'; payload: { cardIndex: number; value: string } }
  | { type: 'SET_CARD_HEADER_LABEL'; payload: { cardIndex: number; value: string } }
  | { type: 'ADD_COLUMN'; payload: { cardIndex: number } }
  | { type: 'REMOVE_COLUMN'; payload: { cardIndex: number; colIndex: number } }
  | { type: 'SET_COLUMN_MODE'; payload: { cardIndex: number; colIndex: number; mode: ColumnWidthMode } }
  | { type: 'SET_COLUMN_VALUE'; payload: { cardIndex: number; colIndex: number; value: number } }
  | { type: 'SET_DATA_ROW_COUNT'; payload: { cardIndex: number; count: number } }
  | { type: 'SET_CELL_TYPE'; payload: { cardIndex: number; rowIndex: number; colIndex: number; controlType: ControlType } }
  | { type: 'ADD_BUTTON' }
  | { type: 'REMOVE_BUTTON'; payload: { buttonIndex: number } }
  | { type: 'SET_BUTTON_FIELD'; payload: { buttonIndex: number; field: string; value: string | number } };
