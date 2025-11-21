
function hasMinLength(password, minLength = 8) {
    if (typeof password !== 'string') {
        throw new TypeError('password must be a string');
    }
    if (typeof minLength !== 'number' || minLength < 1) {
        throw new TypeError('minLength must be a positive number');
    }
    return password.length >= minLength;
}


function hasUpperCase(password) {
    if (typeof password !== 'string') {
        throw new TypeError('password must be a string');
    }
    return /[A-Z]/.test(password);
}


function hasNumber(password) {
    if (typeof password !== 'string') {
        throw new TypeError('password must be a string');
    }
    return /[0-9]/.test(password);
}


function hasSpecialChar(password) {
    if (typeof password !== 'string') {
        throw new TypeError('password must be a string');
    }
    return /[!@#$%^&*(),.?":{}|<>]/.test(password);
}


function getPasswordStrength(password) {
    if (typeof password !== 'string') {
        throw new TypeError('password must be a string');
    }

    let score = 0;

    if (hasMinLength(password, 8)) {
        score++;
    }
    if (hasMinLength(password, 12)) {
        score++;
    }
    if (hasUpperCase(password)) {
        score++;
    }
    if (hasNumber(password)) {
        score++;
    }
    if (hasSpecialChar(password)) {
        score++;
    }

    if (score <= 1) {
        return 'weak';
    }
    if (score === 2) {
        return 'medium';
    }
    if (score === 3 || score === 4) {
        return 'strong';
    }
    return 'very strong';
}


function validatePassword(password, options = {}) {
    if (typeof password !== 'string') {
        throw new TypeError('password must be a string');
    }

    const {
        minLength = 8,
        requireUpperCase = true,
        requireNumber = true,
        requireSpecialChar = true,
    } = options;

    const errors = [];

    if (!hasMinLength(password, minLength)) {
        errors.push(`Password must be at least ${minLength} characters long`);
    }
    if (requireUpperCase && !hasUpperCase(password)) {
        errors.push('Password must contain at least one uppercase letter');
    }
    if (requireNumber && !hasNumber(password)) {
        errors.push('Password must contain at least one number');
    }
    if (requireSpecialChar && !hasSpecialChar(password)) {
        errors.push('Password must contain at least one special character');
    }

    return {
        isValid: errors.length === 0,
        errors,
        strength: getPasswordStrength(password),
    };
}

module.exports = {
    hasMinLength,
    hasUpperCase,
    hasNumber,
    hasSpecialChar,
    getPasswordStrength,
    validatePassword,
};
