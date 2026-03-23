// generator.js

function generator() {
    const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const special = "!@#$%^&*()_+[]{}|;:,.<>?";

    // generate parts
    let lettersPart = "";
    for (let i = 0; i < 6; i++) {
        lettersPart = lettersPart + letters[Math.floor(Math.random() * letters.length)];
    }

    let numbersPart = "";
    for (let i = 0; i < 3; i++) {
        numbersPart = numbersPart + numbers[Math.floor(Math.random() * numbers.length)];
    }

    let specialPart = special[Math.floor(Math.random() * special.length)];

    // combine all characters into an array
    let combinedArray = (lettersPart + numbersPart + specialPart).split("");

    // build new password by picking random elements and removing them
    let finalPassword = "";
    while (combinedArray.length > 0) {
        let randomIndex = Math.floor(Math.random() * combinedArray.length);
        finalPassword = finalPassword + combinedArray[randomIndex];
        combinedArray.splice(randomIndex, 1); // remove picked element
    }

    // display the password in input field
    document.getElementsByClassName("display")[0].value = finalPassword;
}