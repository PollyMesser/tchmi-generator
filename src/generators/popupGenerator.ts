export function buildPopup(prefix: string): string {
  const id = `${prefix}_Popup`;
  return `
<div id="${id}"
     data-tchmi-type="TcHmi.Controls.System.TcHmiPopup"
     data-tchmi-is-enabled="True"
     data-tchmi-zindex="0"
     data-tchmi-creator-visibility="Visible"
     data-tchmi-modal="False"
     data-tchmi-scrolling="Yes"
     data-tchmi-restore-bounds="True"
     data-tchmi-target-file-host-keep-alive="False"
     data-tchmi-left="10"
     data-tchmi-right="10"
     data-tchmi-top="10"
     data-tchmi-max-width="1200">
<script data-tchmi-target-attribute="data-tchmi-trigger" type="application/json">
[
  {
    "event": "%ctrl%${id}::TargetFile%/ctrl%",
    "actions": [
      {
        "objectType": "WriteToSymbol",
        "active": true,
        "symbolExpression": "%ctx%owner::TargetFile%/ctx%",
        "value": {
          "objectType": "StaticValue",
          "valueType": "tchmi:framework#/definitions/TcHmi.Controls.System.TcHmiPopup.TargetFile",
          "value": null
        },
        "asyncWait": true
      }
    ]
  }
]
</script>
</div>`.trimStart();
}
