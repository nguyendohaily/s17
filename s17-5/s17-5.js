let loginForm = document.querySelector('#loginForm');
let usernameInput = document.querySelector('#username');
let passwordInput = document.querySelector('#password');

const CORRECT_USERNAME = 'huanrose@gmail.com';
const CORRECT_PASSWORD = '123456';

loginForm.onsubmit = function (event) {
    event.preventDefault();

    let usernameValue = usernameInput.value.trim();
    let passwordValue = passwordInput.value.trim();

    if (usernameValue === CORRECT_USERNAME && passwordValue === CORRECT_PASSWORD) {
        alert('Đăng nhập thành công');
    } else {
        alert('Đăng nhập thất bại');
    }
};