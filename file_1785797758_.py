import os
import subprocess
import pickle
import random
import hashlib
import mysql.connector
from flask import Flask, request, render_template_string
import jwt

app = Flask(__name__)
app.secret_key = "hardcoded_secret_key_123456"  # Hardcoded secret key

# SQL Injection vulnerability
@app.route('/users')
def get_user():
    username = request.args.get('username')
    conn = mysql.connector.connect(
        host="localhost",
        user="root",
        password="password123",  # Hardcoded credentials
        database="mydb"
    )
    cursor = conn.cursor()
    # Vulnerable to SQL injection
    query = "SELECT * FROM users WHERE username = '" + username + "'"
    cursor.execute(query)
    return str(cursor.fetchall())

# Command injection vulnerability
@app.route('/ping')
def ping():
    host = request.args.get('host')
    # Vulnerable to command injection
    output = subprocess.check_output("ping -c 1 " + host, shell=True)
    return output

# Insecure deserialization
@app.route('/deserialize')
def deserialize_data():
    data = request.args.get('data', '')
    # Vulnerable to insecure deserialization
    return pickle.loads(data.encode())

# Cross-site scripting (XSS)
@app.route('/template')
def template():
    name = request.args.get('name', '')
    # Vulnerable to XSS
    template = '<h1>Hello, ' + name + '!</h1>'
    return render_template_string(template)

# Path traversal
@app.route('/read_file')
def read_file():
    filename = request.args.get('filename')
    # Vulnerable to path traversal
    with open(filename, 'r') as f:
        content = f.read()
    return content

# Weak cryptography
def hash_password(password):
    # Weak hash algorithm (MD5)
    return hashlib.md5(password.encode()).hexdigest()

# JWT with none algorithm
@app.route('/auth')
def create_token():
    username = request.args.get('username')
    # Vulnerable to JWT none algorithm attack
    token = jwt.encode({'user': username}, app.secret_key, algorithm='none')
    return token

# Weak random number generation
@app.route('/reset_password')
def reset_password():
    # Weak random for security purposes
    reset_token = random.randint(1000, 9999)
    return f"Your password reset token is: {reset_token}"

# Using eval (code injection)
@app.route('/calculate')
def calculate():
    expr = request.args.get('expr')
    # Vulnerable to code injection
    result = eval(expr)
    return f"Result: {result}"

if __name__ == "__main__":
    app.run(debug=True)  # Debug mode in production
