# Sample Fintech Platform

A Next.js application that demonstrates integration with the Capital One Nessie API sandbox for displaying accounts and transactions.

## Setup Instructions

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd sample-fintech-platform
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Configuration**

   Create a `.env.local` file in the root directory with the following variables:

   ```
   NESSIE_API_KEY=your_nessie_api_key_here
   NESSIE_BASE=https://api.nessieisreal.com/v1
   ```

   **Note**: The API key should be kept secure and never committed to version control.

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Open the application**

   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## How to Run

1. Start the development server:

   ```bash
   npm run dev
   ```

2. Open your browser and go to:

   - **Home**: [http://localhost:3000](http://localhost:3000)
   - **Dashboard**: [http://localhost:3000/dashboard](http://localhost:3000/dashboard)

3. Navigate through the application:
   - View accounts on the dashboard
   - Click "View transactions" to see account-specific transactions
   - Use the "Simulate Purchase" feature to create test transactions

## Features

- **Dashboard**: Displays all accounts from the Nessie sandbox
- **Account Details**: Shows individual account information and balance
- **Transaction History**: Lists all purchases/transactions for a specific account
- **Demo Purchase**: Simulate new transactions using the sandbox API
- **Responsive Design**: Works on desktop and mobile devices
- **Dark Mode Support**: Automatically adapts to system theme

## Nessie API Endpoints Used

The application uses the following Nessie API endpoints through a secure server-side proxy:

- `GET /accounts` - Retrieve all accounts
- `GET /accounts/{id}` - Get specific account details
- `GET /accounts/{id}/purchases` - Get account transaction history
- `POST /accounts/{id}/purchases` - Create a new purchase/transaction

## Architecture

- **Server-Side Proxy**: All API calls go through `/api/nessie/[...path]/route.ts` to protect the API key
- **Client Wrapper**: `lib/nessie.ts` provides a clean interface for making API calls
- **Server Components**: Dashboard and transaction pages use Next.js Server Components for optimal performance
- **Client Components**: Interactive features like the purchase form use React Client Components

## Security

- API keys are kept server-side only and never exposed to the browser
- All Nessie API calls are proxied through Next.js API routes
- Environment variables are properly configured for local development

## Technologies Used

- **Next.js 15** with App Router
- **React 19** with Server and Client Components
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Capital One Nessie API** for financial data
