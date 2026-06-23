function calculateFactorial(num) {
    // Factorial is not defined for negative numbers
    if (num < 0) {
        return "Factorial is not defined for negative numbers.";
    }
    
    let result = 1;
    
    // Loop from 1 up to the given number
    for (let i = 1; i <= num; i++) {
        result *= i;
    }
    
    return result;
}