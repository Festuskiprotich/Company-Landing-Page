// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference or default to current theme
const currentTheme = localStorage.getItem('theme') || (body.classList.contains('dark-theme') ? 'dark' : 'light');

// Apply saved theme
if (currentTheme === 'dark') {
  body.classList.remove('light-theme');
  body.classList.add('dark-theme');
  if (themeToggle) themeToggle.textContent = '☀️';
} else {
  body.classList.remove('dark-theme');
  body.classList.add('light-theme');
  if (themeToggle) themeToggle.textContent = '🌙';
}

// Toggle theme on button click
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-theme')) {
      body.classList.remove('dark-theme');
      body.classList.add('light-theme');
      themeToggle.textContent = '🌙';
      localStorage.setItem('theme', 'light');
    } else {
      body.classList.remove('light-theme');
      body.classList.add('dark-theme');
      themeToggle.textContent = '☀️';
      localStorage.setItem('theme', 'dark');
    }
  });
}