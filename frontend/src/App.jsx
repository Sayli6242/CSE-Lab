import React, { useState, useEffect } from 'react';
import { Building2, User, MapPin, Monitor, Clock, TrendingUp, Settings, BookOpen, Target, Calendar } from 'lucide-react';

const LabWebsite = () => {
  // State to store lab data
  const [labData, setLabData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Sample data (in real app, this would come from your Node.js backend)
  const sampleLabData = {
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
        name: "Data Structures Laboratory",
        code: "CS-301L",
        objectives: [
          "Implement various data structures like arrays, linked lists, stacks, queues",
          "Understand algorithm complexity and optimization",
          "Develop problem-solving skills using programming"
        ],
        coMapping: ["CO1: Apply data structure concepts", "CO2: Analyze algorithm efficiency", "CO3: Design optimal solutions"],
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
        name: "Database Management Laboratory",
        code: "CS-401L",
        objectives: [
          "Design and implement database schemas",
          "Write complex SQL queries",
          "Understand database optimization techniques"
        ],
        coMapping: ["CO1: Design database systems", "CO2: Implement SQL operations", "CO3: Optimize database performance"],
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
      { day: "Monday", time: "9:00-11:00", course: "Data Structures Lab", batch: "CS-3A" },
      { day: "Monday", time: "11:00-13:00", course: "Database Lab", batch: "CS-4A" },
      { day: "Tuesday", time: "9:00-11:00", course: "Programming Lab", batch: "CS-2A" },
      { day: "Tuesday", time: "11:00-13:00", course: "Web Technology Lab", batch: "CS-3B" },
      { day: "Wednesday", time: "9:00-11:00", course: "Data Structures Lab", batch: "CS-3B" },
      { day: "Wednesday", time: "11:00-13:00", course: "Database Lab", batch: "CS-4B" },
      { day: "Thursday", time: "9:00-11:00", course: "Network Lab", batch: "CS-4A" },
      { day: "Thursday", time: "11:00-13:00", course: "Software Engineering Lab", batch: "CS-4B" },
      { day: "Friday", time: "9:00-11:00", course: "Programming Lab", batch: "CS-2B" },
      { day: "Friday", time: "11:00-13:00", course: "Web Technology Lab", batch: "CS-3A" }
    ]
  };

  // Simulate API call (replace with actual backend call)
  // In your React component, replace the sample data fetch with:
  useEffect(() => {
    const fetchLabData = async () => {
      try {
        const response = await fetch('/api/lab-data');
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await response.json();
        setLabData(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load lab data');
        setLoading(false);
      }
    };

    fetchLabData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Loading lab information...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-50">
        <div className="text-center">
          <p className="text-red-600 text-lg">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-4">
            <Building2 className="h-10 w-10 text-indigo-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{labData.lab.name}</h1>
              <p className="text-gray-600">Department of Computer Science & Engineering</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Vision & Mission */}
        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Target className="mr-3 text-indigo-600" />
            Vision & Mission
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-indigo-600 mb-3">Vision</h3>
              <p className="text-gray-700 leading-relaxed">{labData.institute.vision}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-indigo-600 mb-3">Mission</h3>
              <p className="text-gray-700 leading-relaxed">{labData.institute.mission}</p>
            </div>
          </div>
        </section>

        {/* Lab Information */}
        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Monitor className="mr-3 text-indigo-600" />
            Laboratory Information
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <User className="h-5 w-5 text-blue-600 mr-2" />
                <span className="font-medium text-gray-900">Lab Incharge</span>
              </div>
              <p className="text-lg text-blue-700">{labData.lab.incharge}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <MapPin className="h-5 w-5 text-green-600 mr-2" />
                <span className="font-medium text-gray-900">Room Number</span>
              </div>
              <p className="text-lg text-green-700">{labData.lab.roomNumber}</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <Building2 className="h-5 w-5 text-purple-600 mr-2" />
                <span className="font-medium text-gray-900">Area</span>
              </div>
              <p className="text-lg text-purple-700">{labData.lab.area}</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <Settings className="h-5 w-5 text-yellow-600 mr-2" />
                <span className="font-medium text-gray-900">Total Equipment</span>
              </div>
              <p className="text-lg text-yellow-700">{labData.lab.totalEquipments} units</p>
            </div>
            <div className="bg-indigo-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <Clock className="h-5 w-5 text-indigo-600 mr-2" />
                <span className="font-medium text-gray-900">Hours/Week</span>
              </div>
              <p className="text-lg text-indigo-700">{labData.lab.totalHoursEngaged} hours</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <TrendingUp className="h-5 w-5 text-red-600 mr-2" />
                <span className="font-medium text-gray-900">Utilization</span>
              </div>
              <p className="text-lg text-red-700">{labData.lab.utilization}%</p>
            </div>
          </div>
        </section>

        {/* Equipment Information */}
        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Settings className="mr-3 text-indigo-600" />
            Equipment Details
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">System Specifications</h3>
              <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{labData.equipment.specifications}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Major Equipment List</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {labData.equipment.majorEquipment.map((item, index) => (
                  <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Course Information */}
        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <BookOpen className="mr-3 text-indigo-600" />
            Course Information
          </h2>
          <div className="space-y-8">
            {labData.courses.map((course, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{course.name}</h3>
                <p className="text-indigo-600 font-medium mb-4">Course Code: {course.code}</p>

                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Course Objectives</h4>
                    <ul className="space-y-1">
                      {course.objectives.map((obj, idx) => (
                        <li key={idx} className="text-sm text-gray-700">• {obj}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">CO Mapping</h4>
                    <ul className="space-y-1">
                      {course.coMapping.map((co, idx) => (
                        <li key={idx} className="text-sm text-gray-700">• {co}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Experiments</h4>
                    <ul className="space-y-1">
                      {course.experiments.map((exp, idx) => (
                        <li key={idx} className="text-sm text-gray-700">• {exp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Laboratory Timetable */}
        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Calendar className="mr-3 text-indigo-600" />
            Laboratory Timetable
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-indigo-50">
                  <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">Day</th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">Time</th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">Course</th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">Batch</th>
                </tr>
              </thead>
              <tbody>
                {labData.timetable.map((slot, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="border border-gray-300 px-4 py-3 text-gray-700 font-medium">{slot.day}</td>
                    <td className="border border-gray-300 px-4 py-3 text-gray-700">{slot.time}</td>
                    <td className="border border-gray-300 px-4 py-3 text-gray-700">{slot.course}</td>
                    <td className="border border-gray-300 px-4 py-3 text-gray-700">{slot.batch}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-300">
            © 2024 Department of Computer Science & Engineering. All rights reserved.
          </p>
          <p className="text-gray-400 mt-2">
            Contact: {labData.lab.incharge} | Room: {labData.lab.roomNumber}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LabWebsite;