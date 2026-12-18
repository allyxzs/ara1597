# ARA 1597 — Calendario de Derechos

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Fechas cívicas y plazos, nunca por sorpresa.

## Qué hace

Rights Calendar — civic calendar wheel. Local-first, private, zero dependencies, TypeScript standard library only. Interface complete in English (default), Portuguese and Spanish, with a visible EN/PT/ES selector and saved preference.

## Demo (salida real)

```json
{
  "total": 8,
  "reference": "2026-12-18",
  "upcoming": [
    {
      "month": 12,
      "day": 25,
      "title": "Year-end civic pause (example)",
      "category": "civic",
      "next_date": "2026-12-25",
      "days_until": 7
    },
    {
      "month": 1,
      "day": 1,
      "title": "New year - review annual deadlines",
      "category": "planning",
      "next_date": "2027-01-01",
      "days_until": 14
    },
    {
      "month": 3,
      "day": 15,
      "title": "Consumer rights awareness (example)",
      "category": "consumer",
      "next_date": "2027-03-15",
      "days_until": 87
    },
    {
      "month": 5,
      "day": 1,
      "title": "Workers day observance (example)",
      "category": "work",
      "next_date": "2027-05-01",
      "days_until": 134
    },
    {
      "month": 9,
      "day": 7,
      "title": "Independence day observance (example)",
      "category": "civic",
      "next_date": "2027-09-07",
      "days_until": 263
    },
    {
      "month": 10,
      "day": 5,
      "title": "Constitution day observance (example)",
      "category": "rights",
      "next_date": "2027-10-05",
      "days_until": 291
    },
    {
      "month": 11,
      "day": 20,
      "title": "Equality awareness day (example)",
      "category": "rights",
      "next_date": "2027-11-20",
      "days_until": 337
    },
    {
      "month": 12,
      "day": 10,
      "title": "Human rights day",
      "category": "rights",
      "next_date": "2027-12-10",
      "days_until": 357
    }
  ],
  "within_30_days": 2,
  "next": {
    "month": 12,
    "day": 25,
    "title": "Year-end civic pause (example)",
    "category": "civic",
    "next_date": "2026-12-25",
    "days_until": 7
  },
  "by_category": {
    "civic": 2,
    "consumer": 1,
    "planning": 1,
    "rights": 3,
    "work": 1
  },
  "note": "Example dates only; official calendars and deadlines vary by jurisdiction."
}
```

## Captura

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutar

```sh
./bin/ara1597 demo
./bin/ara1597 calendar exemplo/dados.json
./bin/ara1597 grafico assets/grafico.svg
./bin/ara1597 serve   # http://127.0.0.1:15970
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1597","porta":15970}`
- `GET /api/demo`
- `POST /api/calendar` with the example JSON shape.

## Pruebas

```sh
make check
```

Tests cover the core logic, the three UI dictionaries (same keys in EN/PT/ES), the language selector, and that the three READMEs exist and link to each other.

## Privacidad

Runs only on `127.0.0.1:15970`. No external network, no CDN, no telemetry, no accounts. Your data stays on your machine.

## Límites honestos

Límite honesto: es solo una herramienta de organización y educación. No brinda asesoramiento jurídico, no crea una relación abogado–cliente y no sustituye a un abogado cualificado, defensoría, tribunal ni fuente oficial. Verifique plazos, fechas y términos de su jurisdicción.

Fictional demo data only; reference dates are fixed for reproducibility. General information may not match your jurisdiction, court, clinic or official calendar.

## Licencia

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
