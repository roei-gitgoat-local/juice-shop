const { exec } = require('child_process');

// Issue: Using eval with unsanitized input can lead to arbitrary code execution.
function vulnerableEval(userInput) {
    return eval(userInput);
}

// Issue: Command Injection vulnerability by unsafely concatenating user input into shell commands.
function vulnerableExec(userInput) {
    exec("ls " + userInput, (error, stdout, stderr) => {
        if (error) {
            console.error();
            return;
        }
        console.log();
    });
}

// Issue: SQL Injection vulnerability due to unsafe query construction.
function vulnerableSQL(userInput) {
    const query = "SELECT * FROM users WHERE id = " + userInput;
    console.log("Executing query: " + query);
    // In practice, this query might be executed directly on a database.
}

// Issue: Cross-Site Scripting (XSS) vulnerability by inserting unsanitized input into innerHTML.
function vulnerableXSS(userInput) {
    document.getElementById("output").innerHTML = "User input: " + userInput;
}

// Sample calls with simulated user input
let userInput = process.argv[2] || "default";
console.log("Result of vulnerableEval:", vulnerableEval(userInput));
vulnerableExec(userInput);
vulnerableSQL(userInput);

// Note: The vulnerableXSS function is intended for a browser environment.
// In a Node.js setting, this call is just illustrative.
// vulnerableXSS(userInput);
