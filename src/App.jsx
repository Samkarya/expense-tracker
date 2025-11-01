import './App.css';
import Header from './Components/Header/Header';
import OverviewCard from './Components/OverviewCard/OverviewCard';
import RecentTransactionCard from './Components/RecentTransactionCard/RecentTransactionCard';
import TransactionList from './Components/TransactionList/TransactionList';

const App = () => {
  return (
    <div className="expense-tracker-container">
      <div className="expense-tracker-content">
        <Header/>
        <OverviewCard/>
        <div className="main-content-grid">
          <RecentTransactionCard/>
          <TransactionList/>
        </div>
      </div>
    </div>
  );
};

export default App;