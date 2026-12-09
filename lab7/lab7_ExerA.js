
// ======================================
// AUTOMATIC SLIDESHOW
// ======================================

let slideIndex = 0;

function showSlides() {

    let slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {

        slides[i].style.display = "none";

    }

    // Move to the next slide
    slideIndex++;

    // Return to the first slide
    if (slideIndex > slides.length) {

        slideIndex = 1;

    }

    // Display the current slide
    slides[slideIndex - 1].style.display = "block";

    // Change slide every 3 seconds
    setTimeout(showSlides, 3000);

}

// Start slideshow
showSlides();



// ======================================
// VOLUNTEER PROGRESS BAR
// ======================================

let progress = 0;

// Get HTML elements
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const bar = document.getElementById("bar");
const progressText = document.getElementById("progressText");
const progressContainer = document.getElementById("progressContainer");
const fullMessage = document.getElementById("fullMessage");


// Update progress bar
function updateProgress() {

    // Update progress width
    bar.style.width = progress + "%";

    // Display percentage
    progressText.textContent = progress + "% completed";

    // Update accessibility value
    progressContainer.setAttribute("aria-valuenow", progress);

    // Check registration progress
    if (progress >= 100) {

        fullMessage.textContent = "Registration full!";

        joinButton.disabled = true;

    } else {

        fullMessage.textContent = "";

        joinButton.disabled = false;

    }

}


// Join as Volunteer button
joinButton.addEventListener("click", function () {

    if (progress < 100) {

        progress += 10;

        updateProgress();

    }

});


// Reset button
resetButton.addEventListener("click", function () {

    progress = 0;

    updateProgress();

});



// ======================================
// FAQ COLLAPSIBLE SECTION
// ======================================

// Select all FAQ buttons
const buttons = document.querySelectorAll(".collapsible");

// Add click event to each FAQ button
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get the answer panel
        const panel = button.nextElementSibling;

        // Check whether the panel is open
        const isOpen =
            button.getAttribute("aria-expanded") === "true";

        // Open or close the selected answer
        panel.hidden = isOpen;

        button.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

    });

});
