const { test, expect } = require('@playwright/test');

// ============================================
// NEGATIVE FUNCTIONAL TEST CASES
// These test cases verify scenarios where the system 
// fails or behaves incorrectly
// ============================================

// ============================================
// JOINED WORDS WITHOUT SPACES
// ============================================

test('Neg_Fun_01 - Joined words without spaces fail to convert properly', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('naanveeduselvean ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  // The joined word should NOT be properly converted to separate Tamil words
  // It should remain as a single malformed unit or incorrect conversion
  const hasProperConversion = /நான் வீடு செல்வேன்/.test(output);
  expect(hasProperConversion).toBeFalsy();
});

test('Neg_Fun_02 - Long joined sentence without spaces', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('naanipposaapidugireen ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  // The system cannot properly parse words without spaces
  const hasProperConversion = /நான் இப்போ சாப்பிடுகிறேன்/.test(output);
  expect(hasProperConversion).toBeFalsy();
});

// ============================================
// TYPOGRAPHICAL ERRORS
// ============================================

test('Neg_Fun_03 - Misspelled common word fails to convert correctly', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('vanaakam ', { delay: 80 }); // Missing 'k' - should be 'vanakkam'
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  // The misspelled word should not produce correct Tamil
  const hasCorrectGreeting = /வணக்கம்/.test(output);
  expect(hasCorrectGreeting).toBeFalsy();
});

test('Neg_Fun_04 - Incorrect vowel in word produces wrong output', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('naen veedu selgireen ', { delay: 80 }); // 'naen' instead of 'naan'
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  // The incorrect vowel should produce different/wrong Tamil character
  const hasCorrectPronoun = /நான்/.test(output);
  expect(hasCorrectPronoun).toBeFalsy();
});

// ============================================
// REPEATED CHARACTERS FOR EMPHASIS
// ============================================

test('Neg_Fun_05 - Repeated characters for emphasis not handled', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('naaaaan varuveeeean ', { delay: 80 }); // Exaggerated spelling
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  // The system should not correctly interpret repeated characters
  const hasCorrectOutput = /நான் வருவேன்/.test(output);
  expect(hasCorrectOutput).toBeFalsy();
});

test('Neg_Fun_06 - Multiple repeated vowels produce incorrect output', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('veeeeeduu selluum ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  // The exaggerated input should not produce clean Tamil
  const hasCleanOutput = /வீடு செல்லும்/.test(output);
  expect(hasCleanOutput).toBeFalsy();
});

// ============================================
// SLANG AND INFORMAL ABBREVIATIONS
// ============================================

test('Neg_Fun_07 - Chat-style abbreviation not converted', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('k bro vrn ', { delay: 80 }); // Chat abbreviations
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  // Chat abbreviations should remain unconverted or produce garbage
  // Checking that it doesn't produce meaningful Tamil
  expect(output).toMatch(/k|bro|vrn/); // Should contain original text
});

test('Neg_Fun_08 - Internet slang not recognized', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('lol thx c u l8r ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  // Internet slang should not convert to meaningful Tamil
  expect(output).toMatch(/lol|thx|l8r/);
});

// ============================================
// MIXED INCORRECT PATTERNS
// ============================================

test('Neg_Fun_09 - Random consonant clusters produce incorrect output', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('xyzqwrt mnbvcx ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  // Random characters should not produce valid Tamil words
  // The output should be gibberish or unconverted
  expect(output).not.toMatch(/[\u0B80-\u0BFF]{5,}/); // Should not have long Tamil strings
});

test('Neg_Fun_10 - Numbers mixed with words fail proper conversion', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('na4n v33du s3lv3n ', { delay: 80 }); // Numbers replacing letters
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  // Numbers embedded in words should break conversion
  const hasCorrectOutput = /நான் வீடு செல்வேன்/.test(output);
  expect(hasCorrectOutput).toBeFalsy();
});

// ============================================
// SPECIAL CHARACTERS AND SYMBOLS
// ============================================

test('Neg_Fun_11 - Special characters in middle of words', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('na@n vee#du sel$vean ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  // Special characters should disrupt conversion
  const hasCorrectOutput = /நான் வீடு செல்வேன்/.test(output);
  expect(hasCorrectOutput).toBeFalsy();
});

test('Neg_Fun_12 - Emoji in input breaks conversion', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('naan veedu selvean :) ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  // Emoticons should remain in output
  expect(output).toContain(':)');
});

// ============================================
// INCOMPLETE OR TRUNCATED WORDS
// ============================================

test('Neg_Fun_13 - Incomplete word produces partial or incorrect conversion', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('na vee sel ', { delay: 80 }); // Truncated words
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  // Truncated words should not produce complete Tamil words
  const hasCompleteWords = /நான் வீடு செல்வேன்/.test(output);
  expect(hasCompleteWords).toBeFalsy();
});

test('Neg_Fun_14 - Single consonants without vowels', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('n v s p k ', { delay: 80 }); // Just consonants
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  // Single consonants should not form meaningful Tamil
  const hasMeaningfulOutput = output.match(/[\u0B80-\u0BFF]{2,}/g);
  expect(hasMeaningfulOutput).toBeFalsy();
});
