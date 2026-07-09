let bar = document.querySelector(".bar");
let loading = document.getElementById("loading");

let progress = 0;

let interval = setInterval(()=>{

    progress++;

    bar.style.width = progress + "%";

    if(progress>=100){

        clearInterval(interval);

        setTimeout(()=>{

            loading.style.opacity="0";

            loading.style.pointerEvents="none";

            document.body.style.overflow="auto";

        },500);

    }

},30);