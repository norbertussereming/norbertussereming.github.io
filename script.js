// Smooth scrolling untuk link navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Alert selamat datang (bisa dihapus nanti)
window.onload = function() {
    console.log("Portfolio saya sudah dimuat!");
};