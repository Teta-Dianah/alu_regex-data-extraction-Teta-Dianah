const fs = require('fs');

// Read the input file
const textData = fs.readFileSync("sample_input.txt", "utf-8");

// Define regex patterns for extraction

// Email: letters, numbers, dots and @ sign with domain and extension
const emailpattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
// URL: http or https followed by characters (not spaces)
const urlpattern = /https?:\/\/[^\s,)+]+/g;
// Rwanda phone: +250 then 7 then 8 digits (with spaces or dashes)
const phonepattern = /\+250[\s-]?7\d{2}[\s-]?\d{3}[\s-]?\d{3}/g;
// Time: hours 0-23, minutes 0-59, optional AM/PM
const timepattern = /\b([01]?\d|2[0-3]):[0-5]\d(\s?(AM|PM))?\b/g;
// Credit card: 4 groups of 4 digits with spaces or dashes
const cardpattern = /\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g;

// Extract all matches from the text
const emails = textData.match(emailpattern) || [];
const urls = textData.match(urlpattern) || [];
const phones = textData.match(phonepattern) || [];
const time = textData.match(timepattern) || [];
const cards = textData.match(cardpattern) || [];

// Check if data contains bad stuff like script tags
function isSafe(value){
    const blockedPatterns = ["<script", "</script>", "javascript:"];
    // Convert to lowercase for case insensitive check
    for (let pattern of blockedPatterns) {
        if (value.toLowerCase().includes(pattern)) {
            return false;
        }
    }
    return true;
}

// Filter out unsafe data
const safeEmails = emails.filter(isSafe);
const safeUrls = urls.filter(isSafe);
const safePhones = phones.filter(isSafe);

// Hide card numbers except last 4 digits
function maskCard(card){
    return "****-****-****-" + card.slice(-4);
}

// mask all extracted card numbers
const maskedCards = cards.map(maskCard);

// Put all extracted data into an object
const extractedData = {
    emails: safeEmails,
    urls: safeUrls,
    phoneNumbers: safePhones,
    time: time,
    creditCards: maskedCards
};

// Print the results in JSON format
console.log("Extracted Data:");
console.log(JSON.stringify(extractedData, null, 2));

