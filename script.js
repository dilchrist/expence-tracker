const form = document.getElementById("transactionForm");
const tableBody = document.getElementById("transactionTableBody");

const totalBalance = document.getElementById("totalBalance");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

renderTransactions();
updateSummary();

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;
    const payment = document.getElementById("payment").value;
    const notes = document.getElementById("notes").value;

    const transaction = {
        id: Date.now(),
        title,
        amount,
        type,
        category,
        date,
        payment,
        notes
    };

    transactions.push(transaction);

    saveData();
    renderTransactions();
    updateSummary();

    form.reset();
});

function renderTransactions() {
    tableBody.innerHTML = "";

    transactions.forEach((t) => {
        tableBody.innerHTML += `
            <tr>
                <td>${t.id}</td>
                <td>${t.date}</td>
                <td>${t.title}</td>
                <td>${t.type}</td>
                <td class="${t.type === 'Income' ? 'text-success' : 'text-danger'}">
                    ₹${t.amount}
                </td>
                <td>
                    <button class="btn btn-sm btn-danger"
                        onclick="deleteTransaction(${t.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);

    saveData();
    renderTransactions();
    updateSummary();
}

function updateSummary() {

    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
        if (t.type === "Income") {
            income += t.amount;
        } else {
            expense += t.amount;
        }
    });

    const balance = income - expense;

    totalIncome.textContent = `₹${income}`;
    totalExpense.textContent = `₹${expense}`;
    totalBalance.textContent = `₹${balance}`;
}

function saveData() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}
