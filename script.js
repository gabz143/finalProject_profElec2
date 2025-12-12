const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("start-btn");

startBtn.addEventListener("click", () => {
    startScreen.classList.add("fade-out");
});
const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {
    card.addEventListener("click", () => {
        projectCards.forEach(c => c.classList.remove("active"));
        card.classList.add("active");
    });
});
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        window.scrollTo({
            top: target.offsetTop - 60,
            behavior: "smooth"
        });
        navLinks.style.display = "none"; 
    });
});
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    document.getElementById("form-status").innerHTML =
        "Your message has been sent successfully!";
    this.reset();
});