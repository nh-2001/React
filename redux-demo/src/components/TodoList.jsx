import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { updateTodo, removeTodo, completeTodo } from "../features/todo/todoSlice";

export default function TodoList() {

    const todos = useSelector(state => state.todos);
    const dispatch = useDispatch();

    const [editingId, setEditingId] = useState(null)
    const [editedTodo, setEditedTodo] = useState("");

    const handleEditClick = (todo) => {
        setEditingId(todo.id)
        setEditedTodo(todo.text)
    }

    const handleSaveClick = (todo) => {
        dispatch(updateTodo({ id: todo.id, text: editedTodo }))
        setEditingId(null)
    }

    const handleDeleteClick = (todo) => {
        dispatch(removeTodo(todo.id));
    }

    const handleCheckboxChange = (todo) => {
        +        dispatch(completeTodo(todo))
    }

    return (
        <>
            <ul>

                {todos.map((todo) => (
                    <li key={todo.id}>
                        <input type="checkbox" checked={todo.isComplete} disabled={todo.isComplete} onChange={() => handleCheckboxChange(todo)}></input>
                        {editingId == todo.id ? <input type="text" onChange={(e) => setEditedTodo(e.target.value)} value={editedTodo} /> : <span style={{
                            textDecoration: todo.isComplete ? "line-through" : "none", color: todo.isComplete ? "grey" : "black"
                        }} >{todo.text}</span>}
                        {editingId == todo.id ? <button disabled={todo.isComplete} onClick={() => handleSaveClick(todo)}>Save</button> : <button disabled={todo.isComplete} onClick={() => handleEditClick(todo)}>Edit</button>}
                        <button disabled={todo.isComplete} onClick={() => handleDeleteClick(todo)}>Delete</button>
                    </li>
                ))}

            </ul>
        </>

    )
}