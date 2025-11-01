   
   import {gettasks } from "/storage.js"
import { savetasks } from "./storage.js";
let countele=document.querySelector("#count");
   let tasklist= document.querySelector("#taskList");
   export function rander(){
    let out=gettasks.slice();
    tasklist.innerHTML="";
    out.forEach((t,  index)=>{  
    
        let li = document.createElement("li");
        li.className="task";
    li.dataset.id=t.id;
        li.innerHTML=`
        <div class="title">
             
            <div style="display: flex;gap: 8px; align-items: center;">
                <input type="checkbox" data-action="toggle">
    
                <div style="min-width: 0;" > 
                <div> ${t.title}</div>
                <div> ${t.category} * ${t.date} </div>
    
                
                </div >
            </div>
        </div>
               <div >
               <button data-action="edit", class="btn-secondary">Edit</button>
               <button data-action="delete", class="btn-secondary">Delet </button>
               
               
               </div>`;
    tasklist.appendChild(li);
    
       li.querySelector('[data-action="edit"]').addEventListener("click",(tt)=>{
        let body=document.querySelector("body");
    //create  div 
    let container=document.querySelector(".box");
    if(!container){
    
    let container= document.createElement("div");
    container.className="box";
    container.style.height="35px"
    container.style.width="350px";
    container.style.background="green";
    container.style.position="absolute";
    container.style.display="flex";
    container.style.left=tt.clientY +"px";
    container.style.gap="10px";
    container.style.alignItems="center";
    
    body.appendChild(container);
    // create label
    
    let box=document.querySelector(".box");
    let label=document.createElement("label");
    label.textContent="box";
    container.appendChild(label);
    //create titlt input
    
    let input= document.createElement("input");
    input.type="text";
    input.value=t.title;
    
    
    // create buttion
    
    let savebutton=document.createElement("button");
    savebutton.textContent="Save";
    savebutton.className="button";
    container.append(input,savebutton)
    //create field-at-a-time approach
    
    
    const fields = ["title", "category", "date"];
    
    let index=0;
    
        let id=  t.id;
    
    function showfields(){
    const tt = gettasks.find(x=>x.id===id); if(!tt) return;
    let field =fields[index];
    input.type =field === "date" ? "date" : "text"
    input.value=tt[field] ;
    input.placeholder=`edit ${field}`;
    input.focus();
    
        console.log(gettasks)
    }
    
    
    //save task button start
    let savetask=document.querySelector(".button");
    savetask.addEventListener("click",()=>{
        const ttt = gettasks.find(x=>x.id===id); if(!tt) return;
    
    let field=fields[index];
    console.log(gettasks[field])
    ttt[field]=input.value.trim() ;
    index++;
    if(index<fields.length){
        showfields();
    }
    else{
        container.remove()
    
    }
    savetasks();
    rander();
    });
    ///end
    }    
    
    })
    countele.innerHTML=gettasks.length;
    
    })}