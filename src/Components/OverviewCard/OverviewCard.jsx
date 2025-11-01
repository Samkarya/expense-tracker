import { useContext, useState } from "react"
import {TransactionContext} from "../../utils/transactionContext"
import BudgetModal from "../BudgetModal/BudgetModal";
import './OverviewCard.css';

function OverviewCard(){
  const {TotalExpense, TotalIncome, Budget} = useContext(TransactionContext);
  const [budgetModal, setBudgetModal] =useState(false);

  function onClose(){
    setBudgetModal(false);
  }

  return(
      <>
      <div className="overview-grid">
        <div className={`card balance-card ${(TotalIncome-TotalExpense)>=0?'positive':'negative'}`}>
          <div className="card-header">
            <div className="card-header-left">
              <span className="card-icon">
                <i className="fa-solid fa-dollar-sign"></i>
              </span>
              <h3>Current Balance</h3>
            </div>
          </div>
          <p className="card-value">{TotalIncome-TotalExpense}</p>
        </div>
        <div className="card income-card">
          <div className="card-header">
            <span className="card-icon"><i className="fa-solid fa-arrow-trend-up"></i></span>
            <h3>Total Income</h3>
          </div>
          <p className="card-value">{TotalIncome}</p>
        </div>
        <div className="card expense-card">
          <div className="card-header">
            <span className="card-icon"><i className="fa-solid fa-arrow-trend-down"></i></span>
            <h3>Total Expenses</h3>
          </div>
          <p className="card-value">{TotalExpense}</p>
        </div>
        <div className="card budget-card">
          <div className="card-header">
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span className="card-icon"><i className="fa-solid fa-bullseye"></i></span>
              <h3>Budget</h3>
            </div>
            <button className="budget-edit-btn" onClick={()=>setBudgetModal(true)}>
              <i className="fa-solid fa-pen"></i> Edit
            </button>
          </div>
          <p className="card-value">{Budget===0?'No Budget Yet':Budget}</p>
          <div className="progress-bar-bg">
            <div className={`progress-bar-fg ${Budget===0?'':Budget<=TotalExpense?'over-budget':'normal'}`} style={{ width: `${(TotalExpense/Budget)*100}%` }}></div>
          </div>
          <p className={`budget-remaining-text ${Budget<=TotalExpense?'over-budget':''}`}>
            {Budget===0?'':Budget<=TotalExpense?'Over budget':`Remaining: ${Budget-TotalExpense}`}
           
          </p>
        </div>
      </div>
      {budgetModal?<BudgetModal onClose={onClose}/>:''}
      </>
  )
}
export default OverviewCard