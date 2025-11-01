import { useState } from "react";
import TransactionModal from '../TransactionModal/TransactionModal';
import ExportCSV from "../ExportCSV/ExportCSV";
import './Header.css'

function Header(){
  const [addModal, setAddModal] = useState(false);
  
  function onClose(){
    setAddModal(false);
  }

  return(
      <>
      <header className="header">
      <div className="header-content">
        <h1>Expense Tracker</h1>
        <p>Track your income and expenses efficiently</p>
      </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={()=>setAddModal(true)}>
            <i className="fa-solid fa-plus"></i>
            Add Transaction
          </button>
          <div className="export-menu-container">
            <ExportCSV/>
          </div>
        </div>
      </header>
      {addModal?<TransactionModal onClose={onClose} operation="add"/>:''}
      </>
  )
}
export default Header