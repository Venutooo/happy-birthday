document.addEventListener("DOMContentLoaded", () => {

    const startBtn = document.getElementById("startBtn");
    const transition = document.getElementById("transition");
    const chapter1 = document.getElementById("chapter1");

    const bookOverlay = document.getElementById("bookOverlay");
    const book = document.querySelector(".book");

    const envelope = document.getElementById("envelope");
    const openBtn = document.getElementById("openLetter");

    console.log("main.js loaded");

    // =========================
    // BEGIN JOURNEY
    // =========================

    if (startBtn) {

        startBtn.addEventListener("click", () => {

            console.log("Begin Journey clicked");

            if (transition)
                transition.style.opacity = "1";

            setTimeout(() => {

                if (bookOverlay)
                    bookOverlay.classList.add("show");

            }, 600);

            setTimeout(() => {

                if (transition)
                    transition.style.opacity = "0";

            }, 900);

            setTimeout(() => {

                if (book)
                    book.classList.add("open");

            }, 1200);

            setTimeout(() => {

                if (chapter1) {
                    chapter1.scrollIntoView({
                        behavior: "smooth"
                    });
                }

                if (typeof typeWriter === "function") {
                    typeWriter();
                }

            }, 2400);

            setTimeout(() => {

                if (bookOverlay)
                    bookOverlay.classList.remove("show");

            }, 2700);

        });

    } else {

        console.error("startBtn tidak ditemukan.");

    }

    // =========================
    // RESTART JOURNEY
    // =========================

    const restart = document.getElementById("restart");

    if (restart) {

        restart.addEventListener("click", () => {

            transition.style.opacity = "1";

            setTimeout(() => {

                window.scrollTo({
                    top: 0,
                    behavior: "instant"
                });

            }, 800);

            setTimeout(() => {

                transition.style.opacity = "0";

            }, 1500);

        });

    }

});