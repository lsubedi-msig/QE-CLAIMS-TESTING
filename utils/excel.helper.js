

const XLSX = require('xlsx');
const path = require('path');


function readExcelFile(filePath, sheetName = null) {
  try {
  
    const workbook = XLSX.readFile(filePath);
    
    const sheet = sheetName || workbook.SheetNames[0];
    
   
    const worksheet = workbook.Sheets[sheet];
    
    
    const data = XLSX.utils.sheet_to_json(worksheet);
    
    return data;
  } catch (error) {
    console.error(`Error reading Excel file: ${error.message}`);
    throw error;
  }
}


function readExcelRow(filePath, rowIndex, sheetName = null) {
  const data = readExcelFile(filePath, sheetName);
  
  if (rowIndex < 0 || rowIndex >= data.length) {
    throw new Error(`Row index ${rowIndex} out of bounds. File has ${data.length} rows.`);
  }
  
  return data[rowIndex];
}

function writeExcelFile(filePath, data, sheetName = 'Sheet1') {
  try {
    
    const workbook = XLSX.utils.book_new();
    
    
    const worksheet = XLSX.utils.json_to_sheet(data);
  
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    
    XLSX.writeFile(workbook, filePath);
    
    console.log(`Excel file written successfully: ${filePath}`);
  } catch (error) {
    console.error(`Error writing Excel file: ${error.message}`);
    throw error;
  }
}


function appendToExcelFile(filePath, newData, sheetName = null) {
  try {
   
    const existingData = readExcelFile(filePath, sheetName);
    
 
    const combinedData = [...existingData, ...newData];
    
   
    writeExcelFile(filePath, combinedData, sheetName || 'Sheet1');
    
    console.log(`Data appended successfully to: ${filePath}`);
  } catch (error) {
    console.error(`Error appending to Excel file: ${error.message}`);
    throw error;
  }
}

/**
 * Get all sheet names from an Excel file
 * @param {string} filePath - Path to the Excel file
 * @returns {Array<string>} Array of sheet names
 */
function getSheetNames(filePath) {
  try {
    const workbook = XLSX.readFile(filePath);
    return workbook.SheetNames;
  } catch (error) {
    console.error(`Error reading Excel file: ${error.message}`);
    throw error;
  }
}

module.exports = {
  readExcelFile,
  readExcelRow,
  writeExcelFile,
  appendToExcelFile,
  getSheetNames
};
