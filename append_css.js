const fs = require('fs');
const path = require('path');

const cssPath = path.join('e:', 'portfolio', 'tracker web', 'style.css');
const polishPath = path.join('e:', 'portfolio', 'tracker web', 'bag12_polish.css');

if (fs.existsSync(polishPath)) {
    const cssContent = fs.readFileSync(polishPath, 'utf8');
    fs.appendFileSync(cssPath, '\n' + cssContent);
    console.log('Successfully appended CSS to style.css');
} else {
    console.error('Polish CSS file not found');
}
