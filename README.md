# 🏋️‍♂️ Gym Membership Management System

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Oracle](https://img.shields.io/badge/Oracle-F80000?style=for-the-badge&logo=oracle&logoColor=white)](https://www.oracle.com/database/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://en.wikipedia.org/wiki/HTML5)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://en.wikipedia.org/wiki/CSS)

> A comprehensive, beginner-friendly **Database Management System (DBMS)** mini-project. Demonstrates a full 3-tier architecture connecting a web interface to an Oracle Database.

## ✨ Features

- **Member Management:** Add and view gym members in real-time.
- **Trainer Profiles:** Track gym trainers and their details.
- **Financial Tracking:** Calculate total revenue dynamically using SQL aggregations.
- **Clean UI:** Modern, lightweight frontend built with Vanilla JS, HTML, and CSS.
- **Robust Backend:** Node.js + Express.js API serving data directly from Oracle DB using the `oracledb` driver.

## Tech Stack
* **Database**: Oracle Database XE 11.2
* **Backend**: Node.js + Express
* **Frontend**: HTML, CSS, JavaScript (Vanilla, no frameworks)

---

## 📁 Folder Structure

```
DBMS/
│
├── database.sql       # Oracle DB table creation and sample data script
├── server.js          # Node.js Express backend server
├── package.json       # Node package configuration
│
└── public/            # Frontend static files
    ├── index.html     # Main HTML structure and UI
    ├── style.css      # Modern, clean styling 
    └── script.js      # Fetch API logic and DOM manipulation
```

---

## 🚀 Step-by-Step Execution Guide

### Step 1: Set up the Oracle Database
1. Open **SQL Command Line (SQL*Plus)** or SQL Developer.
2. Login to your Oracle Database (e.g., as `system`).
3. Run the complete contents of `database.sql` to create all tables (`Member`, `Membership`, `Trainer`, `Trainer_Assignment`, `Payment`) and insert sample data.

### Step 2: Configure the Environment Variables
1. Create a `.env` file in the root of your project directory.
2. Add the following contents to it:
   ```env
   DB_USER=SYSTEM
   DB_PASSWORD=your_oracle_password
   DB_CONNECT_STRING=localhost:1521/XE
   ```
3. Update the `DB_PASSWORD` (and `DB_USER` if needed) with your actual Oracle database credentials.

### Step 3: Install Dependencies
Open a command prompt in the `DBMS` folder and run:
```bash
npm install
```

### Step 4: Run the Application
Start the Node.js backend server:
```bash
node server.js
```
The server will now host frontend files as well as backend API endpoints.

### Step 5: Test the Application
Open your web browser and go to: **[http://localhost:3000](http://localhost:3000)**

You should see the unified single-page application where you can:
* **Add new members** into the Oracle DB.
* Click **View Members** to list existing database members.
* Click **View Trainers** to retrieve trainers.
* Click **Total Revenue** to retrieve an aggregated sum of total payments directly from the `Payment` table.