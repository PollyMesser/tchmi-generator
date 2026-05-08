
/** Baut das Cards-Grid (1 Spalte, N Zeilen mit je 8px L/R Padding) */
export function buildCardsGrid(id: string, cardCount: number, cardsHtml: string): string {
  const rowOptions = Array.from({ length: cardCount }, () =>
    `{ "height": 1, "heightMode": "Content", "heightUnit": "factor" }`
  );

  const cellOptions = Array.from({ length: cardCount }, (_, i) =>
    `{ "columnIndex": 0, "rowIndex": ${i}, "padding": { "left": 8, "right": 8, "top": 4, "bottom": 4, "leftUnit": "px", "rightUnit": "px", "topUnit": "px", "bottomUnit": "px" } }`
  );

  return `
        <!-- Cards-Grid: 1 Spalte, ${cardCount} Zeilen -->
        <div id="${id}"
             data-tchmi-type="TcHmi.Controls.System.TcHmiGrid"
             data-tchmi-left="0" data-tchmi-left-unit="px"
             data-tchmi-top="0" data-tchmi-top-unit="px"
             data-tchmi-right="0"
             data-tchmi-height-mode="Content"
             data-tchmi-zindex="1">

            <script data-tchmi-target-attribute="data-tchmi-column-options" type="application/json">
                [{ "width": 1, "widthMode": "Value", "widthUnit": "factor", "overflow": false }]
            </script>
            <script data-tchmi-target-attribute="data-tchmi-row-options" type="application/json">
                [${rowOptions.join(',\n                 ')}]
            </script>
            <script data-tchmi-target-attribute="data-tchmi-cell-options" type="application/json">
                [${cellOptions.join(',\n                 ')}]
            </script>

${cardsHtml}
        </div><!-- /${id} -->`.trimStart();
}

/** Baut das äußere Grid (max-width 1200, zentriert, 2 Zeilen: Karten + optional Buttons) */
export function buildOuterGrid(
  id: string,
  _prefix: string,
  innerHtml: string,
  hasButtons: boolean
): string {
  const rowOptions = hasButtons
    ? `[
                { "height": 1, "heightMode": "Content", "heightUnit": "factor" },
                { "height": 1, "heightMode": "Content", "heightUnit": "factor" }
            ]`
    : `[{ "height": 1, "heightMode": "Content", "heightUnit": "factor" }]`;

  const cellOptions = hasButtons
    ? `[
                { "columnIndex": 0, "rowIndex": 0, "padding": { "left": 16, "right": 16, "top": 16, "bottom": 8, "leftUnit": "px", "rightUnit": "px", "topUnit": "px", "bottomUnit": "px" } },
                { "columnIndex": 0, "rowIndex": 1, "padding": { "left": 16, "right": 16, "top": 8, "bottom": 16, "leftUnit": "px", "rightUnit": "px", "topUnit": "px", "bottomUnit": "px" } }
            ]`
    : `[{ "columnIndex": 0, "rowIndex": 0, "padding": { "left": 16, "right": 16, "top": 16, "bottom": 16, "leftUnit": "px", "rightUnit": "px", "topUnit": "px", "bottomUnit": "px" } }]`;

  // Region_Center trigger for centering
  const trigger = JSON.stringify([
    {
      event: '%ctrl%Region_Center::RenderedWidth%/ctrl%',
      actions: [
        {
          objectType: 'WriteToSymbol',
          active: true,
          symbolExpression: '%ctx%owner::Left%/ctx%',
          value: {
            objectType: 'Symbol',
            valueType: 'tchmi:framework#/definitions/MeasurementValue',
            symbolExpression: `%f%Math.max(0, (%ctrl%Region_Center::RenderedWidth%/ctrl% - 1200) / 2)%/f%`,
          },
          asyncWait: true,
        },
      ],
    },
  ], null, 2);

  return `
    <!-- ═══════════════════════════════════════════════════════
         ÄUSSERES GRID (Zentrierung, max-width 1200)
    ═══════════════════════════════════════════════════════ -->
    <div id="${id}"
         data-tchmi-type="TcHmi.Controls.System.TcHmiGrid"
         data-tchmi-left="0" data-tchmi-left-unit="px"
         data-tchmi-top="0" data-tchmi-top-unit="px"
         data-tchmi-width-unit="px"
         data-tchmi-height-mode="Content"
         data-tchmi-right="0"
         data-tchmi-max-width="1200"
         data-tchmi-horizontal-alignment="Center"
         data-tchmi-zindex="1">

        <script data-tchmi-target-attribute="data-tchmi-column-options" type="application/json">
            [{ "width": 1, "widthMode": "Value", "widthUnit": "factor", "overflow": false }]
        </script>
        <script data-tchmi-target-attribute="data-tchmi-row-options" type="application/json">
            ${rowOptions}
        </script>
        <script data-tchmi-target-attribute="data-tchmi-cell-options" type="application/json">
            ${cellOptions}
        </script>

${innerHtml}
    <script data-tchmi-target-attribute="data-tchmi-trigger" type="application/json">
${trigger}
    </script>
    </div><!-- /${id} -->`.trimStart();
}
