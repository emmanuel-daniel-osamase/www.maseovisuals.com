const fs = require('fs');
const path = require('path');

const filesToUpdate = ['index.html', 'styles.css']; 

filesToUpdate.forEach(file => {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');
        
        // This version uses 'gi' (Global and Case-Insensitive)
        // It catches .JPG, .PNG, .mp4, etc.
        const updatedContent = content
            .replace(/\.jpe?g/gi, '.webp')
            .replace(/\.png/gi, '.webp')
            .replace(/\.mp4/gi, '.webm');

        fs.writeFileSync(file, updatedContent, 'utf8');
        console.log(`✅ Deep Scan Complete for: ${file}`);
    }
});