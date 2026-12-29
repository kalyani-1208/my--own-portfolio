
// Contact Form Functionality

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // Display confirmation
    alert(
        "Thank you " + name +
        "! Your message has been received."
    );

    // Console output
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);

    // Clear form
    contactForm.reset();

});
