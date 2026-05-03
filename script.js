// JavaScript for AppStoreX

// Dark/Light Mode Toggle
const toggleDarkMode = () => {
    document.body.classList.toggle('dark-mode');
};

// Add a button for toggling dark mode
const header = document.querySelector('header');
const darkModeButton = document.createElement('button');
darkModeButton.textContent = 'Toggle Dark Mode';
darkModeButton.style.marginLeft = '1rem';
darkModeButton.style.padding = '0.5rem 1rem';
darkModeButton.style.border = 'none';
darkModeButton.style.borderRadius = '5px';
darkModeButton.style.cursor = 'pointer';
darkModeButton.style.backgroundColor = '#fff';
darkModeButton.style.color = '#000';
darkModeButton.addEventListener('click', toggleDarkMode);
header.appendChild(darkModeButton);

console.log('AppStoreX loaded');