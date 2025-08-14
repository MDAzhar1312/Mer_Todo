import express from 'express';
import { addTodo, deleteTodo, getTodo, updateTodo } from '../controllers/todo.controllers.js';
import getToken from '../middlewares/getToken.js';

const todoRouter = express.Router();

// Get all todos for logged-in user
todoRouter.get('/get-todo', getToken, getTodo);

// Add a new todo
todoRouter.post('/add-todo', getToken, addTodo);

// Update a todo (requires todo ID in URL)
todoRouter.put('/update-todo/:id', getToken, updateTodo);

// Delete a todo (requires todo ID in URL)
todoRouter.delete('/delete-todo/:id', getToken, deleteTodo);

export default todoRouter;
