
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todoSlice";

function AddTodo() {
  const [task, setTask] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (task.trim() === "") return;
    dispatch(addTodo(task));
    setTask("");
  };

  return (
    <div className="w-full">
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a todo..."
        className="w-full px-4 py-3 rounded-xl bg-gray-800 text-white placeholder-gray-400 outline-none"
      />

      <button
        onClick={handleAdd}
        className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-lg font-semibold"
      >
        Add Todo
      </button>
    </div>
  );
}

export default AddTodo;