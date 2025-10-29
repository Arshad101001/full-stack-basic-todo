// importing the model to perform actions on it
const Todo = require('../models/todoModel');


// creating todo
const createTodo = async (req, res) => {
    await Todo.create({
        text: req.body.text,
        completed: false,
        user: req.user._id,
    }).then((todo) => res.status(201).json({ message: "Todo created successfully", todo: todo }))
        .catch(() => res.status(400).json({ message: "Some error occured while inserting todo into database.." }));
}

// fetching todo of a logged in user 
// first custom middleware that is authenticate checks if user is logged in or not then sets the logged in user in req header as user
// then by user if we are fetching the todos
const getTodos = async (req, res) => {
    const allTodos = await Todo.find({user: req.user._id});
    console.log(allTodos);
    res.status(200).json({ message: "Todo fetched successfully...", allTodos });
}

// updating the todo
const updateTodo = async (req, res) => {
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ message: "Todo updated successfully...", todo });
}

// deleting the todo
const deleteTodo = async (req, res) => {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) {
        return res.status(404).json({ message: "Todo not found" });
    }
    res.status(200).json({ message: "Todo deleted successfully..." });
}

module.exports = {
    createTodo,
    getTodos,
    updateTodo,
    deleteTodo,
}