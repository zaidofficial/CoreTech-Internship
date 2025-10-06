// ===== Dark/Light Mode Toggle =====
const modeBtn = document.getElementById('modeToggle');
const body = document.body;

modeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // Change button text and emoji dynamically
    if (body.classList.contains('dark-mode')) {
        modeBtn.textContent = '☀️ Light Mode';
    } else {
        modeBtn.textContent = '🌙 Dark Mode';
    }
});

// ===== Simple Alert Functionality on "View Profile" Buttons =====
const profileButtons = document.querySelectorAll('.profile-btn');

profileButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Profile page coming soon!');
    });
});
