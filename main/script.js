document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    // Empty field validation
    if (email == "" || password == "") {
        message.textContent = "Email and password are required.";
        message.style.color = "red";
        return;
    }

    // Email validation
    if (!email.includes("@")) {
        message.textContent = "Please enter a valid email address.";
        message.style.color = "red";
        return;
    }

    // Password validation
    if (password.length < 8) {
        message.textContent = "Password must be at least 8 characters.";
        message.style.color = "red";
        return;
    }

    message.textContent = "Validation successful.";
    message.style.color = "green";
});