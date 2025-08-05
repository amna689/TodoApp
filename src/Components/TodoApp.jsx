import { useEffect, useState } from "react";
import "./Style.css"
function TodoApp(){
    const[task,settask]=useState("")
    const[tasklist,settasklist]=useState([])
    const[selected,setselected]=useState(null)
    const handleinput=(e)=>{
        settask(e.target.value)
    }
    const handlebutton=()=>{
        if(task.trim()!==""){
        settasklist([...tasklist,{text:task, completed:false}])
        settask("")
        }
    }
    const handledelete=()=>{
        if(selected!==null){
            settasklist(tasklist.filter((_,i)=>i!=selected));
            setselected(null);
        }
    }
    useEffect(()=>{
    console.log("selected task changed",selected)},
[selected])
    



    return(
        
        <div className="container" >
            <h1 > Todo App</h1>
            <div className="section">
            <input value={task} onChange={handleinput} type="text" placeholder="Enter Task" />
            

            </div>
            <div>
                <button onClick={handlebutton} id="btn" >Add Task</button>
                <button onClick={handledelete} disabled={selected===null} id="btn">Delete Task</button>
                
            </div>
            <h2>Tasks</h2>
            <div className="tasks">
                {tasklist.length===0 ?(
                    <p>no tasks yet</p>
                ):
                tasklist.map((t,index)=>(
                    <li key={index}
                    
                    onClick={()=>setselected(index)} style={{backgroundColor:selected===index?"lightblue":"white",fontWeight:selected===index?"bold":"normal",cursor:"pointer"}}>{t.text}
                    </li>
                )

                )
                }
            </div>
           
        </div>
    )
}
export default TodoApp;