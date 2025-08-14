import Todo from "../models/todo.model.js";

export const addTodo = async (req, res) => {
    try {
        const { title, description } = req.body;


        if (!title || !description) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const todo = await Todo.create({
            title,
            description,
            user: req.userId 
        });

        return res.status(201).json(todo);

    } catch (error) {
        console.error(`error: ${error.message}`);
        return res.status(500).json({ message: "Internal server error" });
    }
}



// Get all todos for logged-in user
export const getTodo = async (req, res) => {
    try {
        const todos = await Todo.find({ user: req.userId });
        return res.status(200).json(todos);
    } catch (error) {
        console.error(`error: ${error.message}`);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// Update a todo
export const updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description } = req.body;

        if (!title || !description) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const todo = await Todo.findOneAndUpdate(
            { _id: id, user: req.userId }, // ensures only the owner's todo is updated
            { title, description },
            { new: true } // return updated todo
        );

        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        return res.status(200).json(todo);

    } catch (error) {
        console.error(`error: ${error.message}`);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// Delete a todo
export const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;

        const todo = await Todo.findOneAndDelete({ _id: id, user: req.userId });

        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        return res.status(200).json({ message: "Todo deleted successfully" });

    } catch (error) {
        console.error(`error: ${error.message}`);
        return res.status(500).json({ message: "Internal server error" });
    }
};

