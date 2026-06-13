const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

// ============================================
// METHOD 1: Get all books (Using Async/Await)
// ============================================
async function getAllBooks() {
    try {
        console.log('\n📚 Getting all books (Async/Await)...');
        const response = await axios.get(`${BASE_URL}/`);
        console.log('✅ All books retrieved successfully!');
        console.log('Response:', JSON.stringify(response.data, null, 2));
        return response.data;
    } catch (error) {
        console.error('❌ Error getting books:', error.message);
    }
}

// ============================================
// METHOD 2: Get book by ISBN (Using Promises)
// ============================================
function getBookByISBN(isbn) {
    console.log(`\n📖 Getting book with ISBN: ${isbn} (Promises)...`);
    return axios.get(`${BASE_URL}/isbn/${isbn}`)
        .then(response => {
            console.log('✅ Book retrieved successfully!');
            console.log('Response:', JSON.stringify(response.data, null, 2));
            return response.data;
        })
        .catch(error => {
            console.error('❌ Error getting book:', error.message);
        });
}

// ============================================
// METHOD 3: Get books by author (Using Async/Await)
// ============================================
async function getBooksByAuthor(author) {
    try {
        console.log(`\n✍️ Getting books by author: ${author} (Async/Await)...`);
        const encodedAuthor = encodeURIComponent(author);
        const response = await axios.get(`${BASE_URL}/author/${encodedAuthor}`);
        console.log('✅ Books retrieved successfully!');
        console.log('Response:', JSON.stringify(response.data, null, 2));
        return response.data;
    } catch (error) {
        console.error('❌ Error getting books by author:', error.message);
    }
}

// ============================================
// METHOD 4: Get books by title (Using Promises)
// ============================================
function getBooksByTitle(title) {
    console.log(`\n📕 Getting books with title: ${title} (Promises)...`);
    const encodedTitle = encodeURIComponent(title);
    return axios.get(`${BASE_URL}/title/${encodedTitle}`)
        .then(response => {
            console.log('✅ Books retrieved successfully!');
            console.log('Response:', JSON.stringify(response.data, null, 2));
            return response.data;
        })
        .catch(error => {
            console.error('❌ Error getting books by title:', error.message);
        });
}

// ============================================
// Run all functions to test
// ============================================
async function runTests() {
    console.log('🚀 STARTING GENERAL.JS TESTS\n');
    console.log('='.repeat(50));

    // Method 1: Async/Await - Get all books
    await getAllBooks();

    // Method 2: Promises - Get book by ISBN
    await getBookByISBN('1');

    // Method 3: Async/Await - Get books by author
    await getBooksByAuthor('Chinua Achebe');

    // Method 4: Promises - Get books by title
    await getBooksByTitle('Things Fall Apart');

    console.log('\n' + '='.repeat(50));
    console.log('✅ All tests completed!');
}

// Run the tests if this file is executed directly
if (require.main === module) {
    runTests();
}

module.exports = {
    getAllBooks,
    getBookByISBN,
    getBooksByAuthor,
    getBooksByTitle
};