let menu = document.querySelector(".icon-menu");
let menuClose = document.querySelector(".icon-close");

menu.addEventListener("click",()=>{
    menu.classList.toggle("disable");
    menuClose.classList.toggle("enable");
});

menuClose.addEventListener("click",()=>{
    menu.classList.toggle("disable");
    menuClose.classList.toggle("enable");
});




