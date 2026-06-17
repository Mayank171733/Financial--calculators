function calculateFD() {
    let principal =
        parseFloat(document.getElementById("principal").value);

    let rate =
        parseFloat(document.getElementById("rate").value);

    let years =
        parseFloat(document.getElementById("years").value);

    if (!principal || !rate || !years) {
        alert("Please fill all fields");
        return;
    }

    let maturity =
        principal * Math.pow((1 + rate / 100), years);

    let interest =
        maturity - principal;

    document.getElementById("principalAmount").textContent =
        "₹" + principal.toFixed(2);

    document.getElementById("interestAmount").textContent =
        "₹" + interest.toFixed(2);

    document.getElementById("maturityAmount").textContent =
        "₹" + maturity.toFixed(2);

    document.getElementById("resultBox").style.display =
        "block";
}

function resetForm() {
    document.getElementById("principal").value = "";
    document.getElementById("rate").value = "";
    document.getElementById("years").value = "";

    document.getElementById("resultBox").style.display =
        "none";
}
