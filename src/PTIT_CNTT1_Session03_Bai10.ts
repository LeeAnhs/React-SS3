function findLongestWord(str: string): string {
    const words = str.split(' ');
    let longest = '';
    
    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        let alert = false;
        for (let j = 0; j < word.length; j++) {
            for (let k = j + 1; k < word.length; k++) {
                if (word[j] === word[k]) {
                    alert = true;
                    break;
                }
            }
            if (alert) {
                break;
            }
        }
        if (!alert && word.length > longest.length) {
            longest = word;
        }
    }
    
    return longest;
}

console.log(findLongestWord("hello world apple banana orange pumpkin cucumber"));