function calculateEMI() {
    let P = document.getElementById("loan").value;
    let R = document.getElementById("rate").value / 12 / 100;
    let N = document.getElementById("months").value;
    let EMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    let totalAmount = EMI * N;
    let totalInterest = totalAmount - P;
    document.getElementById("emi").innerText = "₹" + EMI.toFixed(2);
    document.getElementById("interest").innerText = "₹" + totalInterest.toFixed(2);
    document.getElementById("total").innerText = "₹" + totalAmount.toFixed(2);
}
document.getElementById("calculateBtn").addEventListener("click", calculateEMI);