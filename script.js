const fields = {
    firstName: {
        regex: /^[A-ZА-ЯІЇЄ][a-zA-Zа-яА-ЯіІїЇєЄ]+$/,
        error: "Ім'я має починатися з великої літери та містити лише українські або англійські літери."
    },
    lastName: {
        regex: /^[A-ZА-ЯІЇЄ][a-zA-Zа-яА-ЯіІїЇєЄ]+$/,
        error: "Прізвище має починатися з великої літери та містити лише українські або англійські літери."
    },
    email: {
        regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        error: "Невірний формат e-mail."
    },
    password: {
        regex: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/,
        error: "Пароль не відповідає всім вимогам вище."
    }
};

const form = document.getElementById("loginForm");
const submitBtn = document.getElementById("submitBtn");
const passwordStrength = document.getElementById("passwordStrength");

// live validation
Object.keys(fields).forEach(id => {
    const input = document.getElementById(id);
    input.addEventListener("input", () => validateField(id));
});

function validateField(id) {
    const input = document.getElementById(id);
    const small = input.nextElementSibling;

    if (!fields[id].regex.test(input.value)) {
        input.classList.add("invalid");
        input.classList.remove("valid");
        small.textContent = fields[id].error;
        updateBadge(id, false);
    } else {
        input.classList.remove("invalid");
        input.classList.add("valid");
        small.textContent = "";
        updateBadge(id, true);
    }

    if (id === "password") {
        updatePasswordRules(input.value);
        updatePasswordStrength(input.value);
    }

    validateForm();
}

function updateBadge(id, isValid) {
    const badge = document.querySelector(`.badge[data-badge="${id}"]`);
    if (!badge) return;
    badge.classList.remove("badge-valid", "badge-invalid");
    if (isValid) {
        badge.classList.add("badge-valid");
    } else {
        badge.classList.add("badge-invalid");
    }
}

function updatePasswordRules(value) {
    const rules = {
        length: value.length >= 8,
        upper: /[A-Z]/.test(value),
        lower: /[a-z]/.test(value),
        digit: /\d/.test(value),
        special: /[\W_]/.test(value)
    };

    Object.keys(rules).forEach(rule => {
        const li = document.querySelector(`.password-rules li[data-rule="${rule}"]`);
        if (!li) return;
        li.classList.toggle("valid", rules[rule]);
        li.classList.toggle("invalid", !rules[rule]);
    });
}

function updatePasswordStrength(value) {
    passwordStrength.classList.remove("weak", "medium", "good");

    if (!value) {
        passwordStrength.textContent = "Надійність: —";
        return;
    }

    let score = 0;
    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[a-z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[\W_]/.test(value)) score++;

    if (score <= 2) {
        passwordStrength.textContent = "Надійність: слабкий";
        passwordStrength.classList.add("weak");
    } else if (score === 3 || score === 4) {
        passwordStrength.textContent = "Надійність: середній";
        passwordStrength.classList.add("medium");
    } else {
        passwordStrength.textContent = "Надійність: високий";
        passwordStrength.classList.add("good");
    }
}

function validateForm() {
    const allValid = Object.keys(fields).every(id =>
        fields[id].regex.test(document.getElementById(id).value)
    );
    submitBtn.disabled = !allValid;
}

document.getElementById("showPassword").addEventListener("change", e => {
    document.getElementById("password").type = e.target.checked ? "text" : "password";
});

form.addEventListener("submit", e => {
    e.preventDefault();
    if (submitBtn.disabled) return;

    const userData = {
        firstName: document.getElementById("firstName").value.trim(),
        lastName: document.getElementById("lastName").value.trim(),
        email: document.getElementById("email").value.trim()
    };

    alert(
        "Дані успішно відправлені!\n" +
        `Ім'я: ${userData.firstName}\n` +
        `Прізвище: ${userData.lastName}\n` +
        `Email: ${userData.email}`
    );

    console.log("Надіслані дані:", userData);
});
