// const fs = require('fs');
// const pdfParse = require('pdf-parse');

// const extractPdf = async (filePath) => {
//     try {
//         const dataBuffer = fs.readFileSync(filePath);
//         const data = await pdfParse(dataBuffer);
//         return data.text;
//     } catch (error) {
//         throw new Error(`Failed to parse PDF: ${error.message}`);
//     }
// };

// module.exports = extractPdf;

const fs = require('fs');
const { PDFParse } = require('pdf-parse');

const extractPdf = async (filePath) => {
    try {
        const parser = new PDFParse({ data: fs.readFileSync(filePath) });
        const result = await parser.getText();
        await parser.destroy();
        return result.text;
    } catch (error) {
        throw new Error(`Failed to parse PDF: ${error.message}`);
    }
};

module.exports = extractPdf;
