const reveals = document.querySelectorAll(".reveal");

function revealOnScroll(){

    const windowHeight = window.innerHeight;

    reveals.forEach((item)=>{

        const top = item.getBoundingClientRect().top;

        if(top < windowHeight - 120){

            item.classList.add("active");

        }

    });

}

window.addEventListener("scroll",revealOnScroll);

revealOnScroll();

const progress = document.getElementById("progress");

window.addEventListener("scroll",()=>{

    const scrollTop = window.scrollY;

    const height = document.documentElement.scrollHeight - window.innerHeight;

    const percent = (scrollTop/height)*100;

    progress.style.width = percent + "%";

});

console.log("scroll.js jalan");

const navbar = document.getElementById("navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 150){

        navbar.classList.add("show");

    }else{

        navbar.classList.remove("show");

    }

});

const timeline = document.querySelector(".timeline");

window.addEventListener("scroll",()=>{

    const rect = timeline.getBoundingClientRect();

    const height = timeline.offsetHeight;

    let progress = ((window.innerHeight - rect.top) / (height + window.innerHeight)) * 100;

    progress = Math.max(0, Math.min(progress,100));

    timeline.style.setProperty("--progress", progress + "%");

});