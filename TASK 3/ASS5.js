function correctfn(string, wrong, correct) {
    return string.replace(wrong, correct);
}

let sentence = "I love Jvaa programming";
let result = correctfn(sentence, "Jvaa", "JavaScript");

console.log(result);