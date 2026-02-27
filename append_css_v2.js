const fs = require('fs');
const path = require('path');

const cssPath = 'e:\\portfolio\\tracker web\\style.css';
const polishPath = 'e:\\portfolio\\tracker web\\bag12_polish.css';

try {
    const originalContent = fs.readFileSync(cssPath, 'utf8');
    const polishContent = fs.readFileSync(polishPath, 'utf8');

    const combined = originalContent.trim() + '\n\n' + polishContent.trim() + '\n';

    fs.writeFileSync(cssPath, combined, 'utf8');
    console.log('Successfully merged and overwrote style.css');
    console.log('New file size:', combined.length);
} catch (err) {
    console.error('Error during merge:', err.message);
}
