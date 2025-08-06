function removeRepeatedChars(str: string): string {
    let result: string = "";
    
    for (let i = 0; i < str.length; i++) {
        if (i === 0 || str[i] !== str[i - 1]) {
            result += str[i];
        }
    }
    
    return result;
}
console.log(removeRepeatedChars("banana"));
console.log(removeRepeatedChars("hello world"));