import { render } from "./rander1.js";
let task_key="task";
export let task = JSON.parse(localStorage.getItem(task_key)) || [];
// export to edittask.js
export function saveTask(){




localStorage.setItem(task_key,JSON.stringify(task))
}
export function toggledone(id){

    task=task.map(t=>t.id===id? {...t, done:!t.done} : t)
       saveTask();

    }
  