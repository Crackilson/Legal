document.addEventListener('DOMContentLoaded', () => {
    const caseForm = document.getElementById('caseForm');
    const caseTableBody = document.getElementById('caseTableBody');
    
    // Initial Sample Data
    let cases = [
        { id: 'LAW-101', client: 'John Doe', type: 'Civil', status: 'In Progress' },
        { id: 'LAW-102', client: 'Jane Smith', type: 'Corporate', status: 'Pending' }
    ];

    // Function to render the table
    const renderTable = () => {
        caseTableBody.innerHTML = '';
        cases.forEach((item) => {
            const row = `
                <tr>
                    <td>${item.id}</td>
                    <td>${item.client}</td>
                    <td>${item.type}</td>
                    <td><span class="badge ${item.status === 'Pending' ? 'bg-warning' : 'bg-primary'}">${item.status}</span></td>
                    <td><button class="btn btn-sm btn-outline-secondary">View</button></td>
                </tr>
            `;
            caseTableBody.innerHTML += row;
        });
        document.getElementById('activeCount').innerText = cases.length;
    };

    // Handle Form Submission
    caseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newCase = {
            id: 'LAW-' + Math.floor(Math.random() * 900 + 100),
            client: document.getElementById('clientName').value,
            type: document.getElementById('caseType').value,
            status: 'In Progress'
        };

        cases.push(newCase);
        renderTable();
        
        // Close modal and reset form
        const modalElement = document.getElementById('addCaseModal');
        const modal = bootstrap.Modal.getInstance(modalElement);
        modal.hide();
        caseForm.reset();
    });

    renderTable();
});

const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Allows your frontend to communicate with this server
app.use(express.json()); // Parses incoming JSON data

// In-memory "Database" (Replace with MongoDB or MySQL for production)
let cases = [
    { id: 'LAW-101', client: 'John Doe', type: 'Civil', status: 'In Progress' },
    { id: 'LAW-102', client: 'Jane Smith', type: 'Corporate', status: 'Pending' }
];

// GET: Retrieve all cases
app.get('/api/cases', (req, res) => {
    res.json(cases);
});

// POST: Add a new legal case
app.post('/api/cases', (req, res) => {
    const newCase = {
        id: `LAW-${Math.floor(100 + Math.random() * 900)}`,
        client: req.body.client,
        type: req.body.type,
        status: 'In Progress'
    };
    
    cases.push(newCase);
    res.status(201).json(newCase);
});

app.listen(PORT, () => {
    console.log(`Legal System Backend running at http://localhost:${PORT}`);
});
const API_URL = 'http://localhost:3000/api/cases';

// 1. Fetch cases from the Backend
async function fetchCases() {
    const response = await fetch(API_URL);
    const data = await response.json();
    renderTable(data);
}

// 2. Send a new case to the Backend
async function saveCase(client, type) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ client, type })
    });
    
    if (response.ok) {
        fetchCases(); // Refresh table after saving
    }
}

// Update your form listener
document.getElementById('caseForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const client = document.getElementById('clientName').value;
    const type = document.getElementById('caseType').value;
    
    saveCase(client, type);
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('addCaseModal'));
    modal.hide();
});

// Load data on start
fetchCases();
