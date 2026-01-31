
// script.js
const toggleButton = document.getElementById('themeToggle');
const icon = toggleButton.querySelector('i');
const currentTheme = localStorage.getItem('theme') || 
                     (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

document.documentElement.setAttribute('data-theme', currentTheme);

// Set initial icon
if (currentTheme === 'dark') {
  icon.classList.remove('fa-moon');
  icon.classList.add('fa-sun');
}

toggleButton.addEventListener('click', () => {
  let theme = document.documentElement.getAttribute('data-theme');
  
  if (theme === 'light') {
    theme = 'dark';
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  } else {
    theme = 'light';
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  }
  
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
});