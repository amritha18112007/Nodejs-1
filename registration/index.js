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

const results = {
    name: validateName(user.name),
    email: validateEmail(user.email),
    password: validatePassword(user.password),
    phone: validatePhone(user.phone),
    website: validateWebsite(user.website),
    dateOfBirth: validateDateOfBirth(user.dateOfBirth),
    postalCode: validatePostalCode(user.postalCode)
};

for (const field in results) {
    console.log(`${field}: ${results[field]}`);
}

const isValid = Object.values(results).every(status => status);
console.log(isValid ? chalk.green.bold("Registration Successful") : chalk.red.bold("Registration Failed"));