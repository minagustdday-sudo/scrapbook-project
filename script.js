const board = document.getElementById("board");
const picinput = document.getElementById("picinput");
let topz = 1;

picinput.addEventListener("change", function(event){
const files = event.target.files;
for(let i = 0; i<files.length; i++){
    const file = files[i];
    const reader = new FileReader();
    reader.onload = function(e){
        addPhoto(e.target.result);
    };
    reader.readAsDataURL(file);
}
picinput.value="";
});

function addPhoto(src){
    const card = document.createElement("div");
    card.className = "item polaroid";
    card.style.left = (80 + Math.random() * 120) + "px";
    card.style.top = (60 + Math.random() * 120) + "px";
    card.style.transform = "rotate(" + (Math.random() * 12 - 6) + "deg)";
    card.style.zIndex = topz++;
    const img = document.createElement("img");
    img.src = src;
    card.appendChild(img);
    board.appendChild(card);
}