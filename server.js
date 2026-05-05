require('dotenv').config();
const express = require('express');
const oracledb = require('oracledb');
const cors = require('cors');

try {
  oracledb.initOracleClient();
} catch (err) {
  console.error(err);
  process.exit(1);
}

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public')); 

const dbConfig = {
  user: process.env.DB_USER,     
  password: process.env.DB_PASSWORD,
  connectString: process.env.DB_CONNECT_STRING || 'localhost:1521/XE' 
};

app.get('/api/members', async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getConnection(dbConfig);
        const result = await connection.execute(
            `SELECT m.Member_ID, m.First_Name, m.Last_Name, m.Email, p.Plan_Name 
             FROM Member m 
             LEFT JOIN Membership p ON m.Membership_ID = p.Membership_ID
             ORDER BY m.Member_ID`,
            [],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
});

app.post('/api/members', async (req, res) => {
    const { memberId, firstName, lastName, email, membershipId } = req.body;
    let connection;
    try {
        connection = await oracledb.getConnection(dbConfig);
        await connection.execute(
            `INSERT INTO Member (Member_ID, First_Name, Last_Name, Email, Membership_ID) 
             VALUES (:memberId, :firstName, :lastName, :email, :membershipId)`,
            {
                memberId: parseInt(memberId),
                firstName: firstName,
                lastName: lastName,
                email: email,
                membershipId: parseInt(membershipId)
            },
            { autoCommit: true }
        );
        res.json({ message: 'Member added successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error. Make sure the Member ID is unique.' });
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
});

app.get('/api/trainers', async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getConnection(dbConfig);
        const result = await connection.execute(
            `SELECT Trainer_ID, First_Name, Last_Name, Specialization FROM Trainer ORDER BY Trainer_ID`,
            [],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
});

app.get('/api/payments/revenue', async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getConnection(dbConfig);
        const result = await connection.execute(
            `SELECT SUM(Amount) as TOTAL_REVENUE FROM Payment`,
            [],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
});

app.get('/api/assignments', async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getConnection(dbConfig);
        const result = await connection.execute(
            `SELECT a.Assignment_ID, m.First_Name || ' ' || m.Last_Name AS Member_Name,
                    t.First_Name || ' ' || t.Last_Name AS Trainer_Name, a.Assignment_Date
             FROM Trainer_Assignment a
             JOIN Member m ON a.Member_ID = m.Member_ID
             JOIN Trainer t ON a.Trainer_ID = t.Trainer_ID
             ORDER BY a.Assignment_ID`,
            [],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    } finally {
        if (connection) {
            try { await connection.close(); } catch (err) { console.error(err); }
        }
    }
});

app.post('/api/assignments', async (req, res) => {
    const { assignmentId, memberId, trainerId } = req.body;
    let connection;
    try {
        connection = await oracledb.getConnection(dbConfig);
        await connection.execute(
            `INSERT INTO Trainer_Assignment (Assignment_ID, Member_ID, Trainer_ID) 
             VALUES (:assignmentId, :memberId, :trainerId)`,
            {
                assignmentId: parseInt(assignmentId),
                memberId: parseInt(memberId),
                trainerId: parseInt(trainerId)
            },
            { autoCommit: true }
        );
        res.json({ message: 'Trainer assigned successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error (Make sure ID is unique and Foreign Keys exist)' });
    } finally {
        if (connection) {
            try { await connection.close(); } catch (err) { console.error(err); }
        }
    }
});

app.get('/api/payments', async (req, res) => {
    let connection;
    try {
        connection = await oracledb.getConnection(dbConfig);
        const result = await connection.execute(
            `SELECT p.Payment_ID, m.First_Name || ' ' || m.Last_Name AS Member_Name,
                    p.Amount, p.Payment_Date, p.Payment_Method
             FROM Payment p
             JOIN Member m ON p.Member_ID = m.Member_ID
             ORDER BY p.Payment_ID DESC`,
            [],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    } finally {
        if (connection) {
            try { await connection.close(); } catch (err) { console.error(err); }
        }
    }
});

app.post('/api/payments', async (req, res) => {
    const { paymentId, memberId, amount, method } = req.body;
    let connection;
    try {
        connection = await oracledb.getConnection(dbConfig);
        await connection.execute(
            `INSERT INTO Payment (Payment_ID, Member_ID, Amount, Payment_Method) 
             VALUES (:paymentId, :memberId, :amount, :method)`,
            {
                paymentId: parseInt(paymentId),
                memberId: parseInt(memberId),
                amount: parseInt(amount),
                method: method
            },
            { autoCommit: true }
        );
        res.json({ message: 'Payment recorded successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error (Make sure ID is unique and Member exists)' });
    } finally {
        if (connection) {
            try { await connection.close(); } catch (err) { console.error(err); }
        }
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
