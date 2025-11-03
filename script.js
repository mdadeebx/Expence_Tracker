document.addEventListener('DOMContentLoaded', () => {
    const expenseForm = document.getElementById('expense-form');
    const expenseList = document.getElementById('expense-list');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // Array to store our expenses. Each expense will be an object.
    let expenses = [];
    let currentFilter = 'All';

    // Event listener for form submission to add a new expense
    expenseForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevents the form from reloading the page

        const description = document.getElementById('expense-description').value;
        const amount = parseFloat(document.getElementById('expense-amount').value);
        const category = document.getElementById('expense-category').value;

        if (description && amount && category) {
            const newExpense = {
                id: Date.now(), // Unique ID for each expense
                description,
                amount,
                category
            };

            expenses.push(newExpense);
            renderExpenses(); // Update the displayed list
            expenseForm.reset(); // Clear the form fields
        }
    });

    // Event listeners for filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            currentFilter = button.dataset.category;
            renderExpenses();
        });
    });

    // Function to render expenses to the list
    function renderExpenses() {
        expenseList.innerHTML = ''; // Clear the current list

        const filteredExpenses = expenses.filter(expense => {
            if (currentFilter === 'All') {
                return true; // Show all expenses
            }
            return expense.category === currentFilter; // Show only expenses of the selected category
        });

        filteredExpenses.forEach(expense => {
            const li = document.createElement('li');
            li.className = 'expense-item';
            li.innerHTML = `
                ${expense.description} 
                <span>$${expense.amount.toFixed(2)}</span>
                <small>${expense.category}</small>
            `;
            expenseList.appendChild(li);
        });
    }
});