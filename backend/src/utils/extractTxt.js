const fs = require('fs').promises;

const extractTxt = async (filePath) => {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return data;
    } catch (error) {
        throw new Error(`Failed to read TXT file: ${error.message}`);
    }
};

module.exports = extractTxt;
