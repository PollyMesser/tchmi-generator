import type { CardConfig, ControlType } from '../types/config';
import { CONTROL_TYPE_ABBR, CONTROL_TYPE_FQTN } from '../types/config';

function ctrlId(prefix: string, abbr: string, ...parts: string[]): string {
  return [prefix, abbr, ...parts].join('_');
}

function indent(html: string, spaces: number): string {
  const pad = ' '.repeat(spaces);
  return html.split('\n').map(line => (line.trim() ? pad + line : line)).join('\n');
}

function buildCellPadding(
  colIndex: number,
  colCount: number,
  rowIndex: number,
  dataRowCount: number
): string {
  const left   = colIndex === 0             ? 14 : 4;
  const right  = colIndex === colCount - 1  ? 14 : 4;
  const bottom = rowIndex === dataRowCount  ? 12 : 4;
  const top    = 4;
  return JSON.stringify({
    columnIndex: colIndex,
    rowIndex,
    padding: {
      left, right, top, bottom,
      leftUnit: 'px', rightUnit: 'px', topUnit: 'px', bottomUnit: 'px',
    },
  });
}

function buildControlAttrs(
  controlType: ControlType,
  id: string,
  colIndex: number,
  rowIndex: number,
  isLastRow: boolean,
  refAboveId: string
): string {
  const fqtn = CONTROL_TYPE_FQTN[controlType];
  const posAttrs = `data-tchmi-grid-column-index="${colIndex}" data-tchmi-grid-row-index="${rowIndex}"
     data-tchmi-left="0" data-tchmi-top="0" data-tchmi-right="0" data-tchmi-bottom="0"`;
  const heightAttr = isLastRow
    ? `\n     data-tchmi-height="%ctrl%${refAboveId}::RenderedHeight%/ctrl%"`
    : '';

  switch (controlType) {
    case 'TcHmiTextblock':
      return `<div id="${id}"
     data-tchmi-type="${fqtn}"
     ${posAttrs}${heightAttr}
     data-tchmi-text=""
     data-tchmi-text-font-size="16"
     data-tchmi-text-vertical-alignment="Center"
     data-tchmi-text-horizontal-alignment="Left"
     data-tchmi-zindex="1">
</div>`;

    case 'TcHmiCheckbox':
      return `<div id="${id}"
     data-tchmi-type="${fqtn}"
     ${posAttrs}${heightAttr}
     data-tchmi-value="%s%ADS.PLACEHOLDER_${id}|BindingMode=TwoWay%/s%"
     data-tchmi-text-horizontal-alignment="Left"
     data-tchmi-zindex="1">
</div>`;

    case 'TcHmiNumericInput':
      return `<div id="${id}"
     data-tchmi-type="${fqtn}"
     ${posAttrs}${heightAttr}
     data-tchmi-auto-focus-out="True"
     data-tchmi-decimal-digits="0"
     data-tchmi-reset-to-last-valid-value="True"
     data-tchmi-input-processing-point="InteractionFinished"
     data-tchmi-auto-select-text="True"
     data-tchmi-value-font-size="16"
     data-tchmi-min-value="0"
     data-tchmi-max-value="100"
     data-tchmi-value="%s%ADS.PLACEHOLDER_${id}|BindingMode=TwoWay%/s%"
     data-tchmi-value-horizontal-alignment="Center">
<script data-tchmi-target-attribute="data-tchmi-content-padding" type="application/json">
{"top":3,"right":3,"bottom":3,"left":3}
</script>
</div>`;

    case 'TcHmiButton':
      return `<div id="${id}"
     data-tchmi-type="${fqtn}"
     ${posAttrs}${heightAttr}
     data-tchmi-text=""
     data-tchmi-text-font-size="16"
     data-tchmi-zindex="1">
</div>`;

    case 'TcHmiTimespanInput':
      return `<div id="${id}"
     data-tchmi-type="${fqtn}"
     ${posAttrs}${heightAttr}
     data-tchmi-auto-focus-out="True"
     data-tchmi-reset-to-last-valid-value="True"
     data-tchmi-input-processing-point="InteractionFinished"
     data-tchmi-value="%s%ADS.PLACEHOLDER_${id}|BindingMode=TwoWay%/s%"
     data-tchmi-value-font-size="16"
     data-tchmi-zindex="1">
</div>`;
  }
}

function buildHeaderTextblock(
  id: string,
  colIndex: number
): string {
  return `<div id="${id}"
     data-tchmi-type="TcHmi.Controls.Beckhoff.TcHmiTextblock"
     data-tchmi-grid-column-index="${colIndex}" data-tchmi-grid-row-index="0"
     data-tchmi-left="0" data-tchmi-top="0" data-tchmi-right="0" data-tchmi-bottom="0"
     data-tchmi-text=""
     data-tchmi-text-font-size="13"
     data-tchmi-text-font-weight="Bold"
     data-tchmi-text-vertical-alignment="Center"
     data-tchmi-text-horizontal-alignment="Left"
     data-tchmi-zindex="1">
</div>`;
}

export function buildCard(card: CardConfig, prefix: string, cardRowIndex: number): string {
  const cardId = ctrlId(prefix, 'Card', card.name);
  const headerId = ctrlId(prefix, 'Lbl', card.name, 'Header');
  const gridId = ctrlId(prefix, 'Grid', card.name, 'Data');
  const colCount = card.columns.length;
  const totalRows = card.dataRowCount + 1; // row 0 = header

  // Column options
  const colOptions = card.columns.map(col =>
    col.widthMode === 'factor'
      ? `{ "width": 1, "widthMode": "Value", "widthUnit": "factor", "overflow": false }`
      : `{ "width": ${col.value}, "widthMode": "Value", "widthUnit": "px" }`
  );

  // Row options
  const rowOptions = [];
  rowOptions.push(`{ "height": 36, "heightMode": "Value", "heightUnit": "px" }`); // header row
  for (let r = 1; r < totalRows; r++) {
    if (r === card.dataRowCount) {
      rowOptions.push(`{ "heightMode": "Content", "heightUnit": "px" }`);
    } else {
      rowOptions.push(`{ "height": 44, "heightMode": "Value", "heightUnit": "px" }`);
    }
  }

  // Cell options (padding)
  const cellOptions: string[] = [];
  for (let r = 0; r < totalRows; r++) {
    for (let c = 0; c < colCount; c++) {
      cellOptions.push(buildCellPadding(c, colCount, r, card.dataRowCount));
    }
  }

  // Controls
  const controls: string[] = [];

  // Row 0: column headers
  for (let c = 0; c < colCount; c++) {
    const id = ctrlId(prefix, 'Lbl', card.name, 'ColHdr', `C${c}`);
    controls.push(`\n                <!-- Zeile 0, Spalte ${c} -->`);
    controls.push(buildHeaderTextblock(id, c));
  }

  // Data rows
  for (let r = 1; r <= card.dataRowCount; r++) {
    controls.push(`\n                <!-- Zeile ${r} -->`);
    const isLastRow = r === card.dataRowCount;
    for (let c = 0; c < colCount; c++) {
      const controlType = card.cellTypes[r]?.[c] ?? 'TcHmiTextblock';
      const abbr = CONTROL_TYPE_ABBR[controlType];
      const id = ctrlId(prefix, abbr, card.name, `R${r}`, `C${c}`);

      let refAboveId = '';
      if (isLastRow) {
        const aboveType = card.cellTypes[r - 1]?.[c] ?? 'TcHmiTextblock';
        const aboveAbbr = CONTROL_TYPE_ABBR[aboveType];
        refAboveId = ctrlId(prefix, aboveAbbr, card.name, `R${r - 1}`, `C${c}`);
        // Row 0 header uses special ID format
        if (r - 1 === 0) {
          refAboveId = ctrlId(prefix, 'Lbl', card.name, 'ColHdr', `C${c}`);
        }
      }

      controls.push(buildControlAttrs(controlType, id, c, r, isLastRow, refAboveId));
    }
  }

  const borderScripts = `
            <script data-tchmi-target-attribute="data-tchmi-class-names" type="application/json">["background-container"]</script>
            <script data-tchmi-target-attribute="data-tchmi-border-width" type="application/json">
                { "left": 1, "right": 1, "top": 1, "bottom": 1,
                  "leftUnit": "px", "rightUnit": "px", "topUnit": "px", "bottomUnit": "px" }
            </script>
            <script data-tchmi-target-attribute="data-tchmi-border-style" type="application/json">
                { "left": "Solid", "right": "Solid", "top": "Solid", "bottom": "Solid" }
            </script>
            <script data-tchmi-target-attribute="data-tchmi-border-radius" type="application/json">
                { "topLeft": 8, "topRight": 8, "bottomLeft": 8, "bottomRight": 8,
                  "topLeftUnit": "px", "topRightUnit": "px", "bottomLeftUnit": "px", "bottomRightUnit": "px" }
            </script>`;

  return `
            <!-- ═══════════════════════════════════
                 KARTE: ${card.name}
                 ═══════════════════════════════════ -->
            <div id="${cardId}"
                 data-tchmi-type="TcHmi.Controls.System.TcHmiContainer"
                 data-tchmi-grid-column-index="0" data-tchmi-grid-row-index="${cardRowIndex}"
                 data-tchmi-left="0" data-tchmi-left-unit="px"
                 data-tchmi-top="0" data-tchmi-top-unit="px"
                 data-tchmi-right="0"
                 data-tchmi-height-mode="Content"
                 data-tchmi-zindex="1">${borderScripts}

                <!-- Karten-Header -->
                <div id="${headerId}"
                     data-tchmi-type="TcHmi.Controls.Beckhoff.TcHmiTextblock"
                     data-tchmi-left="14" data-tchmi-left-unit="px"
                     data-tchmi-top="0" data-tchmi-top-unit="px"
                     data-tchmi-right="14" data-tchmi-right-unit="px"
                     data-tchmi-height="40" data-tchmi-height-unit="px"
                     data-tchmi-text="${card.headerLabel}"
                     data-tchmi-text-font-size="14"
                     data-tchmi-text-font-weight="Bold"
                     data-tchmi-text-vertical-alignment="Center"
                     data-tchmi-text-horizontal-alignment="Left"
                     data-tchmi-zindex="1">
                </div>

                <!-- Data Grid -->
                <div id="${gridId}"
                     data-tchmi-type="TcHmi.Controls.System.TcHmiGrid"
                     data-tchmi-left="0" data-tchmi-left-unit="px"
                     data-tchmi-top="40" data-tchmi-top-unit="px"
                     data-tchmi-right="0"
                     data-tchmi-height-mode="Content"
                     data-tchmi-zindex="1">

                    <script data-tchmi-target-attribute="data-tchmi-column-options" type="application/json">
                        [${colOptions.join(',\n                         ')}]
                    </script>
                    <script data-tchmi-target-attribute="data-tchmi-row-options" type="application/json">
                        [${rowOptions.join(',\n                         ')}]
                    </script>
                    <script data-tchmi-target-attribute="data-tchmi-cell-options" type="application/json">
                        [${cellOptions.join(',\n                         ')}]
                    </script>

${controls.map(c => indent(c, 20)).join('\n')}

                </div><!-- /${gridId} -->
            </div><!-- /${cardId} -->`.trimStart();
}
