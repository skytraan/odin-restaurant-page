import "./styles.css";
import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadContact } from "./contact.js";

const tabs = {
    "home-btn": loadHome,
    "menu-btn": loadMenu,
    "contact-btn": loadContact,
};

const buttons = document.querySelectorAll(".tab-btn");

function clearContent(){
    document.getElementById("content").innerHTML = "";
}

function setActive(btnId){
    buttons.forEach(btn => btn.classList.remove("active"));
    document.getElementById(btnId).classList.add("active");
}

clearContent();
loadHome();
setActive("home-btn");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        clearContent();
        tabs[btn.id]();
        setActive(btn.id);
    });
});

