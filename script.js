const API_KEY = "K88087715788957";
let pages = JSON.parse(localStorage.getItem("pages") || "{}");

const file = document.getElementById("file");
const page = document.getElementById("page");
const status = document.getElementById("status");
const out = document.getElementById("out");

let currentFile = null;

file.onchange = e => {
currentFile = e.target.files[0];
};

document.getElementById("scan").onclick = async () => {

if(!currentFile){
alert("Выбери фото");
return;
}

status.innerText = "Сканирую...";

let form = new FormData();
form.append("apikey", API_KEY);
form.append("language", "lav+eng");
form.append("file", currentFile);

try{

let res = await fetch("https://api.ocr.space/parse/image",{
method:"POST",
body:form
});

let data = await res.json();

if(data.IsErroredOnProcessing){
throw new Error("OCR error");
}

let text = data.ParsedResults[0].ParsedText;

pages[page.value] = text;

localStorage.setItem("pages", JSON.stringify(pages));

status.innerText = "Готов! страница " + page.value;

page.value = Number(page.value) + 1;

currentFile = null;

file.value = "";

}catch(e){
status.innerText = "Ошибка OCR";
console.log(e);
}

};

document.getElementById("show").onclick = () => {

let result = "";

Object.keys(pages).sort((a,b)=>a-b).forEach(p=>{
result += "\n=== " + p + " ===\n" + pages[p] + "\n";
});

out.value = result || "нет страниц";

};

document.getElementById("reset").onclick = () => {

pages = {};
localStorage.removeItem("pages");
out.value = "";
status.innerText = "Сброшено";

};