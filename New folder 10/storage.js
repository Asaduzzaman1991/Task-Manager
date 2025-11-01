

export let ls_key= "task_1";


export let note_key="notes_1";


 export let gettasks =JSON.parse(localStorage.getItem(ls_key) ||'[]');


 export function savetasks(){
    localStorage.setItem(ls_key,JSON.stringify(gettasks));
};