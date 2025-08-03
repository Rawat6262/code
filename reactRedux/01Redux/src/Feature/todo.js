import { createSlice, nanoid } from "@reduxjs/toolkit";
// import { text } from 'stream/consumers';

let initialstate = {
    todos: [{
        id: 1,
        text: "hello",
    }],
};

let todoSliece = createSlice({
    name: "todo",
    initialstate,
    reducers: {
        addtodo: (state, action) => {
            let todo = {
                id: nanoid(),
                text: action.payload,
            };
            state.todos.push(todo);
        },
        removetodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        }
    },
});

export const { addtodo, removetodo } = todoSliece.actions
export default todoSliece.reducer