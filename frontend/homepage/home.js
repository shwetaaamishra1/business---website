

setTimeout(() => {
    const logo = document.getElementById("logo");
    const navbar = document.getElementById("navbar");

    // Stop animation
    logo.style.animation = "none";

    // Move logo into navbar
    navbar.appendChild(logo);

    // Set final size + position
    logo.style.width = "60px";
    logo.style.marginLeft = "10px";

    // Show dashboard
    document.getElementById("dashboard").classList.remove("hidden");

    // Remove landing
    document.getElementById("landing").style.display = "none";

}, 3000);