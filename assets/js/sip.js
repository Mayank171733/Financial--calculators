function calculateSIP() {
    let monthlyInvestment =
        parseFloat(document.getElementById("investment").value);

    let annualRate =
        parseFloat(document.getElementById("rate").value);

    let years =
        parseFloat(document.getElementById("years").value);

    if (!monthlyInvestment || !annualRate || !years) {
        alert("Please fill all fields");
        return;
    }

    let monthlyRate = annualRate / 12 / 100;
    let months = years * 12;

    let maturityAmount =
        monthlyInvestment *
        (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
        (1 + monthlyRate));

    let investedAmount =
        monthlyInvestment * months;

    let estimatedReturns =
        maturityAmount - investedAmount;

    document.getElementById("invested").textContent =
        "₹" + investedAmount.toFixed(2);

    document.getElementById("returns").textContent =
        "₹" + estimatedReturns.toFixed(2);

    document.getElementById("maturity").textContent =
        "₹" + maturityAmount.toFixed(2);

    document.getElementById("resultBox").style.display =
        "block";
}

function resetForm() {
    document.getElementById("investment").value = "";
    document.getElementById("rate").value = "";
    document.getElementById("years").value = "";

    document.getElementById("resultBox").style.display =
        "none";
}
