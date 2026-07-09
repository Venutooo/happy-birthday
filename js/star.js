const stars = document.getElementById("stars");

for(let i=0;i<120;i++){

    const star = document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*100+"%";

    const size=Math.random()*3+1;

    star.style.width=size+"px";
    star.style.height=size+"px";

    star.style.animationDuration=
    (Math.random()*4+2)+"s";

    stars.appendChild(star);

}