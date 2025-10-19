# Sample Fintech Platform (for OpenLedger)

## Overview

This is a Next.js sample fintech application that provides simulated financial data via the Capital One Nessie API. It serves as a data source and test environment for OpenLedger, an AI-driven financial transparency and compliance system.

The platform simulates the banking experience of **John Doe**, a demo customer with 8 active accounts in Lynch Station, VA. It showcases how a customer would view their financial information, including accounts, balances, and comprehensive transaction history.

The platform allows you to:

- View multiple accounts for a demo customer (John Doe)
- See real-time balances and transaction histories
- Browse bills, deposits, transfers, and withdrawals
- Use a secure proxy to keep API keys private
- Review privacy and data policies via a downloadable text file

Built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, and the Nessie Sandbox API.

## Features

- **Demo Customer Profile** - Experience the platform as John Doe with 8 active accounts
- **Account Dashboard** - View all accounts with real-time balances and account types
- **Transaction History** - Comprehensive records including bills, deposits, transfers, and withdrawals
- **Filtered Data** - Automatically filters to show only John Doe's accounts and transactions
- **Secure Proxy** - Server-side API proxy keeps credentials private
- **Modern UI** - Gradient backgrounds, card layouts, responsive design with Tailwind CSS v4
- **Real-time Data** - Force-dynamic rendering for up-to-date information
- **Privacy Policy** - Downloadable text file with comprehensive data and analytics policy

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

## Demo Customer

The platform is pre-configured to display data for **John Doe**:

- **Customer ID:** `56c66be5a73e492741507273`
- **Location:** Lynch Station, VA
- **Accounts:** 8 active accounts (Checking, Savings, Credit Cards)
- **Total Balance:** ~$72,000 across all accounts
- **Transactions:** Bills, deposits, transfers, and withdrawals

This simulates a real customer's view of their financial dashboard.

## Project Structure

```
sample-fintech-platform/
├── app/
│   ├── api/nessie/[...path]/     # Server-side API proxy
│   │   └── route.ts               # Handles GET, POST, PUT, DELETE
│   ├── dashboard/                 # Accounts dashboard page (filtered to John Doe)
│   │   └── page.tsx
│   ├── transactions/[accountId]/  # Transaction detail page with all transaction types
│   │   └── page.tsx
│   ├── layout.tsx                 # Root layout with Barlow font
│   ├── page.tsx                   # Landing page with demo customer profile
│   └── globals.css                # Global styles with Tailwind v4
├── lib/
│   └── nessie.ts                  # Client wrapper for Nessie API
├── public/
│   └── privacy-policy.txt         # Privacy and data policy (plain text)
└── .env.local                     # API credentials (not in git)
```

## How It Works

### Data Flow

1. **Landing Page** (`/`) - Displays John Doe's profile card and CTA to view accounts
2. **Dashboard** (`/dashboard`) - Fetches all accounts from Nessie API, filters to show only John Doe's 8 accounts
3. **Transaction Page** (`/transactions/[accountId]`) - Displays account details and fetches:
   - Bills from `/enterprise/bills` (filtered by `account_id`)
   - Deposits from `/enterprise/deposits` (filtered by `payee_id`)
   - Transfers from `/enterprise/transfers` (filtered by `payee_id` or `payer_id`)
   - Withdrawals from `/enterprise/withdrawals` (filtered by `payer_id`)
4. All transactions are combined, sorted by date, and displayed in a unified table

### Security

- The app uses a **server-side proxy** (`/api/nessie/[...path]`) that keeps the API key hidden from the client
- All API requests route through the proxy, which adds the API key as a query parameter
- The proxy supports GET, POST, PUT, and DELETE methods, forwarding all requests to the Nessie API
- Environment variables are only accessible server-side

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

The application uses the following Nessie API endpoints via the proxy:

| Purpose              | Client Endpoint                         | External Endpoint            | Method | Filtering                       |
| -------------------- | --------------------------------------- | ---------------------------- | ------ | ------------------------------- |
| List all accounts    | `/api/nessie/enterprise/accounts`       | `/enterprise/accounts`       | GET    | Filter by `customer_id`         |
| Get account details  | `/api/nessie/enterprise/accounts/{id}`  | `/enterprise/accounts/{id}`  | GET    | -                               |
| List all bills       | `/api/nessie/enterprise/bills`          | `/enterprise/bills`          | GET    | Filter by `account_id`          |
| List all deposits    | `/api/nessie/enterprise/deposits`       | `/enterprise/deposits`       | GET    | Filter by `payee_id`            |
| List all transfers   | `/api/nessie/enterprise/transfers`      | `/enterprise/transfers`      | GET    | Filter by `payee_id`/`payer_id` |
| List all withdrawals | `/api/nessie/enterprise/withdrawals`    | `/enterprise/withdrawals`    | GET    | Filter by `payer_id`            |
| Create deposit       | `/api/nessie/accounts/{id}/deposits`    | `/accounts/{id}/deposits`    | POST   | -                               |
| Create withdrawal    | `/api/nessie/accounts/{id}/withdrawals` | `/accounts/{id}/withdrawals` | POST   | -                               |

**Note:** The enterprise endpoints return data for all customers, so client-side filtering is applied to show only John Doe's data.

**Documentation:** [Nessie API Enterprise Docs](http://api.nessieisreal.com/documentation?url=/enterprise/api-docs)

### Client Library (`lib/nessie.ts`)

The app provides a simple client wrapper:

```typescript
import {
  getAccounts,
  getAccount,
  getAllBills,
  getAllDeposits,
  getAllTransfers,
  getAllWithdrawals,
  createDeposit,
  createWithdrawal,
} from "@/lib/nessie";

// Fetch all accounts
const accounts = await getAccounts();

// Fetch single account
const account = await getAccount(accountId);

// Fetch all transactions (enterprise endpoints)
const bills = await getAllBills();
const deposits = await getAllDeposits();
const transfers = await getAllTransfers();
const withdrawals = await getAllWithdrawals();

// Create transactions (regular endpoints)
await createDeposit(accountId, {
  medium: "balance",
  transaction_date: "2025-01-15",
  status: "completed",
  amount: 100.0,
  description: "Test deposit",
});

await createWithdrawal(accountId, {
  medium: "balance",
  transaction_date: "2025-01-15",
  status: "completed",
  amount: 50.0,
  description: "Test withdrawal",
});
```

---

## Troubleshooting

### Connection Refused / Fetch Failed

If you see `ECONNREFUSED` or `fetch failed` errors:

- Ensure `NESSIE_BASE` uses `http://` not `https://` (the Nessie API does not support HTTPS)
- Verify your API key is correct
- Check that the Nessie API is accessible: `curl http://api.nessieisreal.com/enterprise/accounts?key=YOUR_KEY`

### No Accounts Showing

- Restart the dev server after changing `.env.local`
- Check browser console and terminal for error messages
- Verify the proxy is working: visit `http://localhost:3000/api/nessie/enterprise/accounts` directly
- Ensure the `TARGET_CUSTOMER_ID` in `app/dashboard/page.tsx` matches a valid customer with accounts

### Invalid URL Errors

- The `lib/nessie.ts` uses absolute URLs for server-side fetches
- If running on a different port, update the default `baseUrl` in `lib/nessie.ts`
- Set `NEXT_PUBLIC_APP_URL` environment variable if deploying (defaults to `http://localhost:3001`)

### Next.js 15 Params Warning

If you see "params should be awaited" warnings:

- In Next.js 15, `params` is a Promise in dynamic routes
- Always `await params` at the top of your page component: `const { accountId } = await params;`

### No Transactions Showing

- The enterprise endpoints return all transactions for all customers
- Ensure filtering logic correctly matches `account_id`, `payee_id`, or `payer_id`
- Check that the account ID exists in the Nessie API data

---

## Technology Stack

- **Framework:** Next.js 15 (App Router, Server Components)
- **UI Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Font:** Barlow (Google Fonts)
- **API:** Capital One Nessie Sandbox API
- **Deployment:** Local development (ready for Vercel/Netlify)

---

This setup is intended for local testing and AI audit simulation. It serves as the data source for OpenLedger, demonstrating how customer financial data flows through a modern fintech application. Future enhancements may include authentication, real-time logging to Supabase, and integration with DigitalOcean Gradient AI agents for compliance monitoring.
