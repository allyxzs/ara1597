# ARA 1597 — Calendário de Direitos

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Datas cívicas e prazos, nunca de surpresa.

## O que faz

Rights Calendar — civic calendar wheel. Local-first, private, zero dependencies, TypeScript standard library only. Interface complete in English (default), Portuguese and Spanish, with a visible EN/PT/ES selector and saved preference.

## Demo (saída real)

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

## Print

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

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

## Testes

```sh
make check
```

Tests cover the core logic, the three UI dictionaries (same keys in EN/PT/ES), the language selector, and that the three READMEs exist and link to each other.

## Privacidade

Runs only on `127.0.0.1:15970`. No external network, no CDN, no telemetry, no accounts. Your data stays on your machine.

## Limites honestos

Limite honesto: esta é apenas uma ferramenta de organização e educação. Não presta aconselhamento jurídico, não cria relação advogado–cliente e não substitui advogado qualificado, defensoria, tribunal ou fonte oficial. Verifique prazos, datas e termos da sua jurisdição.

Fictional demo data only; reference dates are fixed for reproducibility. General information may not match your jurisdiction, court, clinic or official calendar.

## Licença

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
