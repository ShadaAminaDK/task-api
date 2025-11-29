const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

app.post('/tasks', (req, res) => {
    const { title, description, priority } = req.body;
    if (!title || !description || !priority) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    const task = {
        id: Date.now(),
        title,
        description,
        priority,
       status: 'pending'
    };
    const tasksFilePath = path.join(__dirname, 'tasks.json');
    let tasks = []; 
    if (fs.existsSync(tasksFilePath)) {
        const data = fs.readFileSync(tasksFilePath);
        tasks = JSON.parse(data);
    }
    tasks.push(task);
    fs.writeFileSync(tasksFilePath, JSON.stringify(tasks, null, 2));
    res.status(201).json(task);
});

app.get('/tasks', (req, res) => {
    const tasksFilePath = path.join(__dirname, 'tasks.json');
    if (!fs.existsSync(tasksFilePath)) {
        return res.json([]);
    }
    const data = fs.readFileSync(tasksFilePath);
    const tasks = JSON.parse(data);
    res.json(tasks);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
    res.send('Welcome to the TaskFlow API');
});