function calculateAge() {
    let dobValue = document.getElementById("dob").value;

    if (!dobValue) {
        alert("Please select your date of birth");
        return;
    }

    let dob = new Date(dobValue);
    let today = new Date();

    let ageYears = today.getFullYear() - dob.getFullYear();
    let ageMonths = today.getMonth() - dob.getMonth();
    let ageDays = today.getDate() - dob.getDate();

    if (ageDays < 0) {
        ageMonths--;
        ageDays += 30;
    }

    if (ageMonths < 0) {
        ageYears--;
        ageMonths += 12;
    }

    let totalMonths =
        ageYears * 12 + ageMonths;

    let totalDays =
        Math.floor((today - dob) / (1000 * 60 * 60 * 24));

    document.getElementById("ageResult").textContent =
        ageYears + " Years, " +
        ageMonths + " Months, " +
        ageDays + " Days";

    document.getElementById("monthsResult").textContent =
        totalMonths;

    document.getElementById("daysResult").textContent =
        totalDays;

    document.getElementById("resultBox").style.display =
        "block";
}

function resetForm() {
    document.getElementById("dob").value = "";

    document.getElementById("resultBox").style.display =
        "none";
}
