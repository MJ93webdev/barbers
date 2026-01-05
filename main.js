const navPrimary = document.querySelector(".nav-primary");
const navOpen = document.querySelector(".nav-open");
const navClose = document.querySelector(".nav-close");
const listItems = Array.from(document.querySelectorAll(".list-item"));

navOpen.addEventListener("click",()=>{
    navPrimary.classList.add("active")
})
navClose.addEventListener("click",()=>{
    navPrimary.classList.add("closing")
    navPrimary.addEventListener("animationend",()=>{
        navPrimary.classList.remove("closing")
        navPrimary.classList.remove("active")
    },{once:true})
    
})

listItems.forEach((item)=>{
    let delay = 100;
    item.style.animationDelay = `${delay + delay*listItems.indexOf(item)}ms`;
})
