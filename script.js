// - PASSWORD SHOW/HIDE -

const eye = document.querySelector(".eye");
const eyeIcon = document.querySelector(".eye i");
const password = document.getElementById("password");

eye.addEventListener("click", () => {

    if(password.type === "password"){

        password.type = "text";

        eyeIcon.classList.remove("fa-eye");
        eyeIcon.classList.add("fa-eye-slash");

    }
    else{

        password.type = "password";

        eyeIcon.classList.remove("fa-eye-slash");
        eyeIcon.classList.add("fa-eye");

    }

});



// - HEART BUTTON -

const heart = document.getElementById("heart");
const heartsContainer = document.querySelector(".hearts-container");

heart.addEventListener("click", () => {

    // Heart grows
    heart.style.transform = "scale(1.2)";

    setTimeout(() => {

        heart.style.transform = "scale(1)";

    }, 200);

    // Create floating hearts
    for(let i = 0; i < 8; i++){

        let floatingHeart = document.createElement("div");

        floatingHeart.innerHTML = "❤️";

        floatingHeart.classList.add("floating-heart");

        floatingHeart.style.left =
            Math.random() * window.innerWidth + "px";

        floatingHeart.style.fontSize =
            Math.random() * 20 + 20 + "px";

        floatingHeart.style.animationDuration =
            Math.random() * 2 + 2 + "s";

        heartsContainer.appendChild(floatingHeart);

        setTimeout(() => {

            floatingHeart.remove();

        }, 4000);

    }

});



// - LAUGH EMOJI -

const laughEmoji = document.querySelector(".laugh");

laughEmoji.addEventListener("click", () => {

    laughEmoji.style.transform = "scale(1.4) rotate(20deg)";

    setTimeout(() => {

        laughEmoji.style.transform = "scale(1)";

    }, 300);

});



// - LOGIN VALIDATION -

const loginBtn = document.querySelector(".login-btn");

loginBtn.addEventListener("click", () => {

    const email =
        document.querySelector('input[type="text"]').value;

    const passwordValue =
        document.getElementById("password").value;

    if(email === "" || passwordValue === ""){

        alert("Please enter your email and password.");

    }
    else{

        alert("Login successful!");

    }

});