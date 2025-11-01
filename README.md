# React Expense Tracker

A responsive and intuitive web application for tracking personal income and expenses. This project demonstrates modern front-end development techniques with React, focusing on state management, component-based architecture, and data manipulation.

## 🌟 Features

- **Add, Edit, and Delete Transactions:** Easily manage your financial entries through an intuitive modal interface.
- **Overview Dashboard:** At-a-glance view of your total income, expenses, and current balance.
- **Budget Management:** Set a monthly budget and visually track your spending progress with a progress bar.
- **Transaction History:** View a complete list of all your transactions.
- **Filtering:** Filter transactions to show all, only income, or only expenses.
- **Recent Activity:** A dedicated card highlights your last three transactions.
- **Export to CSV:** Download your complete transaction history as a `.csv` file with a single click.
- **Fully Responsive:** A mobile-first design that works beautifully on all screen sizes.

## 🛠️ Tech Stack & Key Concepts Demonstrated

This project was built to showcase proficiency in modern JavaScript and React development.

### Core Technologies
- **React:** The application is built using React for a declarative and component-driven UI.
- **React Hooks:** Extensive use of `useState`, `useEffect`, and `useContext` for managing component state and side effects.
- **Modern CSS:** Styled with advanced CSS features including Grid, Flexbox, Custom Properties, and keyframe animations for a dynamic and responsive layout.

### Key JavaScript & React Concepts

#### 1. **React Context API for Global State Management**
To avoid prop-drilling and manage the application's global state efficiently, the Context API is used. The `TransactionContext` (`src/utils/transactionContext.jsx`) centralizes all core data and logic:
- It holds the `transaction` array, `Budget`, `TotalIncome`, and `TotalExpense`.
- It provides handler functions (`AddTransaction`, `EditTransaction`, `DeleteTransaction`, `AddBudget`) to all components that consume the context.

#### 2. **Advanced JavaScript Array Functions**
The project heavily relies on modern JavaScript array methods to manipulate and derive data:
- **`.map()`**: Used in `TransactionList.jsx` and `RecentTransactionCard.jsx` to iterate over the transaction array and render UI elements for each item.
- **`.filter()`**:
    - In `TransactionList.jsx`, it filters the displayed transactions based on user selection (All, Income, or Expense).
    - In `transactionContext.jsx`, it's used to separate income and expense items before calculating totals and to find and remove a transaction when `DeleteTransaction` is called.
- **`.reduce()`**: The `useEffect` hook in `transactionContext.jsx` uses `.reduce()` to efficiently calculate the `TotalIncome` and `TotalExpense` from the transaction array whenever it changes.

#### 3. **React-CSV for Data Exporting**
The **Export CSV** functionality is implemented using the `react-csv` library.
- The `ExportCSV.jsx` component wraps the `CSVLink` component from this library.
- It pulls the transaction data directly from the `TransactionContext` and formats it according to predefined headers, providing a simple and effective data export feature.

## 📂 Project Structure

The project is organized into a `Components` directory, with each component neatly contained in its own folder along with its specific CSS. A `utils` directory holds the React Context for state management.