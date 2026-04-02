# Finance Dashboard

A modern, responsive personal finance management dashboard built with React, TypeScript, and Tailwind CSS. Track your income, expenses, and financial insights with an intuitive user interface and dark mode support.

## Overview

Finance Dashboard is a comprehensive financial tracking application that helps users manage their finances through an easy-to-use interface. The application provides real-time transaction management, visual financial insights, and role-based access control for different user types.

### Key Approach

The application follows a **component-based architecture** with:
- **Page-based routing** for main sections (Dashboard, Transactions, Insights)
- **Context API** for global state management (Dark Mode)
- **localStorage** for client-side persistence
- **Recharts** for data visualization
- **Responsive design** that adapts from mobile to desktop
- **Role-based features** (user/admin) for flexible access control

## Features

### 📊 Dashboard
- **Summary Cards**: Display key financial metrics
  - Total Balance: Overview of your current balance
  - Total Income: Aggregate of all incoming transactions
  - Total Expenses: Aggregate of all outgoing transactions
- **Visual Charts**: 
  - Balance trends over time
  - Income vs. Expense comparison
  - Expense breakdown by category

### 💳 Transactions Management
- **Transaction List**: View all income and expense transactions
- **Create Transaction**: Add new transactions with date, amount, category, and description
- **Edit Transaction**: Modify existing transaction details
- **Delete Transaction**: Remove transactions from your records
- **Search & Filter**: Find transactions by keywords or category
- **Pagination**: Navigate through large transaction lists
- **Category Organization**: Organized expense and income categories
- **LocalStorage Persistence**: All transactions are saved locally in the browser

### 📈 Insights
- **Financial Analytics**:
  - Monthly spending trends
  - Category-wise expense breakdown
  - Top 5 highest expenses
  - Monthly income vs. expenses comparison
  - Average monthly spending calculation
  - Budget performance metrics

### 🌓 Dark Mode
- Toggle dark mode for comfortable viewing in different lighting conditions
- Persistent dark mode preference
- Entire UI supports dark/light theme switching

### 🔐 Role-Based Features
- **User Role**: Standard transaction viewing and management
- **Admin Role**: Full access to all features (expandable for future features)
- Role can be switched from the header for testing

### 📱 Responsive Design
- Fully responsive layout
- Mobile-friendly navigation with collapsible sidebar
- Optimized for desktop, tablet, and mobile devices
- Touch-friendly interface for mobile users

## Tech Stack

- **Frontend Framework**: React 19.2.4 with TypeScript
- **Build Tool**: Vite 8.0.1
- **Styling**: Tailwind CSS 4.2.2 with Tailwind Vite plugin
- **Routing**: React Router v7.13.2
- **Data Visualization**: Recharts 3.8.1
- **Icons**: React Icons 5.6.0
- **Notifications**: React Hot Toast 2.6.0
- **Code Quality**: ESLint with TypeScript support
- **Package Manager**: npm

## Setup Instructions

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontend-test
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

### Available Scripts

- **`npm run dev`**: Start development server with hot reload
- **`npm run build`**: Build for production (TypeScript compilation + Vite build)
- **`npm run lint`**: Run ESLint to check code quality
- **`npm run preview`**: Preview the production build locally

## Project Structure

```
src/
├── App.tsx                 # Main application component with routing
├── main.tsx               # Application entry point
├── index.css              # Global styles
├── components/            # Reusable UI components
│   ├── Header.tsx         # Top navigation bar with role switcher
│   ├── Sidebar.tsx        # Navigation sidebar
│   └── TransactionModal.tsx  # Modal for adding/editing transactions
├── pages/                 # Page components
│   ├── DashboardPage.tsx  # Dashboard with summary cards and charts
│   ├── TransactionsPage.tsx  # Transaction management page
│   └── InsightsPage.tsx   # Financial insights and analytics
├── types/                 # TypeScript type definitions
│   ├── dashboard.types.ts
│   ├── insight.types.ts
│   └── transaction.types.ts
├── constant/              # Constants and mock data
│   ├── dashboard.constant.ts
│   ├── insights.constant.ts
│   └── transaction.constant.ts
└── context/               # React Context for global state
    └── DarkModeContext.tsx  # Dark mode state management
```

## Data

The application uses **localStorage** to persist data on the client side:
- All transactions are stored in localStorage under the `finapp_transactions` key
- Role preference is stored under the `role` key
- No backend API integration required (suitable for demo/prototype)

### Transaction Data Structure
```typescript
interface Transaction {
  id: number
  date: string
  amount: number
  category: string
  type: 'income' | 'expense'
  description: string
}
```

## Getting Started with Development

1. **Explore the Dashboard**: Visit `http://localhost:5173` to see the financial overview
2. **Add Transactions**: Navigate to the Transactions page and create sample transactions
3. **View Insights**: Check the Insights page to see analytics and trends
4. **Toggle Dark Mode**: Use the theme toggle in the header
5. **Switch Roles**: Use the role selector in the header to test admin/user features


## Code Quality

The project uses ESLint with TypeScript support to maintain code consistency. Run the linter before committing:

```bash
npm run lint
```

## Building for Production

To create an optimized production build:

```bash
npm run build
```

This will:
1. Run TypeScript type checking
2. Bundle the application with Vite
3. Output optimized files to the `dist/` directory

Preview the production build locally:

```bash
npm run preview
```


## 📧 Contact
If you have any questions or suggestions, feel free to reach out!  

* Portfolio : [Yeasin Arafat](https://yeasin-arafat-portfolio.netlify.app)
* LinkedIn: [Yeasin Arafat](https://www.linkedin.com/in/yeasinarafat121)


