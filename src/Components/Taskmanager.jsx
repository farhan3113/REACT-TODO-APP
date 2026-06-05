// import { useState } from "react";
// import AddTask from "./AddTask";

// const TaskManager = () => {
//   const [inputValue, setInputValue] = useState({
//     name: "",
//     date: "",
//   });
//   // const [dateVal,setdateVal] = useState("")

//   const getInputValue = (e) => {   
//     let copy = {...inputValue} 
//     console.log("dekh",copy);
    
//     setInputValue({...inputValue, name : e.target.value})
  
//   };
//   const dateTask = (e) => {
//     setInputValue({...inputValue, date : e.target.value})
//   };

//   const addTask = () => {
//     console.log(inputValue);
//   };

//   return (
//     <>
//       <AddTask
//         getInputValue={getInputValue}
//         addTask={addTask}
//         dateTask={dateTask}
//         name={inputValue.name}
//         date={inputValue.date}
//       />
//     </>
//   );
// };
// export default TaskManager;
