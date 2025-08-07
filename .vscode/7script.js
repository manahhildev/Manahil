const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const listEl = document.getElementById("transaction-list");
const form = document.getElementById("transaction-form");
const textEl = document.getElementById("text");
const amountEl = document.getElementById("amount");

let transactions = [];

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const text = textEl.value.trim();
  const amount = +amountEl.value;

  if (text === "" || isNaN(amount)) return;

  const transaction = {
    id: Date.now(),
    text,
    amount
  };

  transactions.push(transaction);
  updateUI();
  textEl.value = "";
  amountEl.value = "";
});

function updateUI() {
  listEl.innerHTML = "";
  let income = 0;
  let expense = 0;

  transactions.forEach(tran => {
    const sign = tran.amount < 0 ? "-" : "+";
    const li = document.createElement("li");
    li.classList.add(tran.amount < 0 ? "expense" : "income");
    li.innerHTML = `
      ${tran.text} <span>${sign}$${Math.abs(tran.amount)}</span>
    `;
    listEl.appendChild(li);

    if (tran.amount > 0) income += tran.amount;
    else expense += Math.abs(tran.amount);
  });

  const total = income - expense;
  balanceEl.textContent = `$${total}`;
  incomeEl.textContent = `$${income}`;
  expenseEl.textContent = `$${expense}`;

  updateChart(income, expense);
}

let chart;
function updateChart(income, expense) {
  const ctx = document.getElementById("chart").getContext("2d");
  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Income", "Expense"],
      datasets: [{
        label: "Money",
        data: [income, expense],
        backgroundColor: ["#4caf50", "#f44336"],
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });
}

// Load initial dummy data (optional)
transactions = [
  { id: 1, text: "Salary", amount: 1500 },
  { id: 2, text: "Groceries", amount: -200 },
  { id: 3, text: "Rent", amount: -500 },
];
updateUI();
