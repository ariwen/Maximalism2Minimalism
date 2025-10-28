const sections = document.querySelectorAll("section");

window.addEventListener("scroll", function() {
    let scrollPos = window.scrollY + window.innerHeight;

    sections.forEach(function(section) {
        if (scrollPos > section.offsetTop + 100) {
            section.classList.add("show");
        } else {
            section.classList.remove("show");
        }
    });
});