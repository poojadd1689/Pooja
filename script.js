// Toggle mobile menu

const menuToggle = document.querySelector(".menu-toggle");

const nav = document.querySelector("nav ul");

menuToggle.addEventListener("click", () => {

  nav.style.display = (nav.style.display === "flex") ? "none" : "flex";

});

// Smooth scroll

document.querySelectorAll("a[href^='#']").forEach(anchor => {

  anchor.addEventListener("click", function(e) {

    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({

      behavior: "smooth"

    });

    if(window.innerWidth < 769){ nav.style.display="none"; }

  });

});