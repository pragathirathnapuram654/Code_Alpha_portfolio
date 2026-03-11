document.addEventListener("DOMContentLoaded", function () {


// Smooth scroll for navigation links
document.querySelectorAll("nav a").forEach(link => {

link.addEventListener("click", function(e) {

e.preventDefault();

let target = document.querySelector(this.getAttribute("href"));

target.scrollIntoView({
behavior: "smooth"
});

});

});


// Scroll animation effect
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

sections.forEach(section => {

const sectionTop = section.getBoundingClientRect().top;
const triggerPoint = window.innerHeight / 1.3;

if(sectionTop < triggerPoint){
section.style.opacity = "1";
section.style.transform = "translateY(0)";
}

});

});


// Button scroll to projects
const btn = document.getElementById("viewWorkBtn");

btn.addEventListener("click", function () {

document.getElementById("projects").scrollIntoView({
behavior: "smooth"
});

});

});