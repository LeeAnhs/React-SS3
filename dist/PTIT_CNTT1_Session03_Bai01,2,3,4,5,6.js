"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//bai1
const input = (name, age, job) => {
    if (typeof name === 'string' && typeof age === 'number' && typeof job === 'string') {
        return `Name: ${name}, Age: ${age}, Job: ${job}`;
    }
    else {
        return "Invalid";
    }
};
console.log(input("Ánh", 18, "student"));
//bai2
let username = "Alice";
let userId = 123;
const displayUserInfo = () => {
    console.log(`Username: ${username}, User ID: ${userId}`);
};
displayUserInfo();
//lỗi xảy ra bởi vì gán giá trị number cho 1 biến string
//bai3
let isGreeting = true;
if (isGreeting) {
    console.log("Xin chào");
}
else {
    console.log("Tạm biệt");
}
isGreeting = false;
if (isGreeting) {
    console.log("Xin chào");
}
else {
    console.log("Tạm biệt");
}
//bai4
let str = "2";
let num = 2;
console.log("==:", str == num); // true vì "2" được chuyển đổi thành 2
console.log("===:", str === num); // false vì "2" (string) khác 2 (number)
//giải thích:== cho phép chuyển đổi tự động, === không cho phép
//bai 5
let firstName = "john";
let lastName = "doe";
console.log("Chữ cái đầu firstName:", firstName[0]);
console.log("Chữ cái đầu lastName:", lastName[0]);
firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1);
lastName = lastName.charAt(0).toUpperCase() + lastName.slice(1);
let fullName = firstName + " " + lastName;
console.log("Full Name:", fullName);
//bai 6
let num1 = 5;
let num2 = 10;
let num3 = 15;
let num4 = "10";
let num5 = true;
num3 = num1 + num2;
console.log("Kết quả cộng:", num3);
num3 = num1 - num2;
console.log("Kết quả trừ:", num3);
num3 = num1 * num2;
console.log("Kết quả nhân:", num3);
num3 = num1 / num2;
console.log("Kết quả chia:", num3);
let result = num4 + num5;
console.log("Kết quả cộng num4 và num5:", result);
// giải thích: Khi cộng một chuỗi với boolean,boolean sẽ được chuyển đổi thành chuỗi trước khi cộng.
//# sourceMappingURL=PTIT_CNTT1_Session03_Bai01,2,3,4,5,6.js.map