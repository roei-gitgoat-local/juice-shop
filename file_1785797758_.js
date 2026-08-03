const express = require('express');
const app = express();
const fs = require('fs');
const cp = require('child_process');
const crypto = require('crypto');
const mysql = require('mysql');
const jwt = require('jsonwebtoken');
const serialize = require('node-serialize');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Hardcoded credentials
const API_KEY = "api_key_012345";
const JWT_SECRET = "jwt_secret_key_012345";

// SQL Injection vulnerability
app.get('/users', (req, res) => {
    const userId = req.query.id;
    const connection = mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'db_password', // Hardcoded database password
        database: 'users_db'
    });
    
    // Vulnerable to SQL injection
    const query = "SELECT * FROM users WHERE id = " + userId;
    connection.query(query, (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(results);
        }
    });
});

// Command injection vulnerability
app.get('/execute', (req, res) => {
    const command = req.query.cmd;
    // Vulnerable to command injection
    cp.exec(command, (err, stdout, stderr) => {
        res.send(stdout);
    });
});

// Path traversal vulnerability
app.get('/read-file', (req, res) => {
    const filename = req.query.filename;
    // Vulnerable to path traversal
    fs.readFile(filename, 'utf8', (err, data) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.send(data);
        }
    });
});

// Insecure deserialization
app.post('/deserialize', (req, res) => {
    const data = req.body.data;
    // Vulnerable to insecure deserialization
    const deserialized = serialize.unserialize(data);
    res.json(deserialized);
});

// Cross-site scripting (XSS)
app.get('/profile', (req, res) => {
    const username = req.query.username;
    // Vulnerable to XSS
    res.send(`<div>Welcome, ${username}!</div>`);
});

// Weak encryption
function encryptData(data) {
    // Weak encryption (using DES)
    const cipher = crypto.createCipheriv('des', Buffer.from(API_KEY), Buffer.alloc(8, 0));
    let encrypted = cipher.update(data, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return encrypted;
}

// JWT with weak algorithm
app.post('/login', (req, res) => {
    const username = req.body.username;
    // JWT with weak algorithm (none)
    const token = jwt.sign({ user: username }, JWT_SECRET, { algorithm: 'none' });
    res.json({ token });
});

// Eval usage (code injection)
app.get('/calculate', (req, res) => {
    const expression = req.query.expr;
    // Vulnerable to code injection
    const result = eval(expression);
    res.send();
});

// Prototype pollution
app.post('/merge', (req, res) => {
    const data = {};
    // Vulnerable to prototype pollution
    const mergeObjects = (target, source) => {
        for (const key in source) {
            if (typeof source[key] === 'object') {
                if (!target[key]) {
                    target[key] = {};
                }
                mergeObjects(target[key], source[key]);
            } else {
                target[key] = source[key];
            }
        }
        return target;
    };
    
    mergeObjects(data, req.body);
    res.json(data);
});

// Regular Expression DoS (ReDoS)
app.post('/validate-email', (req, res) => {
    const email = req.body.email;
    // Vulnerable to ReDoS
    const emailRegex = /^([a-zA-Z0-9_\-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([a-zA-Z0-9\-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$/;
    res.json({ valid: emailRegex.test(email) });
});

// No CSRF protection
app.post('/transfer', (req, res) => {
    const { to, amount } = req.body;
    // Vulnerable to CSRF (no token validation)
    console.log();
    res.json({ success: true });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
