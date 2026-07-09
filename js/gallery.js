const polaroids = document.querySelectorAll(".polaroid");

polaroids.forEach(polaroid => {

    polaroid.addEventListener("click", () => {

        polaroid.classList.toggle("zoom");

    });

});