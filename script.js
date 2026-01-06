document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.02;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.02;
    
    document.querySelector('.blob-purple').style.transform = `translate(${moveX}px, ${moveY}px)`;
    document.querySelector('.blob-blue').style.transform = `translate(${-moveX}px, ${-moveY}px)`;
});
setTimeout(() => {
    document.getElementById('authModal').classList.add('active');
}, 4000);
document.getElementById('closeModal').addEventListener('click', () => {
    document.getElementById('authModal').classList.remove('active');
});
let isLogin = false;
function updateModalUI() {
    const authTitle = document.getElementById('authTitle');
    const nameField = document.getElementById('nameField');
    const instructionText = document.getElementById('instructionText');
    const switchBtn = document.getElementById('switchAuth');

    if (isLogin) {
        authTitle.innerText = "Welcome Back";
        nameField.style.display = "none"; 
        instructionText.innerText = "New here?";
        switchBtn.innerText = "Join Shell";
    } else {
        authTitle.innerText = "Join the Hub";
        nameField.style.display = "block";
        instructionText.innerText = "Already have an account?";
        switchBtn.innerText = "Log In";
    }
}

document.getElementById('switchAuth').addEventListener('click', () => {
    isLogin = !isLogin;
    updateModalUI();
});
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const faqItem = button.parentElement;
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item !== faqItem) item.classList.remove('active');
        });
        faqItem.classList.toggle('active');
    });
});
