import{render} from "./rander1.js"
import{task,saveTask} from "./storage.js"
let fields=["title",'category',"date"]
let index=0;
let overlay=document.querySelector("#overlay")
 // import in custom.js
export function edittask(id) {
   index=0;
   // create save button

   let box = document.querySelector(".editbox");
   // if show box return
   let save=document.querySelector(".button");
   if(save)return;
   let savebtn = document.createElement("button");
   savebtn.className = "button";
   savebtn.textContent = "Save";
   box.append(savebtn);
   document.body.append(box);

   let t=task.find((x)=>  x.id === id )
//
      let inputupdate=document.querySelector(".input1");
      let field= fields[index];
      inputupdate.value=t[field];

savebtn.addEventListener("click", () => {
      let field= fields[index];
      t[field]= inputupdate.value.trim();
           index++;


      if(index<fields.length){
      let newfield= fields[index]
      inputupdate.value = t[newfield];

}
 else {
      let container=document.querySelector(".editbox")
      saveTask();
      render();
      container.remove();
overlay.style.display="none"  
  }
})
}
