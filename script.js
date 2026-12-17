// ===============================
// COPY CODE BUTTON
// ===============================

function copyCode(button) {

    const code = button.parentElement
        .querySelector("code")
        .innerText;

    navigator.clipboard.writeText(code)
        .then(() => {

            const oldText = button.innerText;

            button.innerText = "Copied!";

            setTimeout(() => {
                button.innerText = oldText;
            }, 1500);

        })
        .catch(() => {

            alert("Copy is not supported in this browser.");

        });
}



// ===============================
// SSH CONNECTION SIMULATOR
// ===============================

function simulateSSH() {

    const username =
        document.getElementById("username").value.trim();

    const server =
        document.getElementById("server").value.trim();

    const terminal =
        document.getElementById("simTerminal");


    if (username === "" || server === "") {

        terminal.innerHTML = `
            <p>Please enter a username and server address.</p>
        `;

        return;
    }


    terminal.innerHTML = `
        <p>${username}@client:~$ ssh ${username}@${server}</p>
        <p>Initializing secure connection...</p>
    `;


    setTimeout(() => {

        terminal.innerHTML += `
            <p>Authenticating user...</p>
        `;

    }, 800);


    setTimeout(() => {

        terminal.innerHTML += `
            <p>Establishing encrypted session...</p>
        `;

    }, 1600);


    setTimeout(() => {

        terminal.innerHTML += `
            <p class="success">
                ✓ Simulation successful
            </p>

            <p>
                This is an educational simulation.
                No real remote system was accessed.
            </p>
        `;

    }, 2400);
}



// ===============================
// QUIZ
// ===============================

function checkAnswer(button, correct) {

    const result =
        document.getElementById("quizResult");


    if (correct) {

        result.innerText =
            "✓ Correct! SSH provides secure remote communication.";

        result.style.color = "#1f9d45";

    } else {

        result.innerText =
            "✗ Not quite. Try another answer.";

        result.style.color = "#d44b35";
    }

}



// ===============================
// MOBILE MENU
// ===============================

function toggleMenu() {

    const nav = document.querySelector("nav");

    if (nav.style.display === "flex") {

        nav.style.display = "none";

    } else {

        nav.style.display = "flex";

        nav.style.position = "absolute";

        nav.style.top = "72px";

        nav.style.left = "0";

        nav.style.right = "0";

        nav.style.background = "#151c2c";

        nav.style.padding = "20px";

        nav.style.flexDirection = "column";
    }
}