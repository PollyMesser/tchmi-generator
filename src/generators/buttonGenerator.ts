import type { ButtonConfig } from '../types/config';

export function buildButton(button: ButtonConfig, prefix: string, popupId: string): string {
  const id = `${prefix}_Btn_${button.name}`;
  const actions = JSON.stringify(
    [
      {
        objectType: 'WriteToSymbol',
        active: true,
        symbolExpression: `%ctrl%${popupId}::TargetFile%/ctrl%`,
        value: {
          objectType: 'StaticValue',
          valueType: 'tchmi:framework#/definitions/TcHmi.Controls.System.TcHmiPopup.TargetFile',
          value: { path: button.popupContentPath },
        },
        asyncWait: true,
      },
      {
        objectType: 'WriteToSymbol',
        active: true,
        symbolExpression: `%ctrl%${popupId}::HeaderText%/ctrl%`,
        value: {
          objectType: 'StaticValue',
          valueType: 'tchmi:general#/definitions/String',
          value: button.popupHeaderText,
        },
        asyncWait: true,
      },
      {
        objectType: 'WriteToSymbol',
        active: true,
        symbolExpression: `%ctrl%${popupId}::Height%/ctrl%`,
        value: {
          objectType: 'StaticValue',
          valueType: 'tchmi:framework#/definitions/MeasurementValue',
          value: button.popupHeight,
        },
        asyncWait: true,
      },
      {
        objectType: 'ControlApiFunction',
        active: true,
        control: popupId,
        fn: 'open',
        asyncWait: true,
      },
    ],
    null,
    2
  );

  const trigger = JSON.stringify(
    [
      {
        event: `%ctx%owner::Id|EventRegistrationMode=Resolve%/ctx%.onPressed`,
        actions: JSON.parse(actions),
      },
    ],
    null,
    2
  );

  const borderRadius = JSON.stringify(
    { topLeft: 8, topRight: 8, bottomLeft: 8, bottomRight: 8,
      topLeftUnit: 'px', topRightUnit: 'px', bottomLeftUnit: 'px', bottomRightUnit: 'px' },
    null, 2
  );

  return `
<div id="${id}"
     data-tchmi-type="TcHmi.Controls.Beckhoff.TcHmiButton"
     data-tchmi-width="180" data-tchmi-width-unit="px"
     data-tchmi-height="40" data-tchmi-height-unit="px"
     data-tchmi-word-wrap="True"
     data-tchmi-text="${button.label}"
     data-tchmi-text-font-size="16"
     data-tchmi-zindex="3">
<script data-tchmi-target-attribute="data-tchmi-border-radius" type="application/json">
${borderRadius}
</script>
<script data-tchmi-target-attribute="data-tchmi-trigger" type="application/json">
${trigger}
</script>
</div>`.trimStart();
}
