const {
    hasMinLength,
    hasUpperCase,
    hasNumber,
    hasSpecialChar,
    getPasswordStrength,
    validatePassword,
} = require('../src/passwordValidator');

describe('Password Validator', () => {
    describe('hasMinLength', () => {
        test('returns true for password with minimum length', () => {
            expect(hasMinLength('password', 8)).toBe(true);
        });

        test('returns false for password shorter than minimum', () => {
            expect(hasMinLength('pass', 8)).toBe(false);
        });

        test('accepts custom minimum length', () => {
            expect(hasMinLength('pass', 4)).toBe(true);
        });

        test('throws error for non-string password', () => {
            expect(() => hasMinLength(123, 8)).toThrow('password must be a string');
        });

        test('throws error for invalid minLength', () => {
            expect(() => hasMinLength('password', 'invalid')).toThrow('minLength must be a positive number');
        });
    });

    describe('hasUpperCase', () => {
        test('returns true for password with uppercase', () => {
            expect(hasUpperCase('Password')).toBe(true);
        });

        test('returns false for password without uppercase', () => {
            expect(hasUpperCase('password')).toBe(false);
        });

        test('throws error for non-string password', () => {
            expect(() => hasUpperCase(123)).toThrow('password must be a string');
        });
    });

    describe('hasNumber', () => {
        test('returns true for password with number', () => {
            expect(hasNumber('password123')).toBe(true);
        });

        test('returns false for password without number', () => {
            expect(hasNumber('password')).toBe(false);
        });

        test('throws error for non-string password', () => {
            expect(() => hasNumber(null)).toThrow('password must be a string');
        });
    });

    describe('hasSpecialChar', () => {
        test('returns true for password with special character', () => {
            expect(hasSpecialChar('password!')).toBe(true);
            expect(hasSpecialChar('pass@word')).toBe(true);
        });

        test('returns false for password without special character', () => {
            expect(hasSpecialChar('password123')).toBe(false);
        });

        test('throws error for non-string password', () => {
            expect(() => hasSpecialChar([])).toThrow('password must be a string');
        });
    });

    describe('getPasswordStrength', () => {
        test('returns "weak" for simple password', () => {
            expect(getPasswordStrength('pass')).toBe('weak');
        });

        test('returns "medium" for password with some requirements', () => {
            expect(getPasswordStrength('passwordlong')).toBe('medium');
        });

        test('returns "strong" for password with most requirements', () => {
            expect(getPasswordStrength('Password123')).toBe('strong');
        });

        test('returns "very strong" for password with all requirements', () => {
            expect(getPasswordStrength('Password123!')).toBe('very strong');
        });

        test('throws error for non-string password', () => {
            expect(() => getPasswordStrength(undefined)).toThrow('password must be a string');
        });
    });

    describe('validatePassword', () => {
        test('validates strong password', () => {
            const result = validatePassword('Password123!');
            expect(result.isValid).toBe(true);
            expect(result.errors).toHaveLength(0);
            expect(result.strength).toBe('very strong');
        });

        test('rejects password without uppercase', () => {
            const result = validatePassword('password123!');
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Password must contain at least one uppercase letter');
        });

        test('rejects password without number', () => {
            const result = validatePassword('Password!');
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Password must contain at least one number');
        });

        test('rejects password without special character', () => {
            const result = validatePassword('Password123');
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Password must contain at least one special character');
        });

        test('rejects short password', () => {
            const result = validatePassword('Pass1!');
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Password must be at least 8 characters long');
        });

        test('accepts custom options', () => {
            const result = validatePassword('password', {
                minLength: 4,
                requireUpperCase: false,
                requireNumber: false,
                requireSpecialChar: false,
            });
            expect(result.isValid).toBe(true);
        });

        test('throws error for non-string password', () => {
            expect(() => validatePassword({})).toThrow('password must be a string');
        });
    });
});
