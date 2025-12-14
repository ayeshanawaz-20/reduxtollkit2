
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-900 p-4">

      <div className="w-full max-w-md p-6 rounded-2xl bg-gradient-to-r from-blue-400 to-pink-400 shadow-xl">

        <h1 className="text-white text-2xl md:text-3xl font-bold text-center mb-6">
        
        </h1>

        <AddTodo />
        <Todos />

      </div>

    </div>
  );
}

export default App;