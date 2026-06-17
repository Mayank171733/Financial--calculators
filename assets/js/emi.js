function calculateEMI() {
    let amount = parseFloat(document.getElementById("amount").value);
    let annualRate = parseFloat(document.getElementById("rate").value);
    let years = parseFloat(document.getElementById("years").value);

    if (!amount || !annualRate || !years) {
        alert("Please fill all fields");
        return;
    }

    let monthlyRate = annualRate / 12 / 100;
    let months = years * 12;

    let emi =
        (amount * monthlyRate * Math.pow(1 + monthlyRate, months))
        /
        (Math.pow(1 + monthlyRate, months) - 1);

    let totalPayment = emi * months;
    let totalInterest = totalPayment - amount;

    document.getElementById("emi").textContent =
        "₹" + emi.toFixed(2);

    document.getElementById("interest").textContent =
        "₹" + totalInterest.toFixed(2);

    document.getElementById("payment").textContent =
        "₹" + totalPayment.toFixed(2);

    document.getElementById("resultBox").style.display = "block";
}

function resetForm() {
    document.getElementById("amount").value = "";
    document.getElementById("rate").value = "";
    document.getElementById("years").value = "";

    document.getElementById("resultBox").style.display = "none";
}
