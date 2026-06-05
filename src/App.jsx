import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./Components/Header";
import AddTask from "./Components/AddTask";
import TaskList from "./Components/TaskList";
import { useState } from "react";
import ErrorMessage from "./Components/ErrorMessage";

// import TaskManager from "./Components/Taskmanager";

function App() {
  const [TaskValue, setTaskValue] = useState([]);

  const onNewItems = (dataItem) => {
    // console.log("d",dataItem);

    const newTask = [...TaskValue, dataItem];

    setTaskValue(newTask);
    console.log(TaskValue);

    console.log("mydata", dataItem);
  };
  const handleDelete = (deleteData) => {
    console.log("delete", deleteData);

    let newArrayItems = TaskValue.filter((items) => {
      return items !== deleteData;
    });
    setTaskValue(newArrayItems);
  };

  return (
    <>
      <div className="Container mx-5 mt-5 ">
        <Header />
        <AddTask onNewItems={onNewItems} />
        {TaskValue.length == 0 && <ErrorMessage></ErrorMessage>}
        <div className="Itemlist">
          <TaskList handleDelete={handleDelete} TaskValue={TaskValue} />
        </div>
      </div>

      {/* <h1>TODO APP</h1>
      <TaskManager/> */}
    </>
  );
}

export default App;
