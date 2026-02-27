import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos: [{ id: 1, text: "Hello World", isComplete: false }, { id: 2, text: "Bye World", isComplete: false }]
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(),
                text: action.payload,
                isComplete: false
            }
            state.todos.push(todo)
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter(todo => todo.id !== action.payload)
        },
        updateTodo: (state, action) => {
            const todo = state.todos.find(todo => todo.id === action.payload.id)
            if (todo) {
                Object.assign(todo, action.payload)
            }
        },
        completeTodo: (state, action) => {
            const todo = state.todos.find(todo => todo.id === action.payload.id)
            if (todo) {
                Object.assign(todo, {isComplete: !action.payload.isComplete})
            }
        }
    }
})

export const {addTodo, removeTodo, updateTodo, completeTodo} = todoSlice.actions;

export default todoSlice.reducer;
