
// Welcome message
window.addEventListener("load", function () {
    console.log("Welcome to Arun Kumar's Personal Website!");
});

// Navigation active link
const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(function(link) {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }
});

// Resume print functionality
function printResume() {
    window.print();
}
