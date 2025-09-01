function generatePattern(rows) {
    if()
    for (let i = 1; i <= rows; i++) {
        let line = '';
        let num = i * (i + 1) / 2; // Calculate the last number in the row

        for (let j = 1; j <= i; j++) {
            line += num + ' ';
            num -= (i - j + 1); // Subtract to get the next number in the row
        }
        console.log(line.trim());
    }
}

// Call the function to generate the pattern
generatePattern("3j");
