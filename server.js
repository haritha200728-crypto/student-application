const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Root@123",        
    database: "studentdb"
});

db.connect((err) => {
    if (err) {
        console.log("Database Connection Failed");
        console.log(err);
    } else {
        console.log("MySQL Connected Successfully");
    }
});

app.post("/students", (req, res) => {

    const { name, department, roll_no, year, email, dob } = req.body;

    const sql = `
        INSERT INTO students
        (name, department, roll_no, year, email, dob)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [name, department, roll_no, year, email, dob],
        (err, result) => {

            if (err) {
                console.log(err);
                res.status(500).send("Error Adding Student");
            } else {
                res.send("Student Added Successfully");
            }

        }
    );

});

app.get("/students", (req, res) => {

    const sql = "SELECT * FROM students ORDER BY id DESC";

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            res.status(500).send("Error Fetching Students");
        } else {
            res.json(result);
        }

    });

});

app.delete("/students/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM students WHERE id=?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            console.log(err);
            res.status(500).send("Delete Failed");
        } else {
            res.send("Student Deleted Successfully");
        }

    });

});

app.listen(3000, () => {

    console.log("Server Running");
    console.log("http://localhost:3000");

});