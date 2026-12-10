import validator from 'validator';

export function validateName(name) {
    return validator.isAlpha(name.replace(/\s/g, ''));
}

export function validateEmail(email) {
    return validator.isEmail(email);
}

export function validatePassword(password) {
    return validator.isStrongPassword(password);
}

export function validatePhone(phone) {
    return validator.isMobilePhone(phone, 'en-IN');
}

export function validateWebsite(website) {
    return validator.isURL(website);
}

export function validateDateOfBirth(dateOfBirth) {
    return validator.isDate(dateOfBirth, { format: 'YYYY-MM-DD' });
}

export function validatePostalCode(postalCode) {
    return validator.isPostalCode(postalCode, 'IN');
}