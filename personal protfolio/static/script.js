
// Welcome message when the website loads
window.addEventListener("load", function () {
    console.log("Welcome to my Personal Portfolio Website!");
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(function (link) {
    link.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");

        if (targetId && targetId.startsWith("#")) {
            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }
    });
});

// Contact button message
const contactButton = document.querySelector(".btn");

if (contactButton) {
    contactButton.addEventListener("click", function () {
        console.log("Navigating to Contact section");
    });
}
