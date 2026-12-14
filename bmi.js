function calculateBMI(weight, height) {
    if (weight <= 0 || height <= 0) {
        throw new Error("Weight and height must be positive");
    }

    if (height > 3 && height < 10) {
        height = height / 3.281;
    } else if (height > 10) {
        height = height / 100;
    }

    const bmi = weight / (height * height);

    return bmi.toFixed(2);
}

module.exports = calculateBMI;
