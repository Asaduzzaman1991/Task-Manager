
import {edit} from"./custombox.js";
import { addtask } from "./addtask.js";
import { render } from "./rander1.js";
import { saveTask, task } from "./storage.js";
import { searchtask} from "./search task.js";
import{clear} from "./clearall.js"
import { drag } from "./dragdrop.js";
import{showPreview} from "./selectedtask.js"
let taskinput=document.querySelector("#taskInput");
let dateinput=document.querySelector("#dateInput");
let categoryinput=document.querySelector("#categoryInput");
let addbtn= document.querySelector("#addBtn")
let overlay=document.querySelector("#overlay")

//cleartask.js
let clearall =document.querySelector("#clearAll");
clearall.addEventListener("click",()=>clear())
//searchtask.js
  let searchinput=document.querySelector("#searchinput");
    searchinput.addEventListener("input",(e)=>{searchtask(e.target.value)})
//create task
addbtn.addEventListener("click",()=>{
addtask( taskinput.value,dateinput.value,categoryinput.value);
taskinput.value="";
categoryinput.value="";
dateinput.value="";
render();

})
//



// overlay er modde if condisition dewer karon holo; 
// ekta gotle arekta  jeno error na dei;
overlay.addEventListener("click",()=>{
  overlay.style.display="none";
let container=document.querySelector(".editbox");
if(container)container.remove();


let box2=document.querySelector(".delete");

if(box2) box2.remove();


})

render();


