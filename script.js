let taskList = [];


const handleOnSubmit=(e)=>{
    const newForm= new FormData(e);
const task = newForm.get("task");
const hr =newForm.get("hr");
const Obj ={task,hr};
    taskList.push(Obj);
    console.log(taskList);
};

const displayList=()=>{
    
    console.log(taskList)
let str="";
const entryElm =document.getElementById("entryList");
taskList.map((item,i)=>{
str +=`<tr>
      <td scope="row">${i+1}</td>
      <td>${item.task}</td>
      <td>${item.hr}</td>
      <td class="text-end">
        <button class="btn btn-danger"><i class="fa-solid fa-trash"></i></button>
        <button class="btn btn-success"><i class="fa-solid fa-arrow-right"></i></button>
      </td>
    </tr>`
});
};