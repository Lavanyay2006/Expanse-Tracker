const apiURL = "https://jsonplaceholder.typicode.com/posts";
let expenses = [];
let total = 0;

// Fetch Data from API
function fetchExpenses() {
    fetch(apiURL)
    .then(res => res.json())
    .then(data => {
        console.log("Data from API:", data.slice(0,5));
    });
}

fetchExpenses();

// Add Expense
function addExpense() {
    const desc = document.getElementById("desc").value;
    const amount = document.getElementById("amount").value;

    if(desc === "" || amount === "") {
        alert("Please enter details");
        return;
    }

    const expense = {
        title: desc,
        body: amount
    };

    fetch(apiURL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(expense)
    })
    .then(res => res.json())
    .then(data => {
        expenses.push({id: data.id, desc, amount: Number(amount)});
        displayExpenses();
    });

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
}

// Display Expenses
function displayExpenses() {
    const list = document.getElementById("expenseList");
    list.innerHTML = "";
    total = 0;

    expenses.forEach(exp => {
        total += exp.amount;

        const li = document.createElement("li");
        li.innerHTML = `
            ${exp.desc} - ₹${exp.amount}
            <button class="delete" onclick="deleteExpense(${exp.id})">X</button>
        `;
        list.appendChild(li);
    });

    document.getElementById("total").innerText = total;
}

// Delete Expense
function deleteExpense(id) {
    expenses = expenses.filter(exp => exp.id !== id);
    displayExpenses();
}
