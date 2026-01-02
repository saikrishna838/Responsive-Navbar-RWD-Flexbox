document.addEventListener("DOMContentLoaded", function() {
    let navLinks = document.getElementById("navLinks");
    let menuIcon = document.getElementById("menuIcon");
    let closeIcon = document.getElementById("closeIcon");

    // ✅ Use addEventListener for Click Event (Test Case Requirement)
    menuIcon.addEventListener("click", function() {
        navLinks.classList.toggle("active");
        menuIcon.style.display = "none";
        closeIcon.style.display = "block";
    });

    closeIcon.addEventListener("click", function() {
        navLinks.classList.toggle("active");
        menuIcon.style.display = "block";
        closeIcon.style.display = "none";
    });
});