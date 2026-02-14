function register(e) {
    e.preventDefault();

    const user = {
        email: email.value,
        username: username.value,
        password: password.value,
        developer_id: "dev_" + Date.now()
    };

    localStorage.setItem("user", JSON.stringify(user));
    alert("Register success!");
    location.href = "index.html";
}

function login(e) {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return alert("No account found");

    if (email.value === user.email && password.value === user.password) {
        localStorage.setItem("loggedIn", "true");
        location.href = "dashboard.html";
    } else {
        alert("Wrong email or password");
    }
}

function logout() {
    localStorage.removeItem("loggedIn");
    location.href = "index.html";
}

function protect() {
    if (!localStorage.getItem("loggedIn")) {
        location.href = "index.html";
    }
}