
 import {savetasks,gettasks} from "/storage.js"
  import {rander} from "/rander.js"

 


 export function addtask(title,date,category){
   
    
    if(!title){title="asad"}
    
    if(!date) {date=new Date().toISOString().split("T")[0];}
    if(!category) category="Genarel";
    let newtask= {id:Date.now(),title,date,category}
    gettasks.unshift(newtask);
        savetasks();

        title="";
        date="";
        category="";
    rander();
    }