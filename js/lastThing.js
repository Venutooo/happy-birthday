const galleryBtn = document.getElementById("galleryBtn");

galleryBtn.addEventListener("click",()=>{

    document.getElementById("gallery").scrollIntoView({

        behavior:"smooth"

    });

});