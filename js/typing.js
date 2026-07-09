const text =
"Hari ini bukan cuma tentang bertambahnya umurmu.\n\nHari ini adalah pengingat kalau dunia pernah beruntung karena kamu lahir.";

const typing = document.getElementById("typing");

let index = 0;

function typeWriter(){

    if(index < text.length){

        if(text.charAt(index) === "\n"){

            typing.innerHTML += "<br><br>";

        }else{

            typing.innerHTML += text.charAt(index);

        }

        index++;

        setTimeout(typeWriter,40);

    }

}