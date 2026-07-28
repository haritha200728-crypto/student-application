CREATE DATABASE IF NOT EXISTS studentdb;

USE studentdb;

CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    department VARCHAR(100),
    roll_no VARCHAR(30),
    year VARCHAR(20),
    email VARCHAR(100),
    dob DATE
);