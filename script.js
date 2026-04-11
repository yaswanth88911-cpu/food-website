// Smooth Fade-out Loader
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    loader.style.opacity = "0";
    setTimeout(() => {
        loader.style.display = "none";
    }, 600);
});

// Auto Hero Slider Logic
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function nextSlide() {
    if(slides.length === 0) return;
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
}

setInterval(nextSlide, 5000); 

// Global Scroll Function
function scrollToSection(id) {
    const target = document.querySelector(id);
    if(target) {
        target.scrollIntoView({ behavior: "smooth" });
    }
}

// Navbar Scroll Effect
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 80) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// Navbar Link Internal Scrolling
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId.startsWith("#")) {
            e.preventDefault();
            scrollToSection(targetId);
        }
    });
});

// Reservation Form Submission
const bookingForm = document.getElementById('bookingForm');
if(bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert("Thank you! Your reservation request at Urban Bites has been received. We will get back to you shortly.");
        this.reset();
    });
}