function showMessage() {
    alert("Welcome to EventPro! Scroll down to see upcoming events.");
}

document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let eventType = document.getElementById("eventType").value;
    let msg = document.getElementById("formMessage");

    if (name === "" || email === "" || eventType === "") {
        msg.style.color = "red";
        msg.innerText = "Please fill all fields.";
    } else {
        msg.style.color = "green";
        msg.innerText = "Booking successful! We will contact you soon.";
        this.reset();
    }
});

