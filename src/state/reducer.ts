import type { PageConfig, CardConfig, ControlType } from '../types/config';
import { emptyCard, emptyButton, newId } from '../types/config';
import type { Action } from './actions';

function cloneCards(state: PageConfig): CardConfig[] {
  return state.cards.map(c => ({ ...c, columns: [...c.columns], cellTypes: c.cellTypes.map(r => [...r]) }));
}

export function reducer(state: PageConfig, action: Action): PageConfig {
  switch (action.type) {
    case 'SET_PAGE_NAME':
      return { ...state, pageName: action.payload };

    case 'SET_PREFIX':
      return { ...state, prefix: action.payload };

    case 'ADD_CARD': {
      const card = emptyCard();
      card.id = newId();
      return { ...state, cards: [...state.cards, card] };
    }

    case 'REMOVE_CARD': {
      const cards = state.cards.filter((_, i) => i !== action.payload.cardIndex);
      return { ...state, cards };
    }

    case 'SET_CARD_NAME': {
      const cards = cloneCards(state);
      cards[action.payload.cardIndex].name = action.payload.value;
      return { ...state, cards };
    }

    case 'SET_CARD_HEADER_LABEL': {
      const cards = cloneCards(state);
      cards[action.payload.cardIndex].headerLabel = action.payload.value;
      return { ...state, cards };
    }

    case 'ADD_COLUMN': {
      const cards = cloneCards(state);
      const card = cards[action.payload.cardIndex];
      card.columns.push({ widthMode: 'px', value: 120 });
      card.cellTypes = card.cellTypes.map(row => [...row, 'TcHmiTextblock' as ControlType]);
      return { ...state, cards };
    }

    case 'REMOVE_COLUMN': {
      const cards = cloneCards(state);
      const card = cards[action.payload.cardIndex];
      if (card.columns.length <= 1) return state;
      card.columns.splice(action.payload.colIndex, 1);
      card.cellTypes = card.cellTypes.map(row => {
        const r = [...row];
        r.splice(action.payload.colIndex, 1);
        return r;
      });
      return { ...state, cards };
    }

    case 'SET_COLUMN_MODE': {
      const cards = cloneCards(state);
      cards[action.payload.cardIndex].columns[action.payload.colIndex].widthMode = action.payload.mode;
      return { ...state, cards };
    }

    case 'SET_COLUMN_VALUE': {
      const cards = cloneCards(state);
      cards[action.payload.cardIndex].columns[action.payload.colIndex].value = action.payload.value;
      return { ...state, cards };
    }

    case 'SET_DATA_ROW_COUNT': {
      const cards = cloneCards(state);
      const card = cards[action.payload.cardIndex];
      const count = Math.max(1, action.payload.count);
      const colCount = card.columns.length;
      const targetRows = count + 1; // +1 for header row
      while (card.cellTypes.length < targetRows) {
        // new rows inherit the type from row 1 (first data row) per column
        const defaults = card.cellTypes[1] ?? new Array(colCount).fill('TcHmiTextblock');
        card.cellTypes.push([...defaults] as ControlType[]);
      }
      card.cellTypes = card.cellTypes.slice(0, targetRows);
      card.dataRowCount = count;
      return { ...state, cards };
    }

    case 'SET_CELL_TYPE': {
      const cards = cloneCards(state);
      const { cardIndex, rowIndex, colIndex, controlType } = action.payload;
      if (rowIndex === 0) return state; // header row is always TcHmiTextblock
      cards[cardIndex].cellTypes[rowIndex][colIndex] = controlType;
      // row 1 is the column default — propagate to all other data rows
      if (rowIndex === 1) {
        for (let r = 2; r < cards[cardIndex].cellTypes.length; r++) {
          cards[cardIndex].cellTypes[r][colIndex] = controlType;
        }
      }
      return { ...state, cards };
    }

    case 'ADD_BUTTON': {
      const btn = emptyButton();
      btn.id = newId();
      return { ...state, buttons: [...state.buttons, btn] };
    }

    case 'REMOVE_BUTTON': {
      const buttons = state.buttons.filter((_, i) => i !== action.payload.buttonIndex);
      return { ...state, buttons };
    }

    case 'SET_BUTTON_FIELD': {
      const buttons = state.buttons.map((b, i) => {
        if (i !== action.payload.buttonIndex) return b;
        return { ...b, [action.payload.field]: action.payload.value };
      });
      return { ...state, buttons };
    }

    default:
      return state;
  }
}
