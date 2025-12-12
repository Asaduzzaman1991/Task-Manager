import{saveTask, task} from "./storage.js";
import { render } from "./rander1.js";
export function showPreview(id){

  const t=task.find(x=>x.id===id);
  if(!t) return;
  preview.innerHTML=`
    <div style="font-weight:700">${t.title}</div>
    <div class="small">Category: ${t.category}</div>
    <div class="small">Date: ${t.date}</div>
    <div style="margin-top:8px">Done: ${t.done?'Yes':'No'}</div>
  `;

} 
