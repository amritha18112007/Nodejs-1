const validateUser = require('./validation');
const chalk = require('chalk');
const user = {
    name: "Arun Kumar",
    email: "arun@example.com",
    password: "Arun@123",
    phone: "9876543210",
    website: "https://example.com",
    dateOfBirth: "2005-08-15",
    postalCode: "600001"
};

const results = validateUser(user);
for (const field in results) {
    console.log(`${field}: ${results[field]}`);
}
const isValid = Object.values(results).every(status => status);
console.log(isValid ? chalk.green.bold("Registration Successful") : chalk.red.bold("Registration Failed"));
