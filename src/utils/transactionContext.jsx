import { createContext, useEffect, useState } from "react";

export const TransactionContext = createContext({
    transaction: [],
    AddTransaction: ()=>{},
    DeleteTransaction: () => {},
    EditTransaction: () => {},
    TotalIncome: 0,
    TotalExpense: 0,
    Budget: 0,
    AddBudget: () =>{}
})

const TransactionContextProvider =(props)=>{
    const [transaction,setTransaction] = useState([]);
    const [totalIncome, setTotalIncome] = useState(0);
    const [totalExpense, setTotalExpense] = useState(0);
    const [budget, setBudget] = useState(0);

    useEffect(()=>{
        setTotalIncome((transaction.filter(item => item.type==='income')).reduce((sum, item)=>{ return sum+=Number(item.amount)}, 0));
        setTotalExpense((transaction.filter(item => item.type==='expense')).reduce((sum, item)=>{ return sum+=Number(item.amount)}, 0));
    },[transaction]);

    function AddTransaction(newTransaction){
    // console.log(newTransaction);
    setTransaction((prevTransactions) => [...prevTransactions, newTransaction]);
    }

    function AddBudget(Budget){
        setBudget(Budget);
    }
    
    function DeleteTransaction(id) {
    setTransaction(transaction.filter(item=>item.id !== id));
    }

    function EditTransaction(editedTransaction) {
    let updatedTransactions = transaction.map(item =>
        item.id === editedTransaction.id ? editedTransaction : item
    );
    
    setTransaction(updatedTransactions);
    }
    return <TransactionContext.Provider value={{
        transaction: transaction,
        AddTransaction: AddTransaction,
        DeleteTransaction: DeleteTransaction,
        EditTransaction: EditTransaction,
        TotalExpense: totalExpense,
        TotalIncome: totalIncome,
        Budget: budget,
        AddBudget: AddBudget
    }}>{props.children}</TransactionContext.Provider>
}

export default TransactionContextProvider;