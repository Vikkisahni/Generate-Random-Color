let div = document.querySelector("div");
let btn = document.querySelector("button");
let h3 = document.createElement("h3");


btn.addEventListener("click",randomColor);


function randomColor(){
    let r,g,b;
    r = Math.floor(Math.random()*255);
    g = Math.floor(Math.random()*255);
    b = Math.floor(Math.random()*255);
    div.style.backgroundColor=`rgb(${r},${g},${b})`;
    h3.innerText = `RGB(${r},${g},${b})`;
    div.insertAdjacentElement("beforebegin",h3);
}