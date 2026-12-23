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

const undo = document.getElementById("undo");
const clear = document.getElementById("clear");
let selected = null;
let dragged = null;
let offsetX = 0;
let offsetY = 0;
board.addEventListener("pointerdown", function(e){
const item = e.target.closest(".item");
if(!item){
    if(selected){
        selected.classList.remove("selected");
        selected = null;
    }
    return;
}
if(selected && selected !== item){
    selected.classList.remove("selected");
}
selected = item;
selected.classList.add("selected");
selected.style.zIndex = topz++;
dragged = item;
const rect = item.getBoundingClientRect();
offsetX = e.clientX - rect.left;
offsetY = e.clientY - rect.top;
});

document.addEventListener("pointermove", function(e){
if(!dragged){
    return;
}
const boardRect = board.getBoundingClientRect();
dragged.style.left = (e.clientX - boardRect.left - offsetX) + "px";
dragged.style.top = (e.clientY - boardRect.top - offsetY) + "px";
});

document.addEventListener("pointerup", function(){
dragged = null;
});

undo.addEventListener("click", function(){
if(board.lastElementChild){
    board.removeChild(board.lastElementChild);
}
});

clear.addEventListener("click", function() {
board.innerHTML = "";
selected = null;
});

const addnote = document.getElementById("addnote");
addnote.addEventListener("click",function() {
const note = document.createElement("div");
note.className= "item note";
note.style.left = (100 + Math.random() * 140) + "px";
note.style.top= (100 + Math.random() * 120) + "px";
note.style.transform = "rotate(" + (Math.random() * 10 - 5) + "deg)";
note.style.zIndex = topz++;

const text = document.createElement("div");
text.className= "notetext";
text.contentEditable = "true";
text.textContent = "Write smth..."
note.appendChild(text);
board.appendChild(note);
});