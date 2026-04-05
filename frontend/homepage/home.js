

setTimeout(() => {
    const logo = document.getElementById("logo");
    const navbar = document.getElementById("navbar");

    // Stop animation
    logo.style.animation = "none";
    logo.style.transform = "none";

    // Resize for navbar
    logo.style.width = "60px";

    // Move logo into navbar
    navbar.appendChild(logo);

    // Show dashboard
    document.getElementById("dashboard").classList.remove("hidden");

    // Remove landing AFTER moving logo
    document.getElementById("landing").style.display = "none";

}, 3000);