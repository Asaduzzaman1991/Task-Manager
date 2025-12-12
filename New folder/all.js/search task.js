import { task } from "./storage.js";
import{render} from "./rander1.js";
import{taskList} from "./rander1.js"

// export to rander

    
    
export function searchtask(e){

   

rendersearchtask(e)
}
  function rendersearchtask(e){
let items= taskList.children;

for(let i=0; i <items.length;i++){
let title=items[i].textContent.toLocaleLowerCase();

if(title.includes(e)){

  newFunction(items, i);

}
else{
    items[i].style.display = "none"; 
}



}


 
  }
function newFunction(items, i) {
  items[i].style.display = "block";
}

