import{render,taskList} from "./rander1.js"
import {task, saveTask } from "./storage.js";
export function clear(){



task .length=0;
    saveTask(task);
    render();
}