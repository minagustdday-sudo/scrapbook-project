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
rotateRange.value = selected.dataset.angle || 0;
scaleRange.value = selected.dataset.scale || 1;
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

const addtape = document.getElementById("addtape");
const tapeColors = [
"rgba(173, 216, 230, 0.75)",
"rgba(255, 182, 193, 0.75)",
"rgba(255, 239, 150, 0.75)",
"rgba(195, 235, 195, 0.75)",
"rgba(255, 103, 129, 0.75)"
];

addtape.addEventListener("click", function() {
const tape = document.createElement("div");
tape.className = "item tape";
tape.style.left = (100 + Math.random() * 200) + "px";
tape.style.top= (60 + Math.random() * 150) + "px";
tape.style.transform = "rotate(" + (Math.random() * 30 - 15) + "deg)";
tape.style.background = tapeColors[Math.floor(Math.random() * tapeColors.length)];
tape.style.zIndex = topz++;
board.appendChild(tape);
});

const stickers = document.querySelectorAll(".stickers");
for(let i=0; i<stickers.length; i++){
stickers[i].addEventListener("click", function() {
    const sticker = document.createElement("div");
    sticker.className= "item sticker";
    sticker.textContent = stickers[i].textContent;
    sticker.style.left = (120 + Math.random() * 200) + "px";
    sticker.style.top= (120 + Math.random() * 200) + "px";
    sticker.style.transform = "rotate("+ (Math.random() *20 - 10) + "deg)";
    sticker.style.zIndex = topz++;
    board.appendChild(sticker);
});
}


document.getElementById("plain").addEventListener("click", function(){
    board.className = "paper";
});

document.getElementById("dots").addEventListener("click", function(){
    board.className= "dots";
});

document.getElementById("grid").addEventListener("click", function(){
    board.className = "grid";
});

document.getElementById("kraft").addEventListener("click", function(){
    board.className = "kraft";
});

const rotateRange = document.getElementById("rotation");
const scaleRange = document.getElementById("size");
const deletes = document.getElementById("delete");
function updateTransform(){
    if(!selected) return;
    const angle= rotateRange.value;
    const scale = scaleRange.value;
    selected.dataset.angle = angle;
    selected.dataset.scale = scale;
    selected.style.transform = "rotate(" +angle + "deg) scale("+scale+")";
}
rotateRange.addEventListener("input", updateTransform);
scaleRange.addEventListener("input", updateTransform);
deletes.addEventListener("click",function(){
    if(selected){
        board.removeChild(selected);
        selected = null;
    }
});

const save = document.getElementById("save");
save.addEventListener("click", function(){
if (selected){
    selected.classList.remove("selected");
}
html2canvas(board, {scale:2}).then(function(canvas){
    const link = document.createElement("a");
    link.download= "myscrapbook.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    if(selected){
        selected.classList.add("selected");
      }
    });
});