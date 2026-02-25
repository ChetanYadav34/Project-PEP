import Student from '../models/studentModel.js'

// CREATE
export const createStudent = async (req, res) => {
  try {
    const { name, email, course, age } = req.body

    const student = await Student.create({
      name,
      email,
      course,
      age,
    })

    res.status(201).json(student)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// READ ALL
export const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find()
    res.status(200).json(students)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// READ SINGLE
export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)

    if (!student) {
      return res.status(404).json({ message: 'Student not found' })
    }

    res.status(200).json(student)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// UPDATE
export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    })

    if (!student) {
      return res.status(404).json({ message: 'Student not found' })
    }

    res.status(200).json(student)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// DELETE
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id)

    if (!student) {
      return res.status(404).json({ message: 'Student not found' })
    }

    res.status(200).json({ message: 'Student deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
