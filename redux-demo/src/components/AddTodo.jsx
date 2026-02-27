import { useState } from "react";
import {useDispatch} from "react-redux" 
import { addTodo } from "../features/todo/todoSlice";

export default function AddTodo() {

    const dispatch = useDispatch();

    const [todo, setTodo] = useState("");

    const handleAddTodo = () => {
        dispatch(addTodo(todo))
        setTodo("");
    }

    return (
        <>
            <input type="text" onChange={(e) => setTodo(e.target.value)}></input>
            <button onClick={handleAddTodo}>Add Todo</button>
        </>
    )
}