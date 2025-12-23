// Animation object for reusable animation properties
let animation = {
    revealDistance: 150,
    initialOpacity: 0,
    transitionDelay: '0s',
    transitionDuration: '2s',
    transitionProperty: 'transform',
    transitionTimingFunction: 'ease-in-out'
};

// Theme toggle functionality
let themeButton = document.getElementById("theme-button");
const toggleDarkMode = () => {
    document.body.classList.toggle("dark-mode");
};
themeButton.addEventListener("click", toggleDarkMode);

// Petition Signature Functionality
const signNowButton = document.getElementById("sign-now-button");
const signaturesSection = document.querySelector(".signatures");

let count = 3; // Default number of signatures

// Function to add signature
const addSignature = (person) => {
    if (person.name && person.hometown && person.email) {
        // Create a new signature element
        const newSignature = document.createElement("p");
        newSignature.textContent = `🖊️ ${person.name} from ${person.hometown} supports this.`;
        signaturesSection.appendChild(newSignature); // Append signature to signatures section

        // Clear the form after submission
        document.getElementById("name").value = "";
        document.getElementById("hometown").value = "";
        document.getElementById("email").value = "";

        count += 1; // Increment the count of signatures

        // Update the counter
        updateSignatureCounter(count);

        // Call toggleModal with the user's name
        toggleModal(person.name); // Pass the name from the form to the modal
    } else {
        alert("Please fill out all fields to sign the petition.");
    }
};

// Function to update the signature counter
const updateSignatureCounter = (count) => {
    const oldCounter = document.getElementById("counter");
    if (oldCounter) {
        oldCounter.remove(); // Remove the old counter element
    }

    const newCounter = document.createElement("p");
    newCounter.id = "counter";
    newCounter.textContent = `🖊️ ${count} people have signed this petition and support this.`;
    signaturesSection.appendChild(newCounter); // Append the new counter to the signatures section
};

// Function to validate the form
const validateForm = (event) => {
    event.preventDefault(); // Prevent form submission before validation

    let containsErrors = false;
    let petitionInputs = document.getElementById("sign-petition").elements;

    // Create an object to store form data
    const person = {
        name: petitionInputs[0].value.trim(),
        hometown: petitionInputs[1].value.trim(),
        email: petitionInputs[2].value.trim()
    };

    // Loop through inputs and validate
    Array.from(petitionInputs).forEach((input, i) => {
        const value = input.value.trim();
        const isValid = value.length >= 2 || input.type === "email"; // Check validity

        // Toggle error class based on validation
        input.classList.toggle('error', !isValid);
        if (!isValid) containsErrors = true;
    });

    // If no errors, call addSignature
    if (!containsErrors) {
        addSignature(person); // Pass the person object to addSignature
    } else {
        alert('Please make sure all fields are valid!');
    }
};

// Modal Functionality
const toggleModal = (name) => {
    const modal = document.getElementById("thanks-modal");
    const modalContent = document.getElementById("thanks-modal-content");

    // Update the modal content with a personalized message
    modalContent.innerHTML = `
        <h3>Thank you for signing, ${name}!</h3>
        <p>Your support matters and helps us achieve our goal!</p>
        <img src="images/thank-you.jpg" alt="Thank You" />
        <button onclick="closeModal()">Close</button>
    `;

    modal.style.display = "flex"; // Show the modal
    setTimeout(() => {
        modal.style.opacity = 1;
        modal.style.visibility = 'visible'; // Ensure modal becomes visible
    }, 100); // Add a small delay to trigger transition

};

// Close the modal
const closeModal = () => {
    const modal = document.getElementById("thanks-modal");
    modal.style.opacity = 0;
    setTimeout(() => {
        modal.style.visibility = 'hidden'; // Hide modal after transition
    }, 500);
};

// Add event listener to the petition form
const petitionForm = document.getElementById("sign-petition");
petitionForm.addEventListener("submit", validateForm);


