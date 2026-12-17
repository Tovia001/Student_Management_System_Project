import express from 'express';
import studentRoutes from './routes/studentRoutes.js';

const app = express();

app.use(express.json());
app.use('/api/students', studentRoutes);

app.get('/', (req, res) => {
    res.send('Student Portal is running!');
});

export default app;