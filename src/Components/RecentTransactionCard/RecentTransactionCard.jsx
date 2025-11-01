import { useContext } from "react"
import { TransactionContext } from "../../utils/transactionContext"
import './RecentTransactionCard.css'

function RecentTransactionCard(){
  const {transaction} = useContext(TransactionContext);
    return(
        <>
        <div className="card">
            <div className="card-section-header">
              <h2><i className="fa-regular fa-calendar"></i> Recent Transactions</h2>
            </div>
            {transaction.length===0?<div className="empty">Nothing To See Here</div>:<div className="recent-transactions-list">
              {transaction.slice(-3).map((t, index)=> (
                <div key={index} className={`recent-transaction-item ${t.type}`}>
                <div className="transaction-left">
                  <div className={`transaction-icon-wrapper ${t.type}`}>
                    {t.type === 'income' ? 
                      <i className="fa-solid fa-plus"></i> : 
                      <i className="fa-solid fa-minus"></i>
                    }
                  </div>
                  <div className="transaction-details">
                    <p>{t.description}</p>
                    <p>{t.category} • {t.date}</p>
                  </div>
                </div>
                <div className={`transaction-amount {t.type}`}>{(t.type==='income'?'+':'-')+t.amount}</div>
              </div>
              ))}
            </div>}
        </div>
        </>
    )
}
export default RecentTransactionCard