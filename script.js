
//--------------FORM VALIDATION AND POP-UP-----------------


//--------------ELEMENTS-----------------------------------

const form = document.getElementById("contact_form");
const email = document.getElementById("email");
const confirmEmail = document.getElementById("confirm_email");
const projectDateInput = document.getElementById("project_date");


//--------------VALIDATION WHILE USER TYPES-----------------------------------

// Validate email format while typing
email.addEventListener("input", validateEmail);

// Validate matching emails while typing
confirmEmail.addEventListener("input", checkMatchingEmails);

// Validate project date while selecting
projectDateInput.addEventListener("input", checkDate);


//-----------------SUBMIT FORM HANDLER-----------------------------------

form.addEventListener("submit", function (event) {

    // If any validation fails, prevent submission
    if (
        !validateForm() ||
        !validateEmail() ||
        !checkMatchingEmails() ||
        !checkDate()
    ) {
        event.preventDefault();
        return;
    }

    // Prevent actual submission and show summary
    event.preventDefault();
    summaryForm();
});



//-------------- FUNCTIONS -----------------------------------


//Check if all fields are filled
function validateForm() {

    const formFields = document.getElementsByClassName("form_input");
    let isFilled = true;

    for (let i = 0; i < formFields.length; i++) {

        if (formFields[i].value.trim() === "") {
            formFields[i].style.border = "3px solid rgb(198, 2, 2)";
            isFilled = false;
        } else {
            formFields[i].style.border = "";
        }
    }

    if (!isFilled) {
        emptyFieldError();
    } else {
        removeEmptyFieldError();
    }

    return isFilled;
}


//Validate email
function validateEmail() {

    const emailFormat =
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!email.value.match(emailFormat)) {

        email.setCustomValidity("Please provide a correct email");
        email.style.border = "3px solid rgb(198, 2, 2)";
        return false;

    } else {

        email.setCustomValidity("");
        email.style.border = "";
        return true;
    }
}


// Check matching emails
function checkMatchingEmails() {

    if (email.value !== confirmEmail.value) {

        confirmEmail.setCustomValidity("Emails do not match");
        confirmEmail.style.border = "3px solid rgb(198, 2, 2)";
        return false;

    } else {

        confirmEmail.setCustomValidity("");
        confirmEmail.style.border = "";
        return true;
    }
}


/// Project date is one day in the future
function checkDate() {

    if (!projectDateInput.value) return false;

    const selectedDate = new Date(projectDateInput.value);
    const currentDate = new Date();

    // Set minimum date to tomorrow
    currentDate.setDate(currentDate.getDate() + 1);
    currentDate.setHours(0, 0, 0, 0);

    if (selectedDate >= currentDate) {

        projectDateInput.setCustomValidity("");
        projectDateInput.style.border = "";
        return true;

    } else {

        projectDateInput.setCustomValidity(
            "Date must be at least one day in the future"
        );
        projectDateInput.style.border = "3px solid rgb(198, 2, 2)";
        return false;
    }
}


// Error message if field is empty

function emptyFieldError() {

    const oldError = document.getElementById("fields_not_filled");
    if (oldError) oldError.remove();

    const error = document.createElement("p");
    error.id = "fields_not_filled";
    error.textContent =
        "Oops! Something went wrong. Please make sure to fill out all the fields.";

    error.style.color = "rgb(198,2,2)";
    error.style.marginTop = "1rem";
    error.style.fontWeight = "bold";
    error.style.textAlign = "center";

    form.insertAdjacentElement("afterend", error);
}

// Remove error message if validation is positive
function removeEmptyFieldError() {
    const oldMessage = document.getElementById("fields_not_filled");
    if (oldMessage) oldMessage.remove();
}

// Pop-up summary
function summaryForm() {

    const submittedData = [
        "First name: " + document.getElementById("first_name").value,
        "Last name: " + document.getElementById("last_name").value,
        "Email: " + email.value,
        "Project description: " + document.getElementById("project_description").value,
        "Phone number: " + document.getElementById("phone_number").value,
        "Preferred contact method: " + document.getElementById("preferred_contact_method").value,
        "Project date: " + projectDateInput.value,
        "Duration: " + document.getElementById("duration").value + " weeks"
    ];

    const popUp = document.getElementById("pop_up");
    const popList = document.getElementById("pop_list");

    popList.innerHTML = ""; // Clear previous list

    submittedData.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        popList.appendChild(li);
    });

    // Display pop-up div
    popUp.style.display = "flex";
    popUp.style.flexDirection = "column";
    popUp.style.justifyContent = "center";
    popUp.style.alignItems = "center";
}
