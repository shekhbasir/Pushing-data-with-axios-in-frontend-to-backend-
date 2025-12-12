import { useState } from "react";
import axios from "axios";
function Addtask() {
  const [hamdata, setData] = useState("");

  const Handlesubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:7000/addtask", {
        task1: hamdata,
      });

      console.log("data submitted successfully ");
      console.log(res.data);
      setData("");
    } catch (error) {
      console.log("error from the task add", error);
    }
  };

  return (
    <>
      <h1> Welcome this is the task</h1>

      <form onSubmit={Handlesubmit} action="">
        <label>Add Your Task Here :</label>
        <input
          type="text"
          value={hamdata}
          onChange={(e) => setData(e.target.value)}
          placeholder="Put your task"
        />
        <button type="submit">Add Task</button>
      </form>
    </>
  );
}
export default Addtask;

//ab yee jan simply hamni 2 goo kaam karal jai simply an dapan value backend tak pahuchawal jai
