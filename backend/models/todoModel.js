const { Schema, model, default: mongoose } = require('mongoose');

// creating the schema
const todoSchema = new Schema({
    text: { type: String, required: true, },
    completed: { type: String, required: true, },
    user: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, }
});

// creating the model and simply creating the collection and store its reference
const Todo = model("todo", todoSchema);

module.exports = Todo;
