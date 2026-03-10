// Main Dashboard Script

// --- 1. Authentication Check ---
const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
if (!currentUser) {
    window.location.href = 'auth.html';
}

// --- 2. UI Initialization & Clock ---
const userName = document.getElementById('userName');
const welcomeName = document.getElementById('welcomeName');
if (userName) userName.textContent = currentUser.name;
if (welcomeName) welcomeName.textContent = currentUser.name;

const lastLogin = document.getElementById('lastLogin');
if (lastLogin && currentUser.lastLogin) {
    const loginDate = new Date(currentUser.lastLogin);
    lastLogin.textContent = `Last login: ${loginDate.toLocaleString()}`;
}

function updateClock() {
    const now = new Date();
    const clock = document.getElementById('liveClock');
    if (clock) clock.textContent = now.toLocaleTimeString();
}
updateClock();
setInterval(updateClock, 1000);

// --- 3. Theme & Sidebar Logic ---
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const savedTheme = localStorage.getItem('theme') || 'light';

if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    if (themeIcon) themeIcon.className = 'ph ph-sun';
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        if (themeIcon) themeIcon.className = isDark ? 'ph ph-sun' : 'ph ph-moon';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}

const openSidebar = document.getElementById('openSidebar');
const closeSidebar = document.getElementById('closeSidebar');
const sidebar = document.getElementById('sidebar');
if (openSidebar) openSidebar.addEventListener('click', () => sidebar?.classList.add('active'));
if (closeSidebar) closeSidebar.addEventListener('click', () => sidebar?.classList.remove('active'));

// --- 4. Navigation & Logout ---
function switchPage(pageName) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === pageName) item.classList.add('active');
    });
    document.querySelectorAll('.page-section').forEach(page => {
        page.classList.remove('active');
        if (page.id === `${pageName}Page`) page.classList.add('active');
    });
    sidebar?.classList.remove('active');
}
document.querySelectorAll('.nav-item').forEach(item => {
    if (item.dataset.page) {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            switchPage(item.dataset.page);
        });
    }
});
window.switchPage = switchPage;

const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to logout?')) {
            sessionStorage.removeItem('currentUser');
            window.location.href = 'auth.html';
        }
    });
}

// --- 5. Expense Management & Reload Logic ---
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
let expenseChart = null;

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.className = `toast ${type} show`;
        setTimeout(() => toast.classList.remove('show'), 3000);
    }
}
window.showToast = showToast;

const expenseForm = document.getElementById('expenseForm');
if (expenseForm) {
    expenseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const amount = parseFloat(document.getElementById('expenseAmount').value);
        const category = document.getElementById('expenseCategory').value;
        const date = document.getElementById('expenseDate').value;
        
        expenses.push({ id: Date.now().toString(), amount, category, date });
        localStorage.setItem('expenses', JSON.stringify(expenses));
        showToast('Expense added!');
        expenseForm.reset();
        document.getElementById('expenseDate').valueAsDate = new Date();
        
        refreshDashboard();
    });
}

/**
 * Core Logic: Reloads budget from zero for the active trip timeline
 */
function updateBudgetSummary() {
    const now = new Date();
    const trips = JSON.parse(localStorage.getItem('trips')) || [];
    
    // Find the trip active TODAY
    const activeTrip = trips.find(trip => {
        const start = new Date(trip.startDate);
        const end = new Date(trip.endDate);
        return now >= start && now <= end;
    });

    const totalBudgetEl = document.getElementById('totalBudget');
    const budgetSpentEl = document.getElementById('budgetSpent');
    const budgetRemainingEl = document.getElementById('budgetRemaining');
    const budgetProgressEl = document.getElementById('budgetProgress');

    if (!activeTrip) {
        if (totalBudgetEl) totalBudgetEl.textContent = "No Active Trip";
        if (budgetSpentEl) budgetSpentEl.textContent = "$0.00";
        if (budgetRemainingEl) budgetRemainingEl.textContent = "N/A";
        if (budgetProgressEl) budgetProgressEl.style.width = "0%";
        return;
    }

    // RELOAD: Only sum expenses that fall between this specific trip's start/end dates
    const tripExpenses = expenses.filter(exp => {
        const expDate = new Date(exp.date);
        return expDate >= new Date(activeTrip.startDate) && expDate <= new Date(activeTrip.endDate);
    });

    const totalBudget = parseFloat(activeTrip.budget || 0);
    const totalSpent = tripExpenses.reduce((sum, exp) => sum + parseFloat(exp.amount), 0);
    const remaining = totalBudget - totalSpent;

    if (totalBudgetEl) totalBudgetEl.textContent = `$${totalBudget.toFixed(2)}`;
    if (budgetSpentEl) budgetSpentEl.textContent = `$${totalSpent.toFixed(2)}`;
    if (budgetRemainingEl) budgetRemainingEl.textContent = `$${remaining.toFixed(2)}`;
    
    if (budgetProgressEl) {
        const percentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;
        budgetProgressEl.style.width = `${Math.min(percentage, 100)}%`;
        budgetProgressEl.style.backgroundColor = remaining < 0 ? 'var(--danger)' : 'var(--success)';
    }
}

function displayExpenses() {
    const expenseList = document.getElementById('expenseList');
    if (!expenseList) return;
    
    // On the dashboard, we only show expenses relevant to the current timeframe
    const now = new Date();
    const trips = JSON.parse(localStorage.getItem('trips')) || [];
    const activeTrip = trips.find(t => now >= new Date(t.startDate) && now <= new Date(t.endDate));

    let filtered = activeTrip 
        ? expenses.filter(e => new Date(e.date) >= new Date(activeTrip.startDate) && new Date(e.date) <= new Date(activeTrip.endDate))
        : expenses;

    if (filtered.length === 0) {
        expenseList.innerHTML = '<p style="text-align: center; padding: 2rem;">No current trip expenses</p>';
        return;
    }
    
    expenseList.innerHTML = filtered.sort((a,b) => new Date(b.date) - new Date(a.date)).map(exp => `
        <div class="expense-item">
            <div class="expense-info">
                <h4>${exp.category}</h4>
                <small>${new Date(exp.date).toLocaleDateString()}</small>
            </div>
            <div class="expense-amount">
                <strong>$${exp.amount.toFixed(2)}</strong>
                <button class="btn-delete-expense" onclick="deleteExpense('${exp.id}')"><i class="ph ph-trash"></i></button>
            </div>
        </div>
    `).join('');
}

window.deleteExpense = (id) => {
    expenses = expenses.filter(exp => exp.id !== id);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    refreshDashboard();
};

function updateExpenseChart() {
    const canvas = document.getElementById('expenseChart');
    if (!canvas || typeof Chart === 'undefined') return;
    const cats = ['Food', 'Travel', 'Hotel', 'Shopping', 'Other'];
    const data = cats.map(c => expenses.filter(e => e.category === c).reduce((s, e) => s + e.amount, 0));
    if (expenseChart) expenseChart.destroy();
    expenseChart = new Chart(canvas.getContext('2d'), {
        type: 'doughnut',
        data: { labels: cats, datasets: [{ data, backgroundColor: ['#1E88E5', '#00B4D8', '#10B981', '#F59E0B', '#EF4444'] }] }
    });
}

function refreshDashboard() {
    displayExpenses();
    updateBudgetSummary();
    updateExpenseChart();
    const t = JSON.parse(localStorage.getItem('trips')) || [];
    if (document.getElementById('totalTrips')) document.getElementById('totalTrips').textContent = t.length;
}

document.addEventListener('DOMContentLoaded', refreshDashboard);