import type { PageConfig } from '../types/config';
import { buildCard } from './cardGenerator';
import { buildButton } from './buttonGenerator';
import { buildPopup } from './popupGenerator';
import { buildCardsGrid, buildOuterGrid } from './gridGenerator';

export function generateContent(config: PageConfig): string {
  const { pageName, prefix, cards, buttons } = config;

  if (!pageName.trim()) return '<!-- Seitenname fehlt -->';
  if (!prefix.trim())   return '<!-- Prefix fehlt -->';

  const popupId = `${prefix}_Popup`;

  // Build cards
  const cardsHtml = cards.length > 0
    ? cards.map((card, i) => buildCard(card, prefix, i)).join('\n\n            ')
    : '<!-- Keine Karten konfiguriert -->';

  const cardsGridId = `${prefix}_Grid_Cards`;
  const cardsGrid = cards.length > 0
    ? buildCardsGrid(cardsGridId, cards.length, `            ${cardsHtml}`)
    : `<div id="${cardsGridId}" data-tchmi-type="TcHmi.Controls.System.TcHmiGrid"></div>`;

  // Build buttons row
  let buttonsHtml = '';
  if (buttons.length > 0) {
    const btns = buttons.map(btn => buildButton(btn, prefix, popupId)).join('\n        ');
    buttonsHtml = `
        <!-- ═══════════════════════════════════
             BUTTONS (Zeile 1 im OuterGrid)
             ═══════════════════════════════════ -->
        <div id="${prefix}_Grid_Buttons"
             data-tchmi-type="TcHmi.Controls.System.TcHmiGrid"
             data-tchmi-grid-column-index="0" data-tchmi-grid-row-index="1"
             data-tchmi-left="0" data-tchmi-left-unit="px"
             data-tchmi-top="0" data-tchmi-top-unit="px"
             data-tchmi-right="0"
             data-tchmi-height-mode="Content"
             data-tchmi-zindex="1">
            <script data-tchmi-target-attribute="data-tchmi-column-options" type="application/json">
                [{ "width": 1, "widthMode": "Value", "widthUnit": "factor", "overflow": false }]
            </script>
            <script data-tchmi-target-attribute="data-tchmi-row-options" type="application/json">
                [{ "height": 1, "heightMode": "Content", "heightUnit": "factor" }]
            </script>
            <script data-tchmi-target-attribute="data-tchmi-cell-options" type="application/json">
                [{ "columnIndex": 0, "rowIndex": 0, "padding": { "left": 0, "right": 0, "top": 0, "bottom": 0, "leftUnit": "px", "rightUnit": "px", "topUnit": "px", "bottomUnit": "px" } }]
            </script>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
        ${btns}
            </div>
        </div>`;
  }

  const outerGridInner = `        ${cardsGrid}${buttonsHtml}`;

  const outerGridId = `${prefix}_Grid_Outer`;
  const outerGrid = buildOuterGrid(outerGridId, prefix, outerGridInner, buttons.length > 0);

  // Popup (only if buttons exist)
  const popupHtml = buttons.length > 0 ? `\n${buildPopup(prefix)}` : '';

  return `<div id="${pageName}"
     data-tchmi-type="TcHmi.Controls.System.TcHmiContent"
     data-tchmi-top="0" data-tchmi-left="0"
     data-tchmi-width-unit="%"
     data-tchmi-height="100" data-tchmi-height-unit="%"
     data-tchmi-height-mode="Content"
     data-tchmi-right="0"
     data-tchmi-zindex="1">

    ${outerGrid}${popupHtml}
</div><!-- /${pageName} -->
`;
}
