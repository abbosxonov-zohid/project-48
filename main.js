const form = document.getElementById("form")
const username = document.getElementById("username")
const email = document.getElementById("email")
const password = document.getElementById("password")

form.addEventListener("submit", (e) => {
    e.preventDefault()

    checkInput(username, username.value.trim() !== "", "Username required")
    checkInput(email, validateEmail(email.value), "Email not valid")
    checkInput(password, password.value.length >= 6, "Min 6 characters")
})

function checkInput(input, condition, message) {
    const small = input.nextElementSibling

    if (condition) {
        input.className = "success"
        small.style.display = "none"

    } else {
        input.className = "error"
        small.innerText = message
        small.style.display = "block"
    }
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

