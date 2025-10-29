// importing required modules and methods
const express = require('express');
const { createTodo, getTodos, updateTodo, deleteTodo } = require('../controllers/todoController');
const { authenticate } = require('../middleware/authorize');

const router = express.Router();

// here authentication is a custom middleware that checks whether user is logged in or not if not then redirect to /login page
router.post("/create", authenticate, createTodo);
router.get('/fetch', authenticate, getTodos);
router.put("/update/:id", authenticate, updateTodo);
router.delete("/delete/:id", authenticate, deleteTodo);


module.exports = router