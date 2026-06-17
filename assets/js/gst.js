function calculateGST() {
    let amount =
        parseFloat(document.getElementById("amount").value);

    let gstRate =
        parseFloat(document.getElementById("gstRate").value);

    if (!amount) {
        alert("Please enter an amount");
        return;
    }

    let gstAmount =
        (amount * gstRate) / 100;

    let totalAmount =
        amount + gstAmount;

    document.getElementById("originalAmount").textContent =
        "₹" + amount.toFixed(2);

    document.getElementById("gstAmount").textContent =
        "₹" + gstAmount.toFixed(2);

    document.getElementById("totalAmount").textContent =
        "₹" + totalAmount.toFixed(2);

    document.getElementById("resultBox").style.display =
        "block";
}

function resetForm() {
    document.getElementById("amount").value = "";
    document.getElementById("gstRate").value = "18";

    document.getElementById("resultBox").style.display =
        "none";
}
