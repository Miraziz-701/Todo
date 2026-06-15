import { useEffect, useState } from "react"

function App() {
  const [todos, setTodos] = useState(JSON.parse(localStorage.getItem("todos")) || [])
  const [inputVal, setInputVal] = useState("")
  const [editTodo, setEditTodo] = useState(null)

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  function handleSubmit(e) {
    e.preventDefault();

    const obj = {
      id: Date.now(),
      title: inputVal,
      isComplete: false
    };

    if (editTodo) {
      setTodos((todos) => todos.map((todo) => {
        return todo.id === editTodo.id ? {...todo, title: inputVal} : todo
      }))
      setEditTodo(null)
    } else {
      setTodos((prev) => [...prev, obj]);
    }
    setInputVal("")
  }

  function handleDelete(id) {
    setTodos((todos) => todos.filter((todo) => todo.id !== id))
  }

  function handleEdit(e, id) {
    e.stopPropagation();
    let todo = todos.find((el) => el.id === id);
    setEditTodo(todo)
    setInputVal(todo.title)
  }

  function handleComplete(id) {
    setTodos((todos) => todos.map((todo) => {
      return todo.id === id ? {...todo, isComplete: !todo.isComplete} : todo
    }))
  }

  return (
    <div className="app">
      <div className="card">
        <h2>Todo List</h2>
        <form onSubmit={handleSubmit} className="form">
          <input value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Add todo..."
          />
          <button type="submit">{editTodo ? "Edit" : "Add"}</button>
        </form>

        <ul className="list">
          {todos.map((el, index) => {
            return (
              <li
                key={el.id}
                className={el.isComplete ? "item toggle" : "item"}
                onClick={() => handleComplete(el.id)}
              >
                <div className="left">
                  <span>{index + 1}</span>
                  <p>
                    {el.title}
                  </p>
                </div>

                <div>
                  <button onClick={(e) => handleEdit(e, el.id)}>
                    <i
                      className="bi bi-pencil-square"
                      style={{ fontSize: "20px", color: "white" }}
                    ></i>
                  </button>

                  <button onClick={() => handleDelete(el.id)}>Delete</button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  )
}

export default App