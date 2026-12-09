
// ======================================
// KAMPUSFIT MEMBERSHIP FORM
// ======================================

// Get all required form fields
const membershipForm = document.getElementById("membershipForm");

const formFields = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

// Get progress bar elements
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const progressMessage = document.getElementById("progressMessage");
const progressContainer = document.getElementById("progressContainer");
const formMessage = document.getElementById("formMessage");


// ======================================
// UPDATE PROGRESS BAR
// ======================================

function updateProgress() {

    let completedFields = 0;

    // Count the fields that have been filled in
    formFields.forEach(function(field) {

        if (field.value.trim() !== "") {

            completedFields++;

        }

    });

    // Each completed field contributes 25%
    let percentage = completedFields * 25;

    // Update progress bar width
    progressBar.style.width = percentage + "%";

    // Display percentage
    progressText.textContent = percentage + "% completed";

    // Update progress bar accessibility value
    progressContainer.setAttribute(
        "aria-valuenow",
        percentage
    );

    // Display message when all fields are completed
    if (percentage === 100) {

        progressMessage.textContent = "Ready to submit!";

    } else {

        progressMessage.textContent = "";

    }

}


// ======================================
// DETECT FIELD CHANGES
// ======================================

// Update progress when users type or select an option
formFields.forEach(function(field) {

    field.addEventListener("input", updateProgress);

    field.addEventListener("change", updateProgress);

});


// ======================================
// FORM SUBMISSION
// ======================================

membershipForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Check whether all required fields are valid
    if (!membershipForm.checkValidity()) {

        membershipForm.reportValidity();

        return;

    }

    // Display successful completion message
    formMessage.textContent =
        "Thank you! Your membership form is complete.";

    formMessage.style.color = "#176b45";

});
