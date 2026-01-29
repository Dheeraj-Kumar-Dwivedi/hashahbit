let str = "Javascript is very easy to learn";

let vowels = 0;
let consonants = 0;

for (let ch of str.toLowerCase()) {
    if ("aeiou".includes(ch)) {
        vowels++;
    } else if (ch >= 'a' && ch <= 'z') {
        consonants++;
    }
}

console.log("Vowels:", vowels);
console.log("Consonants:", consonants);