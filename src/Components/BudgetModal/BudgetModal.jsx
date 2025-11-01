import { useContext, useState } from "react"
import { TransactionContext } from "../../utils/transactionContext";
import '../Modal.css';

function BudgetModal({onClose}){

    const {Budget, AddBudget} = useContext(TransactionContext);
    const[newBudget, setNewBudget] = useState(0);

    function handleBudgetChange(e){
        setNewBudget(e.target.value);
    }

    function updateBudget(e){
        e.preventDefault();
        AddBudget(newBudget);
        onClose();
    }

    return(
        <>
        <div className="modal-overlay">
            <div className="modal-content small">
                <div className="modal-header">
                <h2>Set Monthly Budget</h2>
                <button onClick={onClose} className="modal-close-btn"><i className="fa-solid fa-xmark"></i></button>
                </div>
                <form className="modal-form" onSubmit={updateBudget}>
                <div className="form-group">
                    <label>Current Budget: {Budget===0?'No Budget Yet': Budget}</label>
                    <input type="number" value={newBudget}  placeholder="Enter new budget amount" required className="form-input" onChange={handleBudgetChange}/>
                </div>
                <div className="form-actions">
                    <button type="submit" className="btn btn-budget-set">
                    <i className="fa-solid fa-floppy-disk"></i> Set Budget
                    </button>
                    <button type="button" onClick={onClose} className="btn btn-cancel">Cancel</button>
                </div>
                </form>
            </div>
        </div>
        </>
    )
}

export default BudgetModal;