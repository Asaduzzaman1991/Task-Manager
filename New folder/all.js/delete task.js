import {task, saveTask } from "./storage.js";
import { render } from "./rander1.js";
let overlay=document.querySelector("#overlay")
    // export to create delete button
export function deletetask(index1){
let okyes=document.querySelector(".yes");
let okno=document.querySelector(".no");
let box2=document.querySelector(".delete");
// yes button
okyes.addEventListener("click",()=>{
  let   index = task.findIndex(t => t.id === index1)
    console.log(index)
 task.splice(index,1);

saveTask();
render();

document.querySelector(".delete").remove();

// yes button oker somoi display none hobe;

overlay.style.display="none";

});
okno.addEventListener("click",()=>{
if(box2){
box2.remove();
// no button oker somoi display none hobe;
overlay.style.display="none";
}
})



}




