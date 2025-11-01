import { useContext, useEffect, useState } from "react";
import { TransactionContext } from "../../utils/transactionContext";
import '../Modal.css';

function TransactionModal({operation, editable, onClose}){
    const add = operation==='add';

    const {AddTransaction, EditTransaction} = useContext(TransactionContext);

    const [formData, setFormData] = useState({
      id: '', type: 'expense', amount: '', category: '', description: '', date: ''
    });

    const [errMsg, setErrMsg] = useState(false);

    function handleChange(e){
      const {value, name} = e.target;
      setFormData(formData => ({...formData,[name]: value}));
    };

    useEffect(() => {
      if (!add && editable) {
        setFormData(editable);
      }
    }, [add, editable]);  
    
    function handleSubmit(e){
      e.preventDefault();
      const { amount, category, description, date } = formData;

      if (!amount || !category || !description || !date) {
        setErrMsg(true);
        return ;
      }

      console.log(formData);
      add?AddTransaction({...formData, id:new Date().getTime()}):EditTransaction(formData);
      onClose();
    }
    return(
      <>
      <div className="modal-overlay">
        <div className="modal-content">
          <div className="modal-header">
            <h2>{add? 'Add New Transaction': 'Edit Transaction'}</h2>
            <button className="modal-close-btn" onClick={onClose}>
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
          <form className="modal-form">
            <div className="form-group">
              <label htmlFor="type">Type</label>
              <select className="form-select" onChange={handleChange} name="type" value={formData.type}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="amount">Amount (₹)</label>
              <input type="number" placeholder="Enter amount" className="form-input" onChange={handleChange} name="amount" value={formData.amount}/>
            </div>
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <input type="text" placeholder="e.g., Food, Salary" className="form-input" onChange={handleChange} name="category" value={formData.category}/>
            </div>
            <div className="form-group">
              <label htmlFor="description">Description</label>
              <input type="text" placeholder="e.g., Grocery shopping" className="form-input" onChange={handleChange} name="description" value={formData.description} />
            </div>
            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input type="date" className="form-input" onChange={handleChange} name="date" value={formData.date}/>
            </div>
            {errMsg?<div className="err-msg">Please Fill All The Fields</div>:''}
            <div className="form-actions">
              <button type="submit" className="btn btn-submit" onClick={handleSubmit}>
              <i className={`fa-solid fa-${add?'floppy-disk':'pen-to-square'}`}></i>{add?"Add Transaction": "Edit Transaction"}
              </button>
              <button type="button" className="btn btn-cancel" onClick={onClose}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
      </>
    )
}

export default TransactionModal;