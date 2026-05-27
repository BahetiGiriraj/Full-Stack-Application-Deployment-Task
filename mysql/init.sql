CREATE DATABASE IF NOT EXISTS loginapp;

USE loginapp;

CREATE TABLE IF NOT EXISTS users(
id INT AUTO_INCREMENT PRIMARY KEY,
username VARCHAR(50),
email VARCHAR(100),
password VARCHAR(100)
);

INSERT INTO users(username,email,password)
VALUES(
'admin',
'admin@gmail.com',
'123456'
);