import{edittask} from "./edittask.js"
import{delate} from "./create delete button.js"
import{saveTask, task,toggledone} from "./storage.js"
import{edit} from "./custombox.js"
import{drag} from "./dragdrop.js"
import{searchtask} from "./search task.js";
import { showPreview } from "./selectedtask.js"
//import { toggledone } from "./toggledone.js"
let counter=document.querySelector("#count")


 export let taskList=document.querySelector("#taskList");
taskList.innerHTML="";
// export to  edittask.js
export function render(){

let out= task.slice();
taskList.innerHTML="";
out.forEach((e, index )=> {
let li=document.createElement("li");
li.className="task " + ( e.done ? "done" : "");

li.draggable="true" 
li.dataset.id= e.id;
li.innerHTML= `<div >
<div style="display:flex;gap:18px; position:relative; align-items:center; flex-direction:row">
<input type="checkbox"  ${e.done? "checked":""} >
${e.title}
${e.category}
${e.date}
<button data-action="edit"> Edit</button>

<button data-action="delete"> Delate</button>


</div>
</div>`;

li.querySelector('[data-action="edit"]').addEventListener("click",(t)=> {
// edit asse custom.js theke
let deletbox= document.querySelector(".delete");

if(deletbox) deletbox.remove();


    edit(e,t,index);});

li.querySelector('[data-action="delete"]').addEventListener("click",(d)=> {
  
  let editbox=document.querySelector(".editbox");
  if(editbox) editbox.remove();
  // delete come from 
  delate(e.id,d)})
//check 

li.addEventListener("click",()=>{
  showPreview(e.id)
  console.log(e.id)
})
li.addEventListener("change",()=>{toggledone(e.id);

})

taskList.appendChild(li);

}


)
//  empty tasklist  hole
if (task.length === 0) {
    taskList.style.minHeight = "300px"; // বা যেমন height দরকার
    taskList.innerHTML = `<p class="empty">No tasks yet</p>`;
  }
// task er hisab

counter.innerHTML=task.length;
drag();
};



