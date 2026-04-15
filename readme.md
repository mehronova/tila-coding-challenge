# Tila Seaport Integration Challenge

A full-stack application that syncs seaport data from an Azure Blob Storage Excel file into a PostgreSQL database and displays it on a React dashboard.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | NestJS 11, GraphQL (Apollo Server 5), Prisma 7 |
| **Frontend** | React 19, Vite 8, Apollo Client 4 |
| **Database** | PostgreSQL |
| **ETL** | xlsx parser, Azure Blob Storage SAS, `@nestjs/schedule` (cron) |

## Prerequisites

- Node.js v24+
- PostgreSQL running locally
- npm

## Getting Started

### 1. Clone and install dependencies

```bash
git clone <repo-url> && cd tila-coding-challenge
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure environment

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` with your PostgreSQL credentials and Azure SAS URL.

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `AZURE_STORAGE_SAS_URL` | SAS URL for the Azure Blob container (the app auto-appends `restype` and `comp` params if missing) |

### 3. Set up the database

```bash
cd backend
npx prisma migrate deploy
npx prisma generate
```

### 4. Run the app

```bash
# Terminal 1 — Backend (port 3000)
cd backend
npm run start:dev

# Terminal 2 — Frontend (port 5173)
cd frontend
npm run dev
```

The backend runs the ETL automatically on boot and every 12 hours — it fetches the Excel file from Azure, validates and transforms the data, and upserts it into PostgreSQL in batches of 500.

Open http://localhost:5173 to view the seaport dashboard.

## Project Structure

```
backend/
  src/
    main.ts             # App bootstrap (port 3000, CORS enabled)
    app.module.ts       # Root module (Config, Schedule, GraphQL, ETL, Seaport)
    prisma.service.ts   # Prisma connection with PostgreSQL adapter
    etl/
      etl.service.ts    # ETL: fetch Excel from Azure → validate → upsert
    seaport/
      seaport.model.ts  # GraphQL Seaport type
      seaport.resolver.ts
      seaport.service.ts
    constants/
      country-isos.ts   # 195+ country name → ISO code lookup
  prisma/
    schema.prisma       # Seaport model (unique on locode)

frontend/
  src/
    main.tsx            # Apollo Client setup (http://localhost:3000/graphql)
    App.tsx             # Seaport dashboard table
    graphql/queries.ts  # GetSeaports query
    types/seaport.ts    # Seaport TypeScript interface
```

## API

GraphQL playground available at http://localhost:3000/graphql

```graphql
query {
  seaports {
    id
    portName
    locode
    latitude
    longitude
    timezoneOlson
    countryIso
    createdAt
    updatedAt
  }
}
```

## ETL Pipeline

1. Lists blobs in the Azure container via SAS URL
2. Finds the first `.xlsx` / `.xls` file
3. Downloads and parses it with the `xlsx` library
4. For each row: cleans port name, validates lat/lon, maps country name → ISO code
5. Upserts into PostgreSQL by `locode` (unique key) in batched transactions