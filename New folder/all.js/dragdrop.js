import{ taskList} from "./rander1.js"
import { saveTask } from "./storage.js";
// export to rander

export function drag(){



 let allli=document.querySelectorAll(".task");


 allli.forEach((task) =>{

 
 task.addEventListener("dragstart",(e)=>{

 let id = task.dataset.id;
e.dataTransfer.setData("text/plain",id);

e.dataTransfer.effectAllowed="move";

 })

 task.addEventListener("dragover",(e)=>{
  e.preventDefault()
})

task.addEventListener("drop",(e)=>{
    e.preventDefault();


    let x = e.dataTransfer.getData("text/plain");
    let y=document.querySelector(`[data-id='${x}']`);

   if(y === task) return;


let offset = e.clientY-task.getBoundingClientRect().top;
let middle= task.offsetHeight/2;


if(offset<middle) {

   taskList.insertBefore(y, task.nextSibling);}

else{
  taskList.insertBefore(y, task);
}

   savenewtask ();
 })

})

} 

function savenewtask (){
  let arr=[];
let alltask= document.querySelectorAll(".task");
alltask.forEach((e)=>{


  arr.push(e.dataset.id)

})

saveTask(arr)
}




