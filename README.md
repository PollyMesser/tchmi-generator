# TcHMI Content Generator

Ein React/TypeScript-Tool zum Generieren von TcHMI `.content`-Seiten.

## Features

- Konfigurierbare Karten (Anzahl, Spalten, Zeilen, Control-Typ pro Zelle)
- Unterstützte Controls: `TcHmiTextblock`, `TcHmiCheckbox`, `TcHmiNumericInput`, `TcHmiButton`, `TcHmiTimespanInput`
- Buttons mit gemeinsamem `TcHmiPopup` (performantes Shared-Popup-Pattern)
- Eindeutiger Prefix für alle Control-IDs der Seite
- Automatische Padding-Regeln und `RenderedHeight`-Binding für die letzte Zeile
- Generierter Code direkt kopierbar

## Lokale Entwicklung

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
