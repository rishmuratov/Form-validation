const form = document.getElementById('form');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const password2 = document.getElementById('password2');

// Показать сообщение об ошибке ввода
function showError(input, message) {
    const formControl = input.parentElement;
    formControl.className = 'form-control error';
    const small = formControl.querySelector('small');
    small.innerText = message;
}

// План успеха
function showSuccess(input) {
    const formControl = input.parentElement;
    formControl.className = 'form-control success';
}

// Проверка email
function checkEmail(input) {
    const re = /\S+@\S+\.\S+/;
  if (re.test(input.value.trim())) {
      showSuccess(input);
  } else {
    showError(input, 'Адрес электронной почты недействителен');
  }
}

// Проверка обязательных полей
function checkRequired(inputArr) {
    inputArr.forEach(function(input) {
        if(input.value.trim() === '') {
            console.log(input.id);
            showError(input, `Повторите пароль`);
        } else {
            showSuccess(input);
        }
    });
}

// Check input length
function checkLength(input, min, max) {
    if(input.value.length < min) {
        showError(
            input,
             `Не менее ${min} символов`
            );
    } else if(input.value.length > max) {
        showError(
            input,
             `Не более ${max} символов`
            );
    } else {
        showSuccess(input);
    }
}

// Check passwords match
function checkPasswordsMatch(input1, input2) {
    if(input1.value !== input2.value) {
        showError(input2, 'Пароли не совпадают');
    }
}

// Get FieldName
function getFieldName(input) {
    return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}

// Event listeneres
form.addEventListener('submit', function(e) {
    e.preventDefault();
    

    checkRequired([username, email, password, password2]);
    checkLength(username, 3, 15);
    checkLength(password, 6, 25);
    checkEmail(email);
    checkPasswordsMatch(password, password2);
});
