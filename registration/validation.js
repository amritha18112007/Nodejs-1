
const validator = require('validator');
const rules = {
    name: v => validator.isAlpha(v.replace(/\s/g, '')),
    email: v => validator.isEmail(v),
    password: v => validator.isStrongPassword(v),
    phone: v => validator.isMobilePhone(v, 'en-IN'),
    website: v => validator.isURL(v),
    dateOfBirth: v => validator.isDate(v, { format: 'YYYY-MM-DD' }),
    postalCode: v => validator.isPostalCode(v, 'IN')
};

export default function validateUser(user) {
    const results = {};
    for (const field of Object.keys(rules)) {
        results[field] = rules[field](user[field]);
    }
    return results;
}
