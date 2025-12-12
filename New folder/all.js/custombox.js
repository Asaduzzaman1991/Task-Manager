 import{task} from "./storage.js"
 import{edittask} from "./edittask.js"
 let overlay=document.querySelector("#overlay")
 // e asse  rander.js theke
 export function edit(e,t,index){
let body = document.querySelector("body");
// create container
let container=document.querySelector(".editbox");
if(!container){
 let   container = document.createElement("div");
    container.className="editbox";
    container.style.width="350px";
    container.style.height="35px";
    container.style.position="absolute";
    container.style.display="flex";
    container.style.alignItems="center";
    container.style.gap="10px";
    container.style.zIndex="1000";
container.style.background="green";
container.style.borderRadius="15px";
container.style.left=t.clientX + "px";
overlay.style.display="block";
    body.appendChild(container);
//create label

let label= document.createElement("label");
label.className="label1";
container.appendChild(label)
// create input
let input = document.createElement("input");
input.type="text";
input.className="input1"
container.appendChild(input)
// create button from custombox.js
let labelupdate= document.querySelector(".label1");
labelupdate.textContent="box" +(index +1);
}
//label & input value update
//  came from edittask.js
edittask(e.id)

}

 


 