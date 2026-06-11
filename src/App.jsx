import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./Components/Header";
import AddTask from "./Components/AddTask";
import TaskList from "./Components/TaskList";
import { useState } from "react";
import ErrorMessage from "./Components/ErrorMessage";
import RecoverList from "./Components/RecoverList";

// import TaskManager from "./Components/Taskmanager";

function App() {
 const [TaskValue, setTaskValue] = useState([]);
const [RecoverItem, setRecoverItem] = useState([]);

const onNewItems = (dataItem) => {
  setTaskValue((prev) => [...prev, dataItem]);
};

const handleDelete = (deleteData) => {
  setRecoverItem((prev) => [...prev, deleteData]);

  setTaskValue((prev) =>
    prev.filter((item) => item !== deleteData)
  );
};

const handleRe = (Eitem) => {
  setTaskValue((prev) => [...prev, Eitem]);

  setRecoverItem((prev) =>
    prev.filter((item) => item !== Eitem)
  );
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
        <RecoverList handleRe={handleRe} RecoverItem={RecoverItem} ></RecoverList>
      </div>

      {/* <h1>TODO APP</h1>
      <TaskManager/> */}
    </>
  );
}

export default App;
