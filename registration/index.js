import chalk from 'chalk';
import { validateName, validateEmail, validatePassword, validatePhone, validateWebsite, validateDateOfBirth, validatePostalCode }
    from './validation.js';

const user = {
    name: "Arun Kumar",
    email: "arun@example.com",
    password: "Arun@123",
    phone: "9876543210",
    website: "https://example.com",
    dateOfBirth: "2005-08-15",
    postalCode: "600001"
};

const user1 = {
    name: "5468",
    email: "arun.example",
    password: "arun123",
    phone: "98076543210",
    website: "https://example.com",
    dateOfBirth: "2005-08-15",
    postalCode: "600001"
};

const results = {
    name: validateName(user.name),
    email: validateEmail(user.email),
    password: validatePassword(user.password),
    phone: validatePhone(user.phone),
    website: validateWebsite(user.website),
    dateOfBirth: validateDateOfBirth(user.dateOfBirth),
    postalCode: validatePostalCode(user.postalCode)
};
const results1 = {
    name: validateName(user1.name),
    email: validateEmail(user1.email),
    password: validatePassword(user1.password),
    phone: validatePhone(user1.phone),
    website: validateWebsite(user1.website),
    dateOfBirth: validateDateOfBirth(user1.dateOfBirth),
    postalCode: validatePostalCode(user1.postalCode)
};

console.log("Registration Validator\n");

for (const field in results) {
    console.log(chalk.cyan.bold(`${field} Validation Status: ${results[field] ? 
        chalk.green.bold(`${results[field]}`) : chalk.red.bold(`${results[field]}`)}\n`));
}

const isValid = Object.values(results).every(status => status);
console.log(isValid ? chalk.green.bold("Registration Successful\n") : chalk.red.bold("Registration Failed\n"));


for (const field in results1) {
    console.log(chalk.cyan.bold(`${field} Validation Status: ${results1[field] ? 
        chalk.green.bold(`${results1[field]}`) : chalk.red.bold(`${results1[field]}`)}\n`));
}

const isValid1 = Object.values(results1).every(status => status);
console.log(isValid1 ? chalk.green.bold("Registration Successful\n") : chalk.red.bold("Registration Failed\n"));