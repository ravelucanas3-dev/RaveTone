
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header");
  const navLinks = document.querySelectorAll("nav a");
  const sections = document.querySelectorAll("section");
  const contactBtn = document.querySelector("#contact .btn");

  // Sticky header on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("sticky");
    } else {
      header.classList.remove("sticky");
    }
  });

 
  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);
      targetSection.scrollIntoView({ behavior: "smooth" });
    });
  });

  
  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 60;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(current)) {
        link.classList.add("active");
      }
    });
  });

  const heroBtn = document.querySelector(".hero .btn");
  heroBtn.addEventListener("click", () => {
    heroBtn.classList.add("bounce");
    setTimeout(() => heroBtn.classList.remove("bounce"), 600);
  });

  // Contact button alert
  contactBtn.addEventListener("click", e => {
    e.preventDefault();
    alert("Thanks for reaching out to RaveTone! We'll get back to you soon 🎸");
  });
});
