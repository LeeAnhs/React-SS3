"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function add(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function divide(a, b) {
    if (b === 0) {
        return "Không thể chia cho 0";
    }
    return a / b;
}
function calculator(a, b, operation) {
    let num1;
    let num2;
    if (typeof a === 'string') {
        num1 = parseFloat(a);
        if (isNaN(num1)) {
            return "Không thể chuyển đổi tham số đầu tiên thành số";
        }
    }
    else {
        num1 = a;
    }
    if (typeof b === 'string') {
        num2 = parseFloat(b);
        if (isNaN(num2)) {
            return "Không thể chuyển đổi tham số thứ hai thành số";
        }
    }
    else {
        num2 = b;
    }
    if (operation === '+') {
        return add(num1, num2);
    }
    else if (operation === '-') {
        return subtract(num1, num2);
    }
    else if (operation === '*') {
        return multiply(num1, num2);
    }
    else if (operation === '/') {
        return divide(num1, num2);
    }
    else {
        return "Phép toán không hợp lệ";
    }
}
console.log(calculator(5, 3, '+'));
console.log(calculator("10", 2, '-'));
console.log(calculator(4, "5", '*'));
console.log(calculator("12", "3", '/'));
console.log(calculator(10, 0, '/'));
console.log(calculator("abc", 5, '+'));
console.log(calculator(5, 3, '%'));
//# sourceMappingURL=PTIT_CNTT1_Session03_Bai08.js.map