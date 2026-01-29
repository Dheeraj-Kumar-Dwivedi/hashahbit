function countWords(paragraph) {
    paragraph = paragraph.trim();
    if (paragraph === "") {
        return 0;
    }
    let words = paragraph.split(/\s+/);
    return words.length;
}

console.log(countWords("This is a simple paragraph"));