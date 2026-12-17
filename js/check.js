const phoneInput = document.getElementById('phone');

phoneInput.addEventListener('input', function () {

    let digits = this.value.replace(/\D/g, '');

    if (digits.startsWith('7') || digits.startsWith('8')) {
        digits = digits.slice(1);
    }
    digits = digits.slice(0, 10);

    let formatted = '+7';

    if (digits.length > 0) {
        formatted += ' (' + digits.slice(0, 3);
    }

    if (digits.length >= 4) {
        formatted += ') ' + digits.slice(3, 6);
    }

    if (digits.length >= 7) {
        formatted += '-' + digits.slice(6, 8);
    }

    if (digits.length >= 9) {
        formatted += '-' + digits.slice(8, 10);
    }

    this.value = formatted;
});

phoneInput.setCustomValidity('Введите полный номер телефона');

phoneInput.addEventListener('input', function () {

    const digits = this.value.replace(/\D/g, '');

    this.setCustomValidity(
        digits.length === 11 && digits.startsWith('7')
            ? ''
            : 'Введите полный номер телефона'
    );

});

const dateInput = document.getElementById('date');

dateInput.addEventListener('input', function () {
    let value = this.value.replace(/\D/g, '').slice(0, 8);

    if (value.length >= 5) {
        value = value.slice(0, 2) + '.' +
                value.slice(2, 4) + '.' +
                value.slice(4);
    } else if (value.length >= 3) {
        value = value.slice(0, 2) + '.' +
                value.slice(2);
    }

    this.value = value;
});

const timeInput = document.getElementById('time');

timeInput.addEventListener('input', function () {
    let value = this.value.replace(/\D/g, '').slice(0, 4);

    if (value.length >= 3) {
        value = value.slice(0, 2) + ':' +
                value.slice(2);
    }

    this.value = value;
});

['surname', 'name', 'patronymic'].forEach(id => {
    const input = document.getElementById(id);

    input.addEventListener('input', function () {
        this.value = this.value.replace(
            /[^А-Яа-яЁёA-Za-z -]/g, ''
        );
    });
});

dateInput.addEventListener('change', function () {
    const match = this.value.match(
        /^(\d{2})\.(\d{2})\.(\d{4})$/
    );

    if (!match) return;

    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);

    const date = new Date(year, month - 1, day);

    const isValid =
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day;

    this.setCustomValidity(
        isValid ? '' : 'Введите существующую дату'
    );
});


const paymentForm = document.querySelector('.payment-form');
const paymentSuccess = document.getElementById('paymentSuccess');

paymentForm.addEventListener('submit', function (event) {

    event.preventDefault();

    if (!paymentForm.checkValidity()) {
        paymentForm.reportValidity();
        return;
    }

    paymentSuccess.classList.add('active');

    document.body.style.overflow = 'hidden';

});

paymentSuccess.addEventListener('click', function () {

    paymentSuccess.classList.remove('active');

    window.location.href = 'index.html';

});