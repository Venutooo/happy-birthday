const letterText = `Hai.

Selamat ulang tahun.

Website ini mungkin cuma beberapa halaman.

Tapi setiap halaman dibuat sambil mengingat banyak hal tentang kamu.

Dan ternyata...

Semua itu masih belum cukup.

Karena ada banyak hal yang rasanya lebih pantas ditulis di sebuah buku.`;

const target = document.getElementById("letterTyping");

let i = 0;

function startLetter(){

    function type(){

        if(i < letterText.length){

            if(letterText[i] == "\n"){

                target.innerHTML += "<br>";

            }else{

                target.innerHTML += letterText[i];

            }

            i++;

            setTimeout(type,25);

        }

    }

    type();

}