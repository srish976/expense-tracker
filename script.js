// 1. Grab the elements we need from the page
const form = document.getElementById("expense-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const filterEl = document.getElementById("filter");
const list = document.getElementById("expense-list");
const totalEl = document.getElementById("total");

// 2. Our data: an array of expense objects
let expenses = [];

// Load saved expenses (if any) when the page opens
try {
  expenses = JSON.parse(localStorage.getItem("expenses")) || [];
} catch (e) {
  expenses = [];
}

// Save the current expenses in the browser
function saveExpenses() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

// 3. Add an expense when the form is submitted
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const expense = {
    id: Date.now(),
    title: titleInput.value.trim(),
    amount: Number(amountInput.value),
    category: categoryInput.value,
    date: dateInput.value,
  };

    expenses.push(expense);
  saveExpenses();
  render();
  form.reset();
});

// 4. Redraw the list when the filter dropdown changes
filterEl.addEventListener("change", render);

// 5. Delete one expense by its id
function deleteExpense(id) {
  expenses = expenses.filter(function (expense) {
    return expense.id !== id;
  });
  saveExpenses();
  render();
}

// 6. Draw the list and the total on the page
function render() {
  list.innerHTML = "";
  let total = 0;

  const selected = filterEl.value;
  const visible = expenses.filter(function (expense) {
    return selected === "All" || expense.category === selected;
  });

  if (visible.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No expenses to show.";
    list.appendChild(empty);
  }

  visible.forEach(function (expense) {
    const li = document.createElement("li");
    li.className = "expense-item";

    const info = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = expense.title;
    const meta = document.createElement("div");
    meta.className = "meta";
    meta.textContent = expense.category + " · " + expense.date;
    info.appendChild(title);
    info.appendChild(meta);

    const right = document.createElement("div");
    right.className = "right";

    const amount = document.createElement("span");
    amount.textContent = "₹" + expense.amount;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      deleteExpense(expense.id);
    });

    right.appendChild(amount);
    right.appendChild(deleteBtn);

    li.appendChild(info);
    li.appendChild(right);
    list.appendChild(li);

    total += expense.amount;
  });

  totalEl.textContent = total;
}

render();