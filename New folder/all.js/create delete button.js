let overlay=document.querySelector("#overlay")
import { deletetask } from "./delete task.js";
// export to render.js
export function delate(index,d) {
let box2=document.querySelector(".delete");
console.log(index)
if(!box2){
let body= document.querySelector("body");
// create delete box


let deletebox= document.createElement("div");
    deletebox.className="delete";
    deletebox.style.overflow="hidden";

    deletebox.style.cssText = `
    background:white;
    width:200px;
    height:80px;
    position:absolute;
    border-radius:15px;
    left:${d.clientX + 50}px;
    top:${d.clientY}px;
    display:flex;
    justify-content:space-around;
    align-items:center;
    box-shadow:0 10px 30px rgba(0,0,0,0.3);
    transition:all 0.3s ease;
    `; 
// overlay er upore deletebox
    deletebox.style.zIndex="1000";

    body.appendChild(deletebox);
    overlay.style.display="block";

// create yes button

let yesbutton =document.createElement("button");

let nobutton =document.createElement("button");


[yesbutton, nobutton].forEach((btn, i) => {
btn.className=i===0?"yes":"no";
    btn.textContent = i === 0 ? "Yes" : "No";
    btn.style.position = "relative";
    btn.style.zIndex= i === 0 ? "5":"4";
    btn.style.cssText = `
      width:70px;
      height:40px;
      border:none;
      border-radius:10px;
      color:white;
      cursor:pointer;
      transition:all 0.3s ease;
      box-shadow:0 5px 15px rgba(0,0,0,0.2);
      background-color:${i === 0 ? "red" : "gray"};
    `;
    btn.addEventListener("mouseenter", () => {
      btn.style.transform = "translateY(-40px) scale(3)";
      btn.style.boxShadow = "0 8px 25px rgba(0,0,0,0.4)";
      btn.style.zIndex= "6";

    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translateY(0) scale(1)";
      btn.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)"
      btn.style.zIndex = i === 0 ? "5" : "4";
    });
    deletebox.appendChild(btn);
  });
     deletetask(index)


}
}