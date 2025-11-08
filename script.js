
    const incomeBtn = document.getElementById('income-btn');
    const expenseBtn = document.getElementById('expense-btn');
    const incomeSection = document.querySelector(".incentry");
    const expenseSection = document.querySelector(".expentry");

    incomeSection.style.display = "none";
    expenseSection.style.display = "block";

    incomeBtn.addEventListener("click", () => {
        incomeSection.style.display = "block";
        expenseSection.style.display = "none";
    });

    expenseBtn.addEventListener("click", () => {
        expenseSection.style.display = "block";
        incomeSection.style.display = "none";
    });

    const expenseAddBtn = document.getElementById('expensebtn');
    const incomeAddBtn = document.getElementById('incomebtn');

    expenseAddBtn.addEventListener("click", (event) => {
        event.preventDefault();
    const desc = document.getElementById("desc").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;
    })

    incomeAddBtn.addEventListener("click", (event) => {
        event.preventDefault();
    const incomedesc = document.getElementById("inc-desc").value;
    const incomeamount = document.getElementById("inc-amount").value;
    const incomecategory = document.getElementById("inc-category").value;
    const incomedate = document.getElementById("inc-date").value;
    })

const expensetransBtn = document.getElementById('exptrans-btn');
const incometransBtn = document.getElementById('inctrans-btn');
const alltransBtn = document.getElementById('alltrans-btn');
const chartBtn = document.getElementById('chart-btn');

const expenseTransSection = document.querySelector(".exptrans");
const incomeTransSection = document.querySelector(".inctrans");
const allTransSection = document.querySelector(".alltrans");
const chartSection = document.querySelector(".chart");

expenseTransSection.style.display = "none";
incomeTransSection.style.display = "none";
allTransSection.style.display = "none";
chartSection.style.display = "none";

expensetransBtn.addEventListener("click", () => {
    expenseTransSection.style.display = "block";
    incomeTransSection.style.display = "none";
    allTransSection.style.display = "none";
    chartSection.style.display = "none";
});
incometransBtn.addEventListener("click", () => {
    incomeTransSection.style.display = "block";
    expenseTransSection.style.display = "none";
    allTransSection.style.display = "none";
    chartSection.style.display = "none";
});
alltransBtn.addEventListener("click", () => {
    allTransSection.style.display = "block";
    expenseTransSection.style.display = "none";
    incomeTransSection.style.display = "none";
    chartSection.style.display = "none";
});
chartBtn.addEventListener("click", () => {
    chartSection.style.display = "block";
    expenseTransSection.style.display = "none";
    incomeTransSection.style.display = "none";
    allTransSection.style.display = "none";
    renderCharts();
});





function loadTransactions() {
    return JSON.parse(localStorage.getItem("transactions")) || [];
}

function saveTransactions(transactions) {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}
function deleteTransaction(index) {
    const transactions = loadTransactions();
    transactions.splice(index, 1);
    saveTransactions(transactions);
    renderTransactions();
}

function renderTransactions() {
    const transactions = loadTransactions();

    const expContainer = document.querySelector(".exptrans");
    const incContainer = document.querySelector(".inctrans");
    const allContainer = document.querySelector(".alltrans");

     allContainer.innerHTML = `
        <div style="display: flex; justify-content: space-around; align-items: center; padding: 0 10px; margin-top: 10px;">
            <h3 style="color: white; margin: 0;">All Transactions</h3>
        </div>
    `;
    
    const headerDiv = allContainer.querySelector("div");
    headerDiv.appendChild(resetBtn);

    expContainer.innerHTML = "<h3>Expense Transactions</h3>";
    expContainer.style.color = "rgb(255, 0, 0)";
    expContainer.style.paddingLeft = "20px";
    expContainer.style.marginTop = "20px";
    incContainer.innerHTML = "<h3>Income Transactions</h3>";
    incContainer.style.paddingLeft = "20px";
    incContainer.style.color = "rgb(0, 255, 0)";
    incContainer.style.marginTop = "20px";

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((t, index) => {
    const item = document.createElement("p");
    item.innerHTML = `${t.type === "income" ? "📈" : "📉"} ${t.desc} - ₹${t.amount} (${t.category}) [${t.date}] 
        <button onclick="deleteTransaction(${index})" style="margin-left: 20px; background: red; color: white; border: none; padding: 2px 10px; border-radius: 5px; cursor: pointer;">X</button>`;
    item.style.backgroundColor = "rgba(255, 255, 255, .3)";
    item.style.color = "#ffffffff";
    item.style.marginRight = "20px";
    item.style.padding = "10px";
        if (t.type === "income") {
            incContainer.appendChild(item);
            totalIncome += Number(t.amount);
        } else {
            expContainer.appendChild(item);
            totalExpense += Number(t.amount);
        }

        allContainer.appendChild(item.cloneNode(true)); 
    });

    const summarySpans = document.querySelectorAll(".summary span");
    summarySpans[0].textContent = `Income: ₹${totalIncome}`;
    summarySpans[1].textContent = `Expense: ₹${totalExpense}`;
    summarySpans[2].textContent = `Net Balance: ₹${totalIncome - totalExpense}`;
}

expenseAddBtn.addEventListener("click", (event) => {
    event.preventDefault();

    const desc = document.getElementById("desc").value.trim();
    const amount = document.getElementById("amount").value.trim();
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    if (!desc || !amount || !category || !date) {
        alert("Please fill all fields for expense!");
        return;
    }

    const transactions = loadTransactions();
    transactions.push({ type: "expense", desc, amount, category, date });
    saveTransactions(transactions);
    renderTransactions();

    document.getElementById("expense-form").reset();
});

incomeAddBtn.addEventListener("click", (event) => {
    event.preventDefault();

    const desc = document.getElementById("inc-desc").value.trim();
    const amount = document.getElementById("inc-amount").value.trim();
    const category = document.getElementById("inc-category").value;
    const date = document.getElementById("inc-date").value;

    if (!desc || !amount || !category || !date) {
        alert("Please fill all fields for income!");
        return;
    }

    const transactions = loadTransactions();
    transactions.push({ type: "income", desc, amount, category, date });
    saveTransactions(transactions);
    renderTransactions();

    document.getElementById("income-form").reset();
});


window.addEventListener("DOMContentLoaded", renderTransactions);


function renderCharts() {
    
    const transactions = loadTransactions();
    const chartSection = document.querySelector(".chart");
    
    chartSection.innerHTML = "<h3>Financial Charts</h3>";
    chartSection.style.color = "white";
    
    const canvas = document.createElement("canvas");
    canvas.id = "financeChart";
    canvas.style.maxWidth = "500px";
    canvas.style.margin = "0 auto";
    chartSection.appendChild(canvas);

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            totalIncome += Number(transaction.amount);
        } else {
            totalExpense += Number(transaction.amount);
        }
    });

    if (totalIncome === 0 && totalExpense === 0) {
        chartSection.innerHTML += "<p>No data available for chart</p>";
        return;
    }

    const ctx = document.getElementById('financeChart').getContext('2d');
    myChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Total Income', 'Total Expense'],
            datasets: [{
                data: [totalIncome, totalExpense],
                backgroundColor: ['#21ad26ff', '#e62f22ff'],
                borderWidth: 2
            }]
        },
         options: {
        plugins: {
            legend: {
                labels: {
                    color: '#ffffff',
                    font: {
                        size: 14,
                        weight: 'bold'
                    }
                }
            },
            tooltip: {
                titleColor: '#ffffff', 
                bodyColor: '#ffffff',  
                backgroundColor: 'rgba(0, 0, 0, 0.8)'
            }
        }
    }
});
}

const resetBtn = document.createElement("button");
resetBtn.textContent = "Reset All";
resetBtn.id = "reset-btn";
resetBtn.style.background = "linear-gradient(135deg, #ff6b6b, #ee5a52)";
resetBtn.style.color = "white";
resetBtn.style.border = "none";
resetBtn.style.borderRadius = "8px";
resetBtn.style.padding = "8px 15px";
resetBtn.style.marginLeft = "20px";
resetBtn.style.cursor = "pointer";
resetBtn.style.fontWeight = "bold";

resetBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to delete ALL transactions? This cannot be undone!")) {
        localStorage.removeItem("transactions");
        renderTransactions();
        if (window.myChart) {
            window.myChart.destroy();
        }
        alert("All transactions have been reset!");
    }
});