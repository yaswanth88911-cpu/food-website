// Loader
window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});

// Smooth scroll button
document.querySelector(".overlay button").onclick = function () {
  document.querySelector("#menu").scrollIntoView({
    behavior: "smooth"
  });
};

// Navbar scroll
document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Navbar background change
window.addEventListener("scroll", () => {
  document.querySelector(".navbar").classList.toggle(
    "scrolled",
    window.scrollY > 50
  );
});