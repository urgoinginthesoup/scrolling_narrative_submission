// The Song of Eirene — fade elements in and out while scrolling

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        } else {
            entry.target.classList.remove("active");
        }
    });
});

revealElements.forEach(function(element) {
    observer.observe(element);
});
