const form = document.getElementById('registrationForm');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    validateForm();
});

function validateForm() {

    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();
    const confirmPasswordValue = confirmPassword.value.trim();

    let isValid = true;

    if (usernameValue === '') {
        showError(username, 'Username is required');
        isValid = false;
    } else {
        showSuccess(username);
    }

    if (emailValue === '') {
        showError(email, 'Email is required');
        isValid = false;
    } 
    else if (!validateEmail(emailValue)) {
        showError(email, 'Enter a valid email');
        isValid = false;
    } 
    else {
        showSuccess(email);
    }

    if (passwordValue === '') {
        showError(password, 'Password is required');
        isValid = false;
    } 
    else if (passwordValue.length < 6) {
        showError(password, 'Password must be at least 6 characters');
        isValid = false;
    } 
    else {
        showSuccess(password);
    }

    if (confirmPasswordValue === '') {
        showError(confirmPassword, 'Confirm your password');
        isValid = false;
    } 
    else if (confirmPasswordValue !== passwordValue) {
        showError(confirmPassword, 'Passwords do not match');
        isValid = false;
    } 
    else {
        showSuccess(confirmPassword);
    }

    if (isValid) {
        alert("Registration Successful!");
        form.reset();
    }
}

function validateEmail(email) {
    const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return pattern.test(email);
}

function showError(input, message) {
    const formGroup = input.parentElement;
    const error = formGroup.querySelector('.error-message');

    error.innerText = message;
    formGroup.classList.add('error');
    formGroup.classList.remove('success');
}

function showSuccess(input) {
    const formGroup = input.parentElement;
    const error = formGroup.querySelector('.error-message');

    error.innerText = '';
    formGroup.classList.add('success');
    formGroup.classList.remove('error');
}