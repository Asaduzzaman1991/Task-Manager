import {addtask} from "/addtask.js"
import {rander} from "/rander.js"
let taskinput = document.querySelector("#taskInput");
  let dateinput = document.querySelector("#dateInput");
    let categoryinput = document.querySelector("#categoryInput");


let addbtn= document.querySelector("#addBtn");
addbtn.addEventListener("click",()=>{
    addtask(taskinput.value,dateinput.value,categoryinput.value)
})
rander();

