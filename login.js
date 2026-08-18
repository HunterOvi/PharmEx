const { ipcRenderer } = require("electron");


/* =========================================================
   GET ELEMENTS
========================================================= */

const loginForm =
    document.getElementById("loginForm");

const usernameInput =
    document.getElementById("username");

const passwordInput =
    document.getElementById("password");

const rememberMe =
    document.getElementById("rememberMe");

const showPassword =
    document.getElementById("showPassword");

const loginError =
    document.getElementById("loginError");


/* =========================================================
   SHOW / HIDE PASSWORD
========================================================= */

showPassword.addEventListener(
    "click",
    function () {

        if (passwordInput.type === "password") {

            passwordInput.type = "text";

            showPassword.textContent = "Hide";

        } else {

            passwordInput.type = "password";

            showPassword.textContent = "Show";

        }

    }
);


/* =========================================================
   REMEMBER USERNAME
========================================================= */

const savedUsername =
    localStorage.getItem("pharmexUsername");


if (savedUsername) {

    usernameInput.value =
        savedUsername;

    rememberMe.checked = true;

}


/* =========================================================
   ERROR FUNCTIONS
========================================================= */

function showError(message) {

    loginError.textContent =
        message;

    loginError.style.display =
        "block";

}


function hideError() {

    loginError.textContent =
        "";

    loginError.style.display =
        "none";

}


/* =========================================================
   LOGIN
========================================================= */

loginForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();

        hideError();


        const username =
            usernameInput.value.trim();

        const password =
            passwordInput.value;


        /* Check username */

        if (!username) {

            showError(
                "Please enter your username."
            );

            usernameInput.focus();

            return;

        }


        /* Check password */

        if (!password) {

            showError(
                "Please enter your password."
            );

            passwordInput.focus();

            return;

        }


        /* Get button */

        const loginButton =
            document.querySelector(
                ".login-button"
            );


        const buttonText =
            loginButton.querySelector("span");


        /* Loading */

        loginButton.disabled =
            true;

        buttonText.textContent =
            "Signing in...";


        try {

            /* Send login request */

            const result =
                await ipcRenderer.invoke(
                    "login",
                    {
                        username: username,
                        password: password
                    }
                );


            /* Login failed */

            if (
                !result ||
                !result.success
            ) {

                showError(
                    result &&
                    result.message
                        ? result.message
                        : "Invalid username or password."
                );

                loginButton.disabled =
                    false;

                buttonText.textContent =
                    "Sign In";

                return;

            }


            /* =================================================
               SAVE LOGIN SESSION
            ================================================= */

            sessionStorage.setItem(
                "pharmexLoggedIn",
                "true"
            );


            sessionStorage.setItem(
                "pharmexUserId",
                String(result.user.id)
            );


            sessionStorage.setItem(
                "pharmexUsername",
                result.user.username
            );


            sessionStorage.setItem(
                "pharmexRole",
                result.user.role
            );


            /* =================================================
               REMEMBER ME
            ================================================= */

            if (rememberMe.checked) {

                localStorage.setItem(
                    "pharmexUsername",
                    username
                );

            } else {

                localStorage.removeItem(
                    "pharmexUsername"
                );

            }


            /* =================================================
               OPEN DASHBOARD
            ================================================= */

            window.location.href =
                "index.html";

        }
        catch (error) {

            console.error(
                "Login error:",
                error
            );


            showError(
                "Unable to connect to the data file."
            );


            loginButton.disabled =
                false;

            buttonText.textContent =
                "Sign In";

        }

    }
);