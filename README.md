# Miracles

A clean, modern React app documenting Eucharistic miracles catalogued by Saint Carlo Acutis.

## Features

- **REST API** — `GET /api/miracles` with search, filter, and sort query params
- **140 documented miracles** sourced from [eucharisticmiracles.faith](https://eucharisticmiracles.faith)
- **Light & dark mode** with persistent theme preference
- **Search & filters** by country, miracle type, and century
- **Detail modal** with links to the original catalog

## API Endpoints

| Endpoint | Description |
|---|---|
| `GET /api/miracles` | List all miracles (supports `?search=`, `?country=`, `?type=`, `?century=`, `?sort=`) |
| `GET /api/miracles/:id` | Get a single miracle by slug |

Static fallback: `/api/miracles.json` (used in production builds)

## Development

```bash
npm install
npm run dev
```

Regenerate data from source:

```bash
npm run generate-data
```

## Data Source

Miracle data is compiled from the international exhibition
[*The Eucharistic Miracles of the World*](https://eucharisticmiracles.faith),
originally researched and documented by Blessed Carlo Acutis.
