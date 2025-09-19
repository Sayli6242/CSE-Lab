// server.js - Main Node.js Backend Server
const express = require('express');
const cors = require('cors');
const path = require('path');

// Create Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allow cross-origin requests from React app
app.use(express.json()); // Parse JSON bodies
app.use(express.static('public')); // Serve static files

// Sample lab data (in production, this would come from a database)
const labData = {
    institute: {
        vision: "To be a department to offer high-quality education and serve the industry and society.",
        mission: "To provide excellent education with special importance on software and hardware.To develop moral, and ethical values, and a learning attitude to continuously update the skills required in computer science and engineering To develop 21st-century skills to open ample opportunities for students.To provide exposure to the latest tools and technologies in the area of computer science and engineering."
    },
    lab: {
        name: "Computer Science & Engineering Laboratory",
        incharge: "Prof. Chaitali G. Narkhede",
        roomNumber: "W-115",
        area: "1200 sq ft",
        totalEquipments: 45,
        totalHoursEngaged: 40,
        utilization: 85
    },
    equipment: {
        specifications: "Intel i5 processors, 8GB RAM, 256GB SSD, Windows 11 Pro",
        majorEquipment: [
            "30 Desktop Computers",
            "1 Server Machine",
            "2 Network Switches",
            "1 Projector",
            "1 Whiteboard",
            "UPS Systems",
            "Air Conditioning Units"
        ]
    },
    courses: [
        {
            id: 1,
            name: "Data Structures Laboratory",
            code: "CS-301L",
            objectives: [
                "Implement various data structures like arrays, linked lists, stacks, queues",
                "Understand algorithm complexity and optimization",
                "Develop problem-solving skills using programming"
            ],
            coMapping: [
                "CO1: Apply data structure concepts",
                "CO2: Analyze algorithm efficiency",
                "CO3: Design optimal solutions"
            ],
            experiments: [
                "Implementation of Arrays and Strings",
                "Linked List Operations",
                "Stack and Queue Implementation",
                "Binary Tree Traversal",
                "Graph Algorithms",
                "Sorting and Searching Algorithms"
            ]
        },
        {
            id: 2,
            name: "Database Management Laboratory",
            code: "CS-401L",
            objectives: [
                "Design and implement database schemas",
                "Write complex SQL queries",
                "Understand database optimization techniques"
            ],
            coMapping: [
                "CO1: Design database systems",
                "CO2: Implement SQL operations",
                "CO3: Optimize database performance"
            ],
            experiments: [
                "Database Design and Normalization",
                "DDL and DML Operations",
                "Complex Queries and Joins",
                "Stored Procedures and Functions",
                "Database Security and Backup",
                "Performance Tuning"
            ]
        }
    ],
    timetable: [
        { id: 1, day: "Monday", time: "9:00-11:00", course: "Data Structures Lab", batch: "CS-3A" },
        { id: 2, day: "Monday", time: "11:00-13:00", course: "Database Lab", batch: "CS-4A" },
        { id: 3, day: "Tuesday", time: "9:00-11:00", course: "Programming Lab", batch: "CS-2A" },
        { id: 4, day: "Tuesday", time: "11:00-13:00", course: "Web Technology Lab", batch: "CS-3B" },
        { id: 5, day: "Wednesday", time: "9:00-11:00", course: "Data Structures Lab", batch: "CS-3B" },
        { id: 6, day: "Wednesday", time: "11:00-13:00", course: "Database Lab", batch: "CS-4B" },
        { id: 7, day: "Thursday", time: "9:00-11:00", course: "Network Lab", batch: "CS-4A" },
        { id: 8, day: "Thursday", time: "11:00-13:00", course: "Software Engineering Lab", batch: "CS-4B" },
        { id: 9, day: "Friday", time: "9:00-11:00", course: "Programming Lab", batch: "CS-2B" },
        { id: 10, day: "Friday", time: "11:00-13:00", course: "Web Technology Lab", batch: "CS-3A" }
    ]
};

// Routes

// GET - Get all lab data
app.get('/api/lab-data', (req, res) => {
    try {
        res.json(labData);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch lab data' });
    }
});

// GET - Get institute vision and mission
app.get('/api/institute', (req, res) => {
    try {
        res.json(labData.institute);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch institute data' });
    }
});

// GET - Get lab information
app.get('/api/lab-info', (req, res) => {
    try {
        res.json(labData.lab);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch lab information' });
    }
});

// GET - Get equipment details
app.get('/api/equipment', (req, res) => {
    try {
        res.json(labData.equipment);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch equipment data' });
    }
});

// GET - Get all courses
app.get('/api/courses', (req, res) => {
    try {
        res.json(labData.courses);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch courses' });
    }
});

// GET - Get specific course by ID
app.get('/api/courses/:id', (req, res) => {
    try {
        const courseId = parseInt(req.params.id);
        const course = labData.courses.find(c => c.id === courseId);

        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }

        res.json(course);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch course' });
    }
});

// GET - Get laboratory timetable
app.get('/api/timetable', (req, res) => {
    try {
        res.json(labData.timetable);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch timetable' });
    }
});

// POST - Add new course (for learning purposes)
app.post('/api/courses', (req, res) => {
    try {
        const { name, code, objectives, coMapping, experiments } = req.body;

        // Simple validation
        if (!name || !code) {
            return res.status(400).json({ error: 'Name and code are required' });
        }

        const newCourse = {
            id: labData.courses.length + 1,
            name,
            code,
            objectives: objectives || [],
            coMapping: coMapping || [],
            experiments: experiments || []
        };

        labData.courses.push(newCourse);
        res.status(201).json(newCourse);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create course' });
    }
});

// PUT - Update lab information
app.put('/api/lab-info', (req, res) => {
    try {
        const updates = req.body;

        // Update lab data with provided fields
        Object.keys(updates).forEach(key => {
            if (labData.lab.hasOwnProperty(key)) {
                labData.lab[key] = updates[key];
            }
        });

        res.json(labData.lab);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update lab information' });
    }
});

// DELETE - Delete course by ID
app.delete('/api/courses/:id', (req, res) => {
    try {
        const courseId = parseInt(req.params.id);
        const courseIndex = labData.courses.findIndex(c => c.id === courseId);

        if (courseIndex === -1) {
            return res.status(404).json({ error: 'Course not found' });
        }

        const deletedCourse = labData.courses.splice(courseIndex, 1)[0];
        res.json({ message: 'Course deleted successfully', course: deletedCourse });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete course' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'CSE Lab API is running',
        timestamp: new Date().toISOString()
    });
});

// Handle 404 for API routes
app.use('/api/*', (req, res) => {
    res.status(404).json({ error: 'API endpoint not found' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📚 API endpoints available:`);
    console.log(`   GET  /api/lab-data - Get all lab data`);
    console.log(`   GET  /api/institute - Get institute vision/mission`);
    console.log(`   GET  /api/lab-info - Get lab information`);
    console.log(`   GET  /api/equipment - Get equipment details`);
    console.log(`   GET  /api/courses - Get all courses`);
    console.log(`   GET  /api/courses/:id - Get specific course`);
    console.log(`   GET  /api/timetable - Get lab timetable`);
    console.log(`   POST /api/courses - Add new course`);
    console.log(`   PUT  /api/lab-info - Update lab information`);
    console.log(`   DELETE /api/courses/:id - Delete course`);
    console.log(`   GET  /api/health - Health check`);
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

module.exports = app;