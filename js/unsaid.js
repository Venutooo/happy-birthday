const lines = document.querySelectorAll(".fadeLine");
const btn = document.getElementById("continueLetter");

let started = false;

function startUnsaid() {
    if (started) return;

    started = true;

    lines.forEach((line, index) => {
        setTimeout(() => {
            line.classList.add("show");

            if (index === lines.length - 1) {
                setTimeout(() => {
                    btn.classList.add("show");
                }, 800);
            }
        }, index * 1700);
    });
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startUnsaid();
        }
    });
}, {
    threshold: 0.1
});

observer.observe(document.querySelector("#unsaid"));

btn.onclick = () => {
    document.querySelector("#letterSection").scrollIntoView({
        behavior: "smooth"
    });
};