import React, { useContext } from "react";
import { CSVLink } from "react-csv";
import { TransactionContext } from "../../utils/transactionContext";

const ExportCSV = () => {
    const {transaction} = useContext(TransactionContext);
    // id: '', type: '', amount: '', category: '', description: '', date: ''
    const headers = [
        { label: "ID", key: "id" },
        { label: "Type", key: "type" },
        { label: "Amount", key: "amount" },
        { label: "Category", key: "category" },
        { label: "Description", key: "description" },
        { label: "Date", key: "date" },
    ];

    return (
        <CSVLink className="csv-link"
            data={transaction}
            headers={headers}
            filename={"Expense.csv"}
            ><button className="btn btn-secondary">
            <i className="fa-solid fa-download"></i>            
            Export CSV
        </button>
        </CSVLink>
    );
};

export default ExportCSV;
