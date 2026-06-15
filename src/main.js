import './style.css'

let transactions = [];

const balance = document.getElementById("total-balance");
const income = document.getElementById("total-income");
const expenses = document.getElementById("total-expenses");
const form = document.getElementById("expense-form");
const transactionDesc = document.getElementById("transaction-desc");
const transactionAmt = document.getElementById("transaction-amt");
const transactionCategory = document.getElementById("transaction-category");
const transactionType = document.getElementById("transaction-type")
const expCard = document.getElementById("expense-card");
const tCount = document.getElementById("transaction-count");
const expHistory = document.getElementById("expense-history");

function addTransaction(){
  const T_amount = Number(transactionAmt.value);
  const T_description = transactionDesc.value.trim();
  const T_cat = transactionCategory.value;
  const T_type = transactionType.value;

  if (T_amount <= 0){
    alert("Amount must be greater than 0.")
    return;
  }

  const addTransac = {
    id: crypto.randomUUID(),
    T_amount,
    T_description,
    T_cat,
    T_type
  }

  transactions.unshift(addTransac);

  render();

  transactionAmt.value = "";
  transactionDesc.value = "";
  transactionCategory.value = "food";
  transactionType.value = "income"

}


function render(){
  saveTransaction();

  const hasTransac = transactions.length > 0;

  expHistory.hidden = !hasTransac;
  expCard.hidden = !hasTransac;
  tCount.hidden =!hasTransac;

  showTransactions();
  countTransaction();
  updateSummary();
}


function showTransactions(){
  expCard.innerHTML = "";

  transactions.forEach(transaction => {

    const li = document.createElement("li");
    li.classList.add("transaction-card");
    
    const header = document.createElement("div");
    header.classList.add("transaction-header");

    const title = document.createElement("h3");
    title.classList.add("transaction-title");
    title.textContent = transaction.T_description;

    const amount = document.createElement("span");
    amount.classList.add("transaction-amount");

    amount.textContent =
        transaction.T_type === "income"
            ? `+₹${transaction.T_amount}`
            : `-₹${transaction.T_amount}`;

    amount.classList.add(transaction.T_type);

    header.appendChild(title);
    header.appendChild(amount);

    const details = document.createElement("p");
    details.classList.add("transaction-details");

    details.textContent =
        `${transaction.T_cat} • ${transaction.T_type}`;

    const delBtn = document.createElement("button");

    delBtn.textContent = "Delete";
    delBtn.classList.add("delete-btn");
    delBtn.addEventListener(
        "click",
        () => deleteTrans(transaction.id)
    );


    li.appendChild(header);
    li.appendChild(details);
    li.appendChild(delBtn);

    expCard.appendChild(li);

  });
}

function updateSummary(){
  const totalIncome = transactions.filter(t => t.T_type === 'income').reduce((sum,t) => sum + t.T_amount, 0);
  const totalExpenses = transactions.filter(t => t.T_type === 'expense').reduce((sum, t) => sum + t.T_amount, 0);
  const totalBalance = totalIncome - totalExpenses;

  income.textContent = `₹${totalIncome}`;
  expenses.textContent = `₹${totalExpenses}`;
  balance.textContent = `₹${totalBalance}`; 
}

function deleteTrans(transacId){
  transactions = transactions.filter(
    transaction => transaction.id !== transacId
  );
  render();
}

function countTransaction(){
  let totalTransac = transactions.length;
  tCount.textContent = `Total Transaction: ${totalTransac}`;
}

function saveTransaction(){
  localStorage.setItem(
    "transactions",
    JSON.stringify(transactions)
  );
}


function loadTransactions(){
  const savedTransactions = localStorage.getItem("transactions");

  if(savedTransactions) {
    transactions = JSON.parse(savedTransactions);
  }
}


form.addEventListener(
  "submit",
  function(event){
    event.preventDefault();
    addTransaction();
  }
);


loadTransactions();
render();