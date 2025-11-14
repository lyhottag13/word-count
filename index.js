const textarea = document.getElementById('textarea');
const words = document.getElementById('words');
const characters = document.getElementById('characters');

function main() {
    textarea.addEventListener('input', updateWords);
}

function updateWords() {
    const text = textarea.value.trim();

    let wordCount = text.length === 0 ? 0 : 1;
    
    for (let i = 0; i < text.length; i++) {
        if (text.at(i) === ' ') {
            wordCount++;
        }
    }

    words.textContent = wordCount;

    characters.textContent = text.length;
}

main();