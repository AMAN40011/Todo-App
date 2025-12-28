import express from 'express'
import {createTodo,  deleteTodo,  getTodos, updatetodo } from '../controllers/todo.controllers.js';
import { authenticate } from '../middleware/authorize.js';

const router =express.Router();

router.post("/create",authenticate, createTodo);
router.get("/fetch",authenticate,getTodos);
router.put("/update/:id",authenticate,updatetodo);
router.delete("/delete/:id",authenticate,deleteTodo);

export default router;