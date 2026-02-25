import Todo from '../models/todoModel.js'

// CREATE
export const createTodo = async (req, res) => {
  try {
    const { title, userId } = req.body

    const todo = await Todo.create({
      title,
      userId,
    })

    res.status(201).json(todo)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// READ ALL
export const getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find()
    res.status(200).json(todos)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// READ BY ID
export const getTodoById = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id)

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' })
    }

    res.status(200).json(todo)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// UPDATE
export const updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    })

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' })
    }

    res.status(200).json(todo)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// DELETE
export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id)

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' })
    }

    res.status(200).json({ message: 'Todo deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
