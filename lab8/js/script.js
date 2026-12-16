
// Contact Form Submission
document.getElementById("contactForm").addEventListener("submit",
    function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const response = document.getElementById("formResponse");

        response.innerHTML =
            '<div class="alert alert-success">' +
            'Thank you, ' + name +
            '! Your inquiry has been received successfully.' +
            '</div>';

        this.reset();
    }
);
