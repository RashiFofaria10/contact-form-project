const form = document.getElementById("contactForm");

const responseMsg = document.getElementById("responseMsg");

const submitBtn = document.getElementById("submitBtn");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    submitBtn.innerText = "Submitting...";
    submitBtn.disabled = true;

    const formData = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        message: document.getElementById("message").value

    };

    try {

        const response = await fetch("https://contact-form-project-4su8.onrender.com/contact", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(formData)

        });

        const data = await response.json();

        responseMsg.style.color = "green";

        responseMsg.innerText = data.message;

        form.reset();

    } catch (error) {

        responseMsg.style.color = "red";

        responseMsg.innerText = "Something went wrong";

    }

    submitBtn.innerText = "Submit";

    submitBtn.disabled = false;

});
