console.log("Cookies script loaded");

let buttonAccept = document.getElementById("accept-cookies");
let buttonDecline = document.getElementById("decline-cookies");

buttonAccept.addEventListener("click", function() {
    document.cookie = "cookies_accepted=true; expires=Fri, 31 Dec 9999 23:59:59 GMT; path=/";
    alert("You have accepted cookies.");
    document.querySelector(".cookieBox").style.display = "none";
    console.log("Cookies accepted");
});

buttonDecline.addEventListener("click", function() {
    document.cookie = "cookies_accepted=false; expires=Fri, 31 Dec 9999 23:59:59 GMT; path=/";
    alert("You have declined cookies.");
    document.querySelector(".cookieBox").style.display = "none";
    console.log("Cookies declined");
});
