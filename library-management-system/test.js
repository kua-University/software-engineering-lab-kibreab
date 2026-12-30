const assert = require('assert');

// Test book registration
function registerBook(title, author) {
    return {
        title: title,
        author: author,
        available: true
    };
}

// Test 1: Register a book
const book = registerBook("Introduction to Programming", "John Smith");

assert.strictEqual(book.title, "Introduction to Programming");
assert.strictEqual(book.author, "John Smith");
assert.strictEqual(book.available, true);

console.log("All tests passed successfully!");
