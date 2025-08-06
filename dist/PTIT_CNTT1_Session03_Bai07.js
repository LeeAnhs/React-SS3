"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function removeRepeatedChars(str) {
    let result = "";
    for (let i = 0; i < str.length; i++) {
        if (i === 0 || str[i] !== str[i - 1]) {
            result += str[i];
        }
    }
    return result;
}
console.log(removeRepeatedChars("banana"));
console.log(removeRepeatedChars("hello world"));
//# sourceMappingURL=PTIT_CNTT1_Session03_Bai07.js.map