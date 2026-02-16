# Arcadia Web

Landing page per **Arcadia AI Receptionist** — il receptionist virtuale basato su intelligenza artificiale, progettato per concessionarie auto italiane.

## Panoramica

Sito single-page che presenta il servizio Arcadia: gestione autonoma di telefonate, WhatsApp ed email per concessionarie, attivo 24/7 con voce naturale italiana.

**Sezioni:**

- Hero con CTA e statistiche chiave
- Il Problema — opportunità perse dalle concessionarie
- La Soluzione — flusso in 5 step
- Canali — Telefono (Voce AI), WhatsApp, Email con esempi di conversazione
- Servizi Gestiti — Assistenza, Ricambi, Vendita, Domande Generali
- Integrazione DMS — DealerSocket, CDK Global, Keyloop, Google Calendar, API REST
- Analisi e Reportistica — dati raccolti e insights disponibili
- Prezzi — 3 piani (Starter, Professional, Enterprise)
- Casi d'Uso — 3 case study con risultati concreti
- Sicurezza e Privacy — GDPR, crittografia, data retention
- FAQ — domande frequenti con accordion
- Contatti — CTA finale con email, telefono e richiesta demo

## Tech Stack

| Tecnologia | Versione |
|---|---|
| Angular | 21 |
| Tailwind CSS | 4.1 |
| TypeScript | 5.9 |
| Node.js | 22+ (LTS consigliato) |

- Architettura **NgModule** (no standalone components)
- Styling con **Tailwind CSS** utility-first — palette dark/pastel
- Font: **Inter** (Google Fonts)
- Smooth scroll con anchor navigation

## Prerequisiti

- [Node.js](https://nodejs.org/) v22 LTS o superiore
- npm v10+

## Installazione

```bash
git clone https://github.com/<your-org>/arcadia-web.git
cd arcadia-web
npm install
```

## Comandi

| Comando | Descrizione |
|---|---|
| `npm start` | Avvia il dev server su `http://localhost:4200` |
| `npm run build` | Build di produzione in `dist/arcadia-web/` |
| `npm run watch` | Build in watch mode (development) |
| `npm test` | Esegue i test con Vitest |

## Struttura del Progetto

```
src/app/
├── app-module.ts                  # AppModule con tutte le dichiarazioni
├── app.ts / app.html / app.scss   # Root component
└── components/
    ├── navbar/                    # Navigazione fissa con anchor links
    ├── hero/                      # Sezione hero con CTA
    ├── problem/                   # Il Problema — statistiche
    ├── solution/                  # La Soluzione — timeline 5 step
    ├── channels/                  # Canali — Telefono, WhatsApp, Email
    ├── services/                  # Servizi gestiti
    ├── integration/               # Integrazione DMS
    ├── analytics/                 # Analisi e reportistica
    ├── pricing/                   # Piani e prezzi
    ├── case-studies/              # Casi d'uso
    ├── security/                  # Sicurezza e privacy
    ├── faq/                       # Domande frequenti (accordion)
    └── contact/                   # Contatti e footer
```

## Licenza

Tutti i diritti riservati.
