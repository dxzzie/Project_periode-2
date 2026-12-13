const toggleThemeButton = document.getElementById("dark-mode");
const savedDarkMode = localStorage.getItem("dark-mode") === "true";

if (savedDarkMode) {
    document.body.classList.add("dark-mode");
}

if (toggleThemeButton) {
    toggleThemeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        localStorage.setItem(
            "dark-mode",
            String(document.body.classList.contains("dark-mode"))
        );
    });
}

const greetingTime = document.getElementById("greeting");

if (greetingTime) {
    const hour = new Date().getHours();
    let greeting;

    if (hour >= 6 && hour < 12) {
        greeting = "Good morning";
    } else if (hour >= 12 && hour < 18) {
        greeting = "Good afternoon";
    } else if (hour >= 18 && hour < 24) {
        greeting = "Good evening";
    } else {
        greeting = "Good night";
    }

    greetingTime.textContent = greeting;
}

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.getElementById("main-navigation");

if (menuToggle && navigation) {
    menuToggle.closest("header").classList.add("menu-ready");

    menuToggle.addEventListener("click", function () {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        navigation.classList.toggle("is-open", !isExpanded);
    });
}
