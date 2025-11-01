import { useContext, useState } from "react"
import { TransactionContext } from "../../utils/transactionContext";
import TransactionModal from '../TransactionModal/TransactionModal';
import './TransactionList.css';

function TransactionList(){
  const [editModal, setEditModal] = useState({flag: false, editable:''});
  
  const {transaction, DeleteTransaction} = useContext(TransactionContext)
  const [filterBy, setFilterBy] = useState("all");
  
  function filterTransaction(e){
      setFilterBy(e.target.value);
  }

  function onClose(){
    setEditModal({flag: false, editable:''});
  }
  return(
      <>
      <div className="card">
          <div className="card-section-header">
            <h2><i className="fa-solid fa-filter"></i>{(filterBy ==='all')?` All Transactions`:(filterBy==='income')?`Incomes`:`Expenses` }</h2>
            <select className="filter-select" onChange={filterTransaction}>
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          {transaction.length===0?<div className="empty">Nothing To See Here</div>:<div className="transaction-list-container">
            {(transaction.filter(item =>{return filterBy==='all'? item :item.type === filterBy})).map((trans, index) => (
              <div key={index} className="transaction-list-item">
              <div className="transaction-list-left">
                <div className={`transaction-list-icon-wrapper ${trans.type}`}>
                  {trans.type === 'income' ? 
                    <i className="fa-solid fa-plus"></i> : 
                    <i className="fa-solid fa-minus"></i>
                  }
                </div>
                <div className="transaction-details">
                  <p>{trans.description}</p>
                  <p>{trans.category} • {trans.date}</p>
                </div>
              </div>
              <div className="transaction-actions">
                <div className={`transaction-amount ${trans.type}`}>{(trans.type==='income'?'+':'-')+trans.amount}</div>
                <div className="action-buttons">
                  <button className="action-btn edit" onClick={() => setEditModal({flag:true, editable: trans})}><i className="fa-solid fa-pen"></i></button>
                  <button className="action-btn delete" onClick={() => DeleteTransaction(trans.id)}><i className="fa-solid fa-trash"></i></button>
                </div>
              </div>
            </div>
            ))}
          </div>}
        </div>
        {editModal.flag?<TransactionModal onClose={onClose} operation="edit" editable={editModal.editable}/>:''}
      </>
  )
}
export default TransactionList;