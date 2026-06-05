import { useState } from "react";
import "../App.css";
import { MdFormatListBulletedAdd } from "react-icons/md";


const AddTask = ({ onNewItems }) => {
  const [InputData, setInputData] = useState({
    task: "",
    date: "",
  });

  const handleChange = (e) => {
    setInputData({ ...InputData, [e.target.name]: e.target.value });
  };

  const handleClick = () => {
    console.log("ds", InputData.task);

    if (!InputData.task.trim() || !InputData.date) {
      alert("Please fill all fields");

      return;
    }

    onNewItems(InputData);
    setInputData({
      task: "",
      date: "",
    });
  };

  return (
    <>
      <div className="taskInput row mt-3">
        <div className="custom-floating px-1 col-6 mb-3">
          <input
            type="text"
            className="form-control px-5   "
            id="floatingInput1"
            placeholder="Enter Task"
            onChange={(e) => handleChange(e)}
            name="task"
            value={InputData.task}
          />
        
        </div>
        <div className="form-floating custom-floating px-1 col-4 mb-3">
          <input
            type="date"
            className="form-control pb-5 "
            id="floatingInput2"
            onChange={handleChange}
            name="date"
            value={InputData.date}
          />
        </div>
        <div className="col-2 px-1">
          <button
            type="button"
            onClick={handleClick}
            className="btn btn-success pt-2 pb-2"
          >
        <MdFormatListBulletedAdd  style={{width:"22px",height:"22px"}} />
          </button>
        </div>
      </div>
    </>
  );
};

export default AddTask;
