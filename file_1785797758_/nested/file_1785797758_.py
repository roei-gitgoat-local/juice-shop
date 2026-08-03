#!/usr/bin/env python3
import os
import subprocess
import sqlite3
import pickle

def insecure_eval(user_input):
    # Issue: Using eval with unsanitized input can lead to arbitrary code execution.
    return eval(user_input)

def insecure_exec(user_input):
    # Issue: Using exec with unsanitized input can lead to arbitrary code execution.
    exec(user_input)

def insecure_sqlite(user_input):
    # Issue: SQL Injection vulnerability due to string concatenation.
    conn = sqlite3.connect(":memory:")
    cursor = conn.cursor()
    query = "SELECT * FROM users WHERE id = " + user_input
    cursor.execute(query)
    results = cursor.fetchall()
    conn.close()
    return results

def insecure_subprocess(user_input):
    # Issue: Command injection vulnerability by constructing shell commands unsafely.
    command = "ls " + user_input
    subprocess.call(command, shell=True)

def insecure_pickle(user_input):
    # Issue: Untrusted pickle deserialization can lead to remote code execution.
    return pickle.loads(user_input)

if __name__ == "__main__":
    user_input = input("Enter input: ")
    print("Result of insecure_eval:", insecure_eval(user_input))
    insecure_exec(user_input)
    print("Result of insecure_sqlite:", insecure_sqlite(user_input))
    insecure_subprocess(user_input)
    print("Result of insecure_pickle:", insecure_pickle(user_input))
