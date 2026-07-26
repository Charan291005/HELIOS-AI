const fs = require('fs');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = dir + '/' + file;
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else { 
            if(file.endsWith('.ts') || file.endsWith('.tsx')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk('./src');

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    // Convert Fahrenheit to Celsius
    content = content.replace(/([0-9.]+)(°F)/g, (match, p1) => {
        const f = parseFloat(p1);
        const c = ((f - 32) * 5 / 9).toFixed(1);
        // Remove .0 if present
        return c.endsWith('.0') ? c.slice(0, -2) + '°C' : c + '°C';
    });

    // Replace $ amounts with INR amounts
    content = content.replace(/\$([0-9,]+)(\.[0-9]+)?/g, (match, p1, p2) => {
        const numStr = p1.replace(/,/g, '');
        const num = parseFloat(numStr + (p2 || ''));
        const inr = Math.round(num * 83);
        return '₹' + inr.toLocaleString('en-IN');
    });

    // Replace any remaining standalone $
    content = content.replace(/\$/g, '₹');

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log('Updated', file);
    }
});
