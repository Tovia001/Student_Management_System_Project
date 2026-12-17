import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
   firstName : {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    age: {
        type: Number,
        required: true
    },
    department: {
        type: String,
        requried: true
    },
    course: {
        type: String,
        required: true
    }
});

const Student = mongoose.model('Student', studentSchema);

export default Student;
