console.log("Cookies script loaded");

const cookieBox = document.querySelector(".cookieBox");
const buttonAccept = document.getElementById("accept-cookies");
const buttonDecline = document.getElementById("decline-cookies");
const savedChoice = localStorage.getItem("cookies_accepted");

if (savedChoice === "true" || savedChoice === "false") {
    cookieBox.style.display = "none";
}

buttonAccept.addEventListener("click", function() {
    localStorage.setItem("cookies_accepted", "true");
    alert("You have accepted cookies.");
    cookieBox.style.display = "none";
    console.log("Cookies accepted");
});

buttonDecline.addEventListener("click", function() {
    localStorage.setItem("cookies_accepted", "false");
    alert("You have declined cookies.");
    cookieBox.style.display = "none";
    console.log("Cookies declined");
});
