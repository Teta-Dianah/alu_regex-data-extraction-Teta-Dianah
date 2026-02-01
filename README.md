# ALU Regex Data Extraction

This program extracts emails, URLs, phone numbers, times, and credit card numbers from text using regex patterns.

## What it extracts

- Emails (like user@example.com)
- URLs (http and https links)
- Rwanda phone numbers (+250 format)
- Times (24-hour and 12-hour)
- Credit card numbers (16 digits)

## Security

It blocks dangerous input like `<script>` tags and hides credit card numbers (shows only last 4 digits).
Invalid or malformed patterns are naturally ignored by regex matching.

## How to run

You need Node.js installed. Then:

```bash
node index.js
```

It reads `sample_input.txt` and prints out the extracted data as JSON.

## Files

- `index.js` - the main code
- `sample_input.txt` - test data
- `sample_output.txt` - what it outputs

---

**Language**: JavaScript | **Status**: Complete