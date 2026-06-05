const TaskList = ({ TaskValue , handleDelete }) => {
  
  return (
    <>
      {TaskValue.map((el,index) => (

                <div key={index} className="listContainer row ">
          <div className="col-6">
            <p className="fs-5">{el.task}</p>
          </div>
          <div className="col-4">
            <p className="fs-5">{el.date}</p>
          </div>
          <div className="col-2 px-1 ">
            <button type="button" className="btn btn-danger "
            onClick={()=>handleDelete(el)}>
              Delete
              
            </button>
          </div>
          <hr />
        </div>
      ))}
    </>
  );
};
export default TaskList;
