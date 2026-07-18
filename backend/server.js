const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data for now - we'll replace with database later
const mockSchemes = [
  {
    id: 1,
    name: "Education Grant",
    description: "Financial assistance for children's education",
    eligibility: "All serving personnel",
    amount: "₹50,000 per year",
    category: "education"
  },
  {
    id: 2,
    name: "Medical Emergency Fund",
    description: "Emergency medical expenses coverage",
    eligibility: "Personnel and families",
    amount: "₹2,00,000",
    category: "medical"
  },
  {
    id: 3,
    name: "Housing Assistance",
    description: "Support for housing loans and accommodation",
    eligibility: "Serving personnel",
    amount: "₹15,00,000",
    category: "housing"
  }
];

const mockHospitals = [
  {
    id: 1,
    name: "Army Hospital Delhi",
    currentQueue: 15,
    avgWaitTime: "45 minutes",
    departments: ["General", "Cardiology", "Orthopedics"]
  },
  {
    id: 2,
    name: "Naval Hospital Mumbai",
    currentQueue: 8,
    avgWaitTime: "30 minutes",
    departments: ["General", "Pediatrics", "ENT"]
  }
];

// Routes
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

// Get all welfare schemes
app.get('/api/schemes', (req, res) => {
  res.json(mockSchemes);
});

// Get hospital queue info
app.get('/api/hospitals', (req, res) => {
  res.json(mockHospitals);
});

// Apply for scheme
app.post('/api/apply', (req, res) => {
  const { schemeId, applicantName, serviceNumber } = req.body;
  
  // Mock application process
  const applicationId = Math.floor(Math.random() * 10000);
  
  res.json({
    success: true,
    applicationId: applicationId,
    message: 'Application submitted successfully!',
    status: 'Under Review'
  });
});

// Join hospital queue
app.post('/api/join-queue', (req, res) => {
  const { hospitalId, department, patientName } = req.body;
  
  const queueNumber = Math.floor(Math.random() * 50) + 1;
  
  res.json({
    success: true,
    queueNumber: queueNumber,
    estimatedWait: "25 minutes",
    message: 'Added to queue successfully!'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});