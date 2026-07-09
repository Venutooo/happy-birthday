document.addEventListener("DOMContentLoaded", () => {

    const button = document.getElementById("openLetter");
    const envelope = document.getElementById("envelope");

    if (!button || !envelope) return;

    let opened = false;

    button.addEventListener("click", () => {

        if (opened) return;
        opened = true;

        envelope.classList.add("open");

        button.style.opacity = "0";

        setTimeout(() => {
            button.style.display = "none";
        },300);

        setTimeout(() => {

            if(typeof startLetter === "function"){
                startLetter();
            }

        },1000);

    });

});