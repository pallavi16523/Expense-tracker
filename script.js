const expenseForm = document.getElementById('expense-form');
const expenseTbody = document.getElementById('expense-tbody');
const totalAmountSpan = document.getElementById('total-amount');
const filterCategory = document.getElementById('filter-category');

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Format date as dd-mm-yyyy
function formatDate(dateStr) {
  const date = new Date(dateStr);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

// Render expenses
function renderExpenses(filter = 'All') {
  expenseTbody.innerHTML = '';
  let total = 0;

  expenses.forEach((expense, index) => {
    if (filter !== 'All' && expense.category !== filter) return;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${expense.name}</td>
      <td>$${Number(expense.amount).toFixed(2)}</td>
      <td>${expense.category}</td>
      <td>${formatDate(expense.date)}</td>
      <td>
        <button class="action-btn edit-btn" onclick="editExpense(${index})">Edit</button>
        <button class="action-btn delete-btn" onclick="deleteExpense(${index})">Delete</button>
      </td>
    `;
    expenseTbody.appendChild(tr);
    total += Number(expense.amount);
  });

  totalAmountSpan.textContent = total.toFixed(2);
}

// Add expense
expenseForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('expense-name').value.trim();
  const amount = parseFloat(document.getElementById('expense-amount').value);
  const category = document.getElementById('expense-category').value;
  const date = document.getElementById('expense-date').value;

  if (!name || !amount || !category || !date) return;

  expenses.push({ name, amount, category, date });
  localStorage.setItem('expenses', JSON.stringify(expenses));
  expenseForm.reset();
  renderExpenses(filterCategory.value);
});

// Delete expense
function deleteExpense(index) {
  if (confirm('Are you sure you want to delete this expense?')) {
    expenses.splice(index, 1);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    renderExpenses(filterCategory.value);
  }
}

// Edit expense
function editExpense(index) {
  const expense = expenses[index];
  document.getElementById('expense-name').value = expense.name;
  document.getElementById('expense-amount').value = expense.amount;
  document.getElementById('expense-category').value = expense.category;
  document.getElementById('expense-date').value = expense.date;

  deleteExpense(index); // remove old entry to replace with edited one
}

// Filter
filterCategory.addEventListener('change', () => {
  renderExpenses(filterCategory.value);
});

// Initial render
renderExpenses();
