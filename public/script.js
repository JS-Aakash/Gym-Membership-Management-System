const API_BASE = 'http://localhost:3000/api';

const tableContainer = document.getElementById('tableContainer');
const resultTitle = document.getElementById('resultTitle');

async function fetchMembers() {
    resultTitle.innerText = "Members List";
    tableContainer.innerHTML = "<p>Loading members...</p>";
    
    try {
        const response = await fetch(`${API_BASE}/members`);
        const data = await response.json();
        
        if (data.error) {
            tableContainer.innerHTML = `<p style="color:red">Error: ${data.error}</p>`;
            return;
        }

        if (data.length === 0) {
            tableContainer.innerHTML = "<p>No members found in database.</p>";
            return;
        }

        let html = `
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Membership Plan</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        data.forEach(row => {
            html += `
                <tr>
                    <td>${row.MEMBER_ID}</td>
                    <td>${row.FIRST_NAME}</td>
                    <td>${row.LAST_NAME}</td>
                    <td>${row.EMAIL}</td>
                    <td>${row.PLAN_NAME || 'None'}</td>
                </tr>
            `;
        });
        
        html += `</tbody></table>`;
        tableContainer.innerHTML = html;
        
    } catch (err) {
        tableContainer.innerHTML = `<p style="color:red">Failed to connect to backend server. Make sure node server.js is running.</p>`;
    }
}

async function fetchTrainers() {
    resultTitle.innerText = "Trainers List";
    tableContainer.innerHTML = "<p>Loading trainers...</p>";
    
    try {
        const response = await fetch(`${API_BASE}/trainers`);
        const data = await response.json();
        
        if (data.error) {
            tableContainer.innerHTML = `<p style="color:red">Error: ${data.error}</p>`;
            return;
        }

        if (data.length === 0) {
            tableContainer.innerHTML = "<p>No trainers found in database.</p>";
            return;
        }

        let html = `
            <table>
                <thead>
                    <tr>
                        <th>Trainer ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Specialization</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        data.forEach(row => {
            html += `
                <tr>
                    <td>${row.TRAINER_ID}</td>
                    <td>${row.FIRST_NAME}</td>
                    <td>${row.LAST_NAME}</td>
                    <td>${row.SPECIALIZATION}</td>
                </tr>
            `;
        });
        
        html += `</tbody></table>`;
        tableContainer.innerHTML = html;
        
    } catch (err) {
        tableContainer.innerHTML = `<p style="color:red">Failed to connect to backend server. Make sure node server.js is running.</p>`;
    }
}

async function fetchRevenue() {
    resultTitle.innerText = "Financial Report";
    tableContainer.innerHTML = "<p>Calculating total revenue...</p>";
    
    try {
        const response = await fetch(`${API_BASE}/payments/revenue`);
        const data = await response.json();
        
        if (data.error) {
            tableContainer.innerHTML = `<p style="color:red">Error: ${data.error}</p>`;
            return;
        }

        const revenue = data.TOTAL_REVENUE || 0;
        
        tableContainer.innerHTML = `
            <div class="revenue-card">
                <h3>Total Lifetime Revenue</h3>
                <p>$${revenue.toLocaleString()}</p>
            </div>
        `;
        
    } catch (err) {
        tableContainer.innerHTML = `<p style="color:red">Failed to connect to backend server.</p>`;
    }
}

// Handle Add Member Form Submit
document.getElementById('addMemberForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const memberId = document.getElementById('memberId').value;
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const membershipId = document.getElementById('membershipId').value;
    
    const formMessage = document.getElementById('formMessage');
    formMessage.innerText = "Submitting...";
    formMessage.style.color = "#333";
    
    try {
        const response = await fetch(`${API_BASE}/members`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                memberId,
                firstName,
                lastName,
                email,
                membershipId
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            formMessage.innerText = "Member added successfully!";
            formMessage.style.color = "var(--secondary)";
            document.getElementById('addMemberForm').reset();
            
            // Re-fetch members to show the user the update
            fetchMembers();
        } else {
            formMessage.innerText = `Error: ${data.error}`;
            formMessage.style.color = "#e74c3c";
        }
        
    } catch (err) {
        formMessage.innerText = "Failed to submit. Check if the backend is running.";
        formMessage.style.color = "#e74c3c";
    }
});

async function fetchAssignments() {
    resultTitle.innerText = "Trainer Assignments";
    tableContainer.innerHTML = "<p>Loading assignments...</p>";
    
    try {
        const response = await fetch(`${API_BASE}/assignments`);
        const data = await response.json();
        
        if (data.error) {
            tableContainer.innerHTML = `<p style="color:red">Error: ${data.error}</p>`;
            return;
        }

        if (data.length === 0) {
            tableContainer.innerHTML = "<p>No assignments found in database.</p>";
            return;
        }

        let html = `
            <table>
                <thead>
                    <tr>
                        <th>Assgn ID</th>
                        <th>Member Name</th>
                        <th>Trainer Name</th>
                        <th>Date Assigned</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        data.forEach(row => {
            const dDate = new Date(row.ASSIGNMENT_DATE).toLocaleDateString();
            html += `
                <tr>
                    <td>${row.ASSIGNMENT_ID}</td>
                    <td>${row.MEMBER_NAME}</td>
                    <td>${row.TRAINER_NAME}</td>
                    <td>${dDate}</td>
                </tr>
            `;
        });
        
        html += `</tbody></table>`;
        tableContainer.innerHTML = html;
        
    } catch (err) {
        tableContainer.innerHTML = `<p style="color:red">Failed to connect to backend server.</p>`;
    }
}

async function fetchPayments() {
    resultTitle.innerText = "Payment History";
    tableContainer.innerHTML = "<p>Loading payments...</p>";
    
    try {
        const response = await fetch(`${API_BASE}/payments`);
        const data = await response.json();
        
        if (data.error) {
            tableContainer.innerHTML = `<p style="color:red">Error: ${data.error}</p>`;
            return;
        }

        if (data.length === 0) {
            tableContainer.innerHTML = "<p>No payments found.</p>";
            return;
        }

        let html = `
            <table>
                <thead>
                    <tr>
                        <th>Pay ID</th>
                        <th>Member Name</th>
                        <th>Amount</th>
                        <th>Date</th>
                        <th>Method</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        data.forEach(row => {
            const dDate = new Date(row.PAYMENT_DATE).toLocaleDateString();
            html += `
                <tr>
                    <td>${row.PAYMENT_ID}</td>
                    <td>${row.MEMBER_NAME}</td>
                    <td>$${row.AMOUNT}</td>
                    <td>${dDate}</td>
                    <td>${row.PAYMENT_METHOD}</td>
                </tr>
            `;
        });
        
        html += `</tbody></table>`;
        tableContainer.innerHTML = html;
        
    } catch (err) {
        tableContainer.innerHTML = `<p style="color:red">Failed to connect to backend server.</p>`;
    }
}

document.getElementById('assignForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const assignmentId = document.getElementById('assignId').value;
    const memberId = document.getElementById('assignMemberId').value;
    const trainerId = document.getElementById('assignTrainerId').value;
    
    const msg = document.getElementById('assignMessage');
    msg.innerText = "Assigning...";
    msg.style.color = "#333";
    
    try {
        const response = await fetch(`${API_BASE}/assignments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ assignmentId, memberId, trainerId })
        });
        const data = await response.json();
        
        if (response.ok) {
            msg.innerText = "Trainer assigned!";
            msg.style.color = "var(--secondary)";
            document.getElementById('assignForm').reset();
            fetchAssignments();
        } else {
            msg.innerText = `Error: ${data.error}`;
            msg.style.color = "#e74c3c";
        }
    } catch (err) {
        msg.innerText = "Failed to submit.";
        msg.style.color = "#e74c3c";
    }
});

document.getElementById('addPaymentForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const paymentId = document.getElementById('payId').value;
    const memberId = document.getElementById('payMemberId').value;
    const amount = document.getElementById('payAmount').value;
    const method = document.getElementById('payMethod').value;
    
    const msg = document.getElementById('payMessage');
    msg.innerText = "Recording...";
    msg.style.color = "#333";
    
    try {
        const response = await fetch(`${API_BASE}/payments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ paymentId, memberId, amount, method })
        });
        const data = await response.json();
        
        if (response.ok) {
            msg.innerText = "Payment recorded!";
            msg.style.color = "var(--secondary)";
            document.getElementById('addPaymentForm').reset();
            fetchPayments();
        } else {
            msg.innerText = `Error: ${data.error}`;
            msg.style.color = "#e74c3c";
        }
    } catch (err) {
        msg.innerText = "Failed to submit.";
        msg.style.color = "#e74c3c";
    }
});
