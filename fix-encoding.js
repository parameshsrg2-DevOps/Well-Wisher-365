const fs = require('fs');
const files = ['index.html', 'about.html', 'our-services.html', 'pricing.html', 'sectors.html', 'contact.html'];

const replacements = {
    'ðŸœ': '🐝',
    '🪳': '🪳',
    'ðŸ›ï¸': '🛏️',
    '🦟': '🦟',
    'ðŸ€': '🐀',
    '🧹': '🧹',
    '🎨': '🎨',
    'âž¤': '❤️',
    'â†“': '↓',
    'âœ“': '✅',
    'â˜Ž': '☎️',
    'âœ‰': '✉️',
    'âŒ–': '✨',
    'â€œ': '"',
    'â€': '"',
    'â€"': '–',
    'â€"': '—',
    'â€™': "'",
    'â€¢': '•',
    'â€¦': '...',
    'Â': '',
    'ï¸': '',
};

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;
    Object.keys(replacements).forEach(bad => {
        content = content.split(bad).join(replacements[bad]);
    });
    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log('Fixed: ' + file);
    } else {
        console.log('No changes: ' + file);
    }
});
console.log('Done!');