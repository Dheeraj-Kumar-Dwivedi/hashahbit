function calculate(a, b, operation) {
    let result;

    switch (operation) {
        case "add":
            result = a + b;
            break;
        case "subtract":
            result = a - b;
            break;
        case "multiply":
            result = a * b;
            break;
        case "divide":
            if (b !== 0) {
                result = a / b;
            } else {
                return "Division by zero not allowed";
            }
            break;
        default:
            return "Invalid operation";
    }

    return result;
}

console.log(calculate(10, 5, "add"));
console.log(calculate(10, 5, "multiply"));
