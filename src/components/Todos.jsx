
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteTodo, updateTodo} from "../features/todoSlice";

function Todos() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleSave = (id) => {
    dispatch(updateTodo({ id, text: editText }));
    setEditId(null);
    setEditText("");
  };

  return (
    <ul className="mt-8 w-full max-w-xl mx-auto">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="
            mt-4 flex justify-between items-center 
            bg-zinc-800 px-4 py-3 rounded-xl 
            shadow-md 
            hover:shadow-xl hover:scale-[1.02]
            transition-all duration-300 
            animate-slideIn
          "
        >
          
          {editId === todo.id ? (
            <input
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="
                bg-zinc-700 text-white px-3 py-2 rounded-lg
                outline-none border border-zinc-600 
                w-2/3
              "
            />
          ) : (
            <div className="text-white text-lg font-medium">
              {todo.text}
            </div>
          )}

          <div className="flex items-center gap-3">

            <button
              onClick={() => dispatch(deleteTodo(todo.id))}
              className="
                text-white bg-red-600 py-2 px-3 rounded-lg 
                hover:bg-red-700 transition-all 
                hover:scale-110 active:scale-95
              "
            >
             Delete 🗑
            </button>

            
            {editId === todo.id ? (
              <button
                onClick={() => handleSave(todo.id)}
                className="
                  text-white bg-green-600 py-2 px-3 rounded-lg
                  hover:bg-green-700 transition-all 
                  hover:scale-110 active:scale-95
                "
              >
                Save
              </button>
            ) : (
              <button
                onClick={() => {
                  setEditId(todo.id);
                  setEditText(todo.text);
                }}
                className="
                  text-white bg-blue-600 py-2 px-3 rounded-lg
                  hover:bg-blue-700 transition-all 
                  hover:scale-110 active:scale-95
                "
              >
                Edit ✎
              </button>
            )}

          </div>
        </li>
      ))}
    </ul>
  );
}

export default Todos;