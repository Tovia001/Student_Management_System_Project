import express from 'express';
import Student from '../models/Student.js';

const router = express.Router();

// Create a new student
router.post('/', async (req, res) => {
    try {
        const newStudent = new Student(req.body);
        const savedStudent = await newStudent.save();

        res.status(201).json({
            message: 'student registered successfully',
            student: savedStudent
        });

    } catch (error) {
        res.status(500).json({ 
            message: 'Error registering student',
             error: error.message 
        });
    }
});

// Get all students
router.get('/', async (req, res) =>
{
    try {
        const students = await Student.find();

        res.status(200).json({
            message: 'Students retrieved successfully',
            students: students
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error retrieving students',
            error: error.message
        });
    }
});

// Get a student by ID
router.get('/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }
        res.status(200).json({
            message: 'Student retrieved successfully',
            student: student
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error retrieving student',
            error: error.message
        });
         }
});

// Update a student information
router.put('/:id', async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id, req.body,
            {returnDocument: 'after', runValidators: true });

            if (!updatedStudent) {
                return res.status(404).json({
                    message: 'Student not found',
                });
            }

            res.status(200).json({
                message: 'Student updated successfully',
                    student: updatedStudent
                });

            } catch (error) {
                res.status(500).json({
                    message: 'Error updating student',
                    error: error.message
                });
        }
    
});

// Delete a student
router.delete('/:id', async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete( req.params.id );

        if (!deletedStudent) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted succefully',
            student: deletedStudent
        });

        } catch (error) {
            res.status(500).json({
                message: 'Error deleting student',
                error: error.message
            });
        
    }
});

export default router;
