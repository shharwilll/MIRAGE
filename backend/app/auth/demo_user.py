# backend/app/auth/demo_user.py

# The password hash is precomputed for "Mirage@2026" using bcrypt.
# The raw password is never stored in plaintext in the codebase.
DEMO_USER = {
    "name": "Sharwil Bhujbal",
    "email": "sharwil@mirage.local",
    "password_hash": "$2b$12$xyU1pOt10rDl5a90mELdSOWruwrDo9F9UGjR1DgXhKl7EdPJejZFa",
    "academic_detail": "Third Year Student, School of Computing",
    "institution": "MIT ADT University"
}
