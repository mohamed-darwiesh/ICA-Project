// ---------- DATA ----------
let budget = 5000;
let expenses = [
  { amount: 400,  category: "Food",     date: "2026-11-25" },
  { amount: 2100, category: "Shopping", date: "2026-11-20" },
];

// ---------- ELEMENTS ----------
const $ = (id) => document.getElementById(id);

const budgetModal  = $("budgetModal");
const expenseModal = $("expenseModal");

// ---------- HELPERS ----------
const money = (n) => "EGP " + n.toLocaleString();

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const openModal  = (m) => m.classList.remove("hidden");
const closeModal = (m) => m.classList.add("hidden");
// ---------- OVER-BUDGET WARNING ----------
let confirmOver = false;

function resetSaveButton() {
  confirmOver = false;
  $("saveExpenseBtn").textContent = "Save Expense";
  $("amountError").classList.add("hidden");
}

// ---------- RENDER ----------
function render() {
  const spent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = budget - spent;
  const percent = Math.min(100, Math.round((spent / budget) * 100));

  $("budgetDisplay").textContent = money(budget);
  $("spent").textContent = money(spent);
  $("remaining").textContent = money(remaining);
  $("percent").textContent = percent + "%";
  $("circle").style.background =
    `conic-gradient(var(--navy) ${percent}%, #ddd 0)`;

  $("expenseList").innerHTML = expenses
    .map(e => `
      <li>
        <div>${e.category}<small>${formatDate(e.date)}</small></div>
        <strong>${money(e.amount)}</strong>
      </li>`)
    .join("");
    
  // ---------- 75% NOTIFICATION ----------
  const ratio = spent / budget;
  const alertBox = $("budgetAlert");

  if (ratio >= 1) {
    alertBox.textContent = "🚨 You have reached or exceeded your monthly budget.";
    alertBox.className = "alert danger";
  } else if (ratio >= 0.75) {
    alertBox.textContent = "⚠️ Heads up: you have spent " + percent + "% of your monthly budget.";
    alertBox.className = "alert warning";
  } else {
    alertBox.className = "alert hidden";
  }
}

// ---------- OPEN POPUPS ----------
$("editBudgetBtn").addEventListener("click", () => {
  $("budgetInput").value = budget;
  $("budgetError").classList.add("hidden");
  openModal(budgetModal);
});

$("addExpenseBtn").addEventListener("click", () => {
  $("amountInput").value = "";
  $("dateInput").valueAsDate = new Date();
  resetSaveButton();
  openModal(expenseModal);
});

// ---------- CLOSE POPUPS ----------
document.querySelectorAll("[data-close]").forEach(btn =>
  btn.addEventListener("click", () => {
    closeModal(budgetModal);
    closeModal(expenseModal);
  })
);
[budgetModal, expenseModal].forEach(m =>
  m.addEventListener("click", (e) => { if (e.target === m) closeModal(m); })
);

// ---------- SAVE BUDGET ----------
$("saveBudgetBtn").addEventListener("click", () => {
  const value = Number($("budgetInput").value);
  if (!value || value <= 0) {
    $("budgetError").classList.remove("hidden");
    return;
  }
  budget = value;
  closeModal(budgetModal);
  render();
});

// ---------- SAVE EXPENSE ----------
$("saveExpenseBtn").addEventListener("click", () => {
  const amount = Number($("amountInput").value);
  const spent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = budget - spent;

  // 1. empty, zero or negative
  if (!amount || amount <= 0) {
    $("amountError").textContent = "! Please enter a valid number";
    $("amountError").classList.remove("hidden");
    return;
  }

  // 2. exceeds the remaining budget: warn first, save on the second click
  if (amount > remaining && !confirmOver) {
    $("amountError").textContent = "! Your expense exceeds the remaining budget";
    $("amountError").classList.remove("hidden");
    $("saveExpenseBtn").textContent = "Save anyway";
    confirmOver = true;
    return;
  }

  // 3. save
  expenses.unshift({
    amount,
    category: $("categoryInput").value,
    date: $("dateInput").value,
  });
  closeModal(expenseModal);
  resetSaveButton();
  render();
});

// if the user changes the amount, go back to the normal button
$("amountInput").addEventListener("input", resetSaveButton);

// ---------- START ----------
render();