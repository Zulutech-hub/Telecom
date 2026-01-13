function sendSMS() {
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    if (!phone || !message) {
        alert("Please enter phone number and message");
        return;
    }

    // Simulated SMS API
    setTimeout(() => {
        document.getElementById("smsStatus").innerText =
            `SMS sent successfully to ${phone}`;
    }, 1000);
}

function makeCall() {
    const number = document.getElementById("callNumber").value;

    if (!number) {
        alert("Enter phone number");
        return;
    }

    // Simulated VoIP Call
    document.getElementById("callStatus").innerText =
        `Calling ${number}...`;

    setTimeout(() => {
        document.getElementById("callStatus").innerText =
            `Call connected with ${number}`;
    }, 2000);
}
