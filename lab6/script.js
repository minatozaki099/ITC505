document.getElementById("flipButton").addEventListener("click", function() {
    // Generate random number (0 or 1)
    let result = Math.random() < 0.5 ? "Heads" : "Tails";

    // Change coin image based on result
    let coinImage = document.getElementById("coinImage");
    if (result === "Heads") {
        coinImage.src = "https://upload.wikimedia.org/wikipedia/commons/1/1e/US_One_Cent_Obv.png";
    } else {
        coinImage.src = "https://upload.wikimedia.org/wikipedia/commons/d/d6/US_One_Cent_Rev.png";
    }

    // Display result text
    document.getElementById("resultText").textContent = "Result: " + result + "!";
});
