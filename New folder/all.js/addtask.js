import { task,saveTask } from "/storage.js";
// create task1111
export function addtask(titles,categorys,dates){
let title= titles.trim() || "Asdaduzzaman";

let category = categorys.trim()|| "Genarel";
let date = dates || new Date().toISOString().split("T")[0];
let newTask= { id:Date.now(),title,category,date,done:false}
 task.unshift(newTask);
 saveTask();
}