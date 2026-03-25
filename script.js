function calculate() {
    let L = parseFloat(document.getElementById("L").value);
    let result = document.getElementById("result");

    // Block negative and zero
    if (isNaN(L) || L <= 0) {
        result.innerText = "Please enter a positive value of L";
        return;
    }

    let value = 1 - (0.096 / L);

    // Handle acos domain safely
    if (value > 1) value = 1;
    if (value < -1) value = -1;

    let angleDeg = Math.acos(value) * (180 / Math.PI);

    // Optional warning for engineering correctness
    if (L <= 0.096) {
        result.innerText = "Angle (a): " + angleDeg.toFixed(2) + "° (approx)";
    } else {
        result.innerText = "Angle (a): " + angleDeg.toFixed(2) + "°";
    }
}
