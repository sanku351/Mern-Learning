
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, toggleTodo, removeTodo } from '../utils/todoSlice'; // Import actions
import "../App.css";

const TodoList = () => {
    const todos = useSelector((state) => state.todos.todos); // Access todos from state

    const dispatch = useDispatch(); // Dispatch actions
    const [newTodo, setNewTodo] = useState(''); // State for input value

    const handleAddTodo = () => {
        if (newTodo.trim()) { // Check if input is not empty
            dispatch(addTodo(newTodo)); // Dispatch addTodo action with newTodo
            setNewTodo(''); // Clear input after adding
        }
    };


    const handleToggleTodo = (id) => {
        dispatch(toggleTodo(id)); // Dispatch toggleTodo action
    };

    const handleRemoveTodo = (id) => {
        dispatch(removeTodo(id)); // Dispatch removeTodo action
    };

    return (
        <div className='container'>
            <div className="todo-list">
                <h2>My Todos</h2>
                <div className="add-todo">
                    <input
                        type="text"
                        placeholder="Add a new todo"
                        onChange={(event) => setNewTodo(event.target.value)}// Update state on input change
                    />
                    <button onClick={handleAddTodo}>
                        Add
                    </button>
                </div>
                <ul>
                    {todos.map((todo) => (
                        <li key={todo.id}>
                            <input
                                type="checkbox"
                                checked={todo.completed}
                                onChange={() => handleToggleTodo(todo.id)}
                            />
                            <span className={todo.completed ? 'completed' : ''}>
                                {todo.content}
                            </span>
                            <button onClick={() => handleRemoveTodo(todo.id)}>Remove</button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>

    );
};

export default TodoList;
