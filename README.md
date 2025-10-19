# Sample Fintech Platform (for OpenLedger)

## Overview

This is a Next.js sample fintech application that provides simulated financial data via the Capital One Nessie API. It serves as a data source and test environment for OpenLedger, an AI-driven financial transparency and compliance system.

The platform allows you to:

- View and manage user accounts
- See real-time balances and transaction histories
- Simulate new purchases through the Nessie API
- Use a secure proxy to keep API keys private

Built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, and the Nessie Sandbox API.

## Features

- 🏦 **Account Dashboard** - View all accounts with real-time balances and account types
- 💳 **Transaction History** - Detailed transaction records per account
- 🛒 **Purchase Simulator** - Create test purchases through the Nessie API
- 🔒 **Secure Proxy** - Server-side API proxy keeps credentials private
- 🎨 **Modern UI** - Gradient backgrounds, card layouts, responsive design
- ⚡ **Real-time Data** - Force-dynamic rendering for up-to-date information

## Setup

1. Clone and install dependencies:

```bash
git clone https://github.com/yourusername/sample-fintech-platform.git
cd sample-fintech-platform
npm install
```

2. Create a `.env.local` file with your Nessie API credentials:

```
NESSIE_API_KEY=your_key_here
NESSIE_BASE=http://api.nessieisreal.com
```

**Note:** The Nessie API requires HTTP (not HTTPS) connections. Get your API key from [http://api.nessieisreal.com](http://api.nessieisreal.com).

3. Run the development server:

```bash
npm run dev
```

Visit http://localhost:3000

## Project Structure

```
sample-fintech-platform/
├── app/
│   ├── api/nessie/[...path]/     # Server-side API proxy
│   │   └── route.ts               # Handles GET, POST, PUT, DELETE
│   ├── dashboard/                 # Accounts dashboard page
│   │   └── page.tsx
│   ├── transactions/[accountId]/  # Transaction detail page
│   │   └── page.tsx
│   ├── layout.tsx                 # Root layout with fonts
│   ├── page.tsx                   # Home page
│   └── globals.css                # Global styles
├── lib/
│   └── nessie.ts                  # Client wrapper for Nessie API
└── .env.local                     # API credentials (not in git)
```

## How It Works

- The app fetches account and transaction data from the **Nessie Enterprise API** through a secure server-side proxy (`/api/nessie/[...path]`) that keeps API keys hidden from the client.
- Users can view account summaries on the dashboard (`/dashboard`) with real-time balances.
- Transaction histories are viewable per account (`/transactions/[accountId]`).
- A purchase simulator allows creating test transactions through the API.
- The proxy supports GET, POST, PUT, and DELETE methods, forwarding all requests to the Nessie API.

## Integration with OpenLedger

This platform acts as the data environment for OpenLedger by:

- Providing real financial data flows for audit and classification
- Enabling trace data collection for AI drift detection
- Triggering audit and consent recording agents on user actions
- Supporting automated generation of privacy disclosures

OpenLedger uses this data to analyze, verify, and generate compliance evidence.

## API Info

All client requests go through the internal proxy at `/api/nessie/[...path]`, which forwards to the Nessie Enterprise API.

### Proxy Architecture

```
Client Request:  /api/nessie/enterprise/accounts
       ↓
Proxy adds API key as query parameter
       ↓
External API:   http://api.nessieisreal.com/enterprise/accounts?key=...
```

### Endpoints

The application uses the following Nessie Enterprise endpoints via the proxy:

| Purpose             | Client Endpoint                                  | External Endpoint                     | Method |
| ------------------- | ------------------------------------------------ | ------------------------------------- | ------ |
| List all accounts   | `/api/nessie/enterprise/accounts`                | `/enterprise/accounts`                | GET    |
| Get account details | `/api/nessie/enterprise/accounts/{id}`           | `/enterprise/accounts/{id}`           | GET    |
| List purchases      | `/api/nessie/enterprise/accounts/{id}/purchases` | `/enterprise/accounts/{id}/purchases` | GET    |
| Create purchase     | `/api/nessie/enterprise/accounts/{id}/purchases` | `/enterprise/accounts/{id}/purchases` | POST   |

**Documentation:** [Nessie API Enterprise Docs](http://api.nessieisreal.com/documentation?url=/enterprise/api-docs)

### Client Library (`lib/nessie.ts`)

The app provides a simple client wrapper:

```typescript
import {
  getAccounts,
  getAccount,
  getPurchases,
  createPurchase,
} from "@/lib/nessie";

// Fetch all accounts
const accounts = await getAccounts();

// Fetch single account
const account = await getAccount(accountId);

// Fetch purchases for an account
const purchases = await getPurchases(accountId);

// Create a new purchase
await createPurchase(accountId, {
  merchant_id: "...",
  medium: "balance",
  purchase_date: "2025-01-15",
  amount: 12.34,
  description: "Test purchase",
});
```

---

## Troubleshooting

### Connection Refused / Fetch Failed

If you see `ECONNREFUSED` or `fetch failed` errors:

- Ensure `NESSIE_BASE` uses `http://` not `https://`
- Verify your API key is correct
- Check that the Nessie API is accessible: `curl http://api.nessieisreal.com/enterprise/accounts?key=YOUR_KEY`

### No Accounts Showing

- Restart the dev server after changing `.env.local`
- Check browser console and terminal for error messages
- Verify the proxy is working: visit `http://localhost:3000/api/nessie/enterprise/accounts` directly

### Invalid URL Errors

- The `lib/nessie.ts` uses absolute URLs for server-side fetches
- Set `NEXT_PUBLIC_APP_URL` environment variable if deploying (defaults to `http://localhost:3000`)

---

This setup is intended for local testing and AI audit simulation. Future enhancements may include authentication, logging to Supabase, and integration with DigitalOcean Gradient AI agents.
