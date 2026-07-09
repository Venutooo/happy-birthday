const galleryPhotos = document.querySelectorAll(".photo img");

const viewer = document.getElementById("imageViewer");
const viewerImg = document.getElementById("viewerImg");
const closeViewer = document.getElementById("closeViewer");

galleryPhotos.forEach(photo => {

    photo.addEventListener("click", () => {

        viewer.classList.add("show");
        viewerImg.src = photo.src;

    });

});

closeViewer.onclick = () => {

    viewer.classList.remove("show");

};

viewer.onclick = (e) => {

    if (e.target === viewer) {

        viewer.classList.remove("show");

    }

};