import { useState } from "react";
import arrow from "../assets/arrows.png"

function RecoverList({ RecoverItem, handleRe}) {
  // console.log("re", RecoverItem);
  const[sendRecover, setSendRecover] = useState([])

 

  return (
    <>
      <div className="border border-secondary rounded mt-5 a">
        <p className="fs-3 text-center">Recover list</p>
        <div>
          <ol>
            {RecoverItem.map((elem) => {
              return (
                <>
                <div   className="d-flex justify-content-between align-items-center">

                  <li className="mt-3 mb-3">
                    {elem.task} -{elem.date}
                
                  </li>
                  <div>
                        <button  type="button" className="btn mx-4 btn-secondary"
                    onClick={()=>handleRe(elem)}>
                            Recover
                      {/* <img style={{width:"22px", height:"22px"}} src={arrow} alt="" /> */}
                    </button>
                  </div>
                                  </div>

                </>
              );
            })}
          </ol>
        </div>
      </div>
    </>
  );
}
export default RecoverList;
