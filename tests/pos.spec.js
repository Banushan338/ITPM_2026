const { test, expect } = require('@playwright/test');

// Helper function to type and convert Thanglish to Tamil
async function typeAndConvert(page, input) {
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.fill('');
  await textarea.type(input, { delay: 80 });
  await page.keyboard.press('Space');
  await page.waitForTimeout(2000);
  return await textarea.inputValue();
}

// ============================================
// SIMPLE SENTENCES
// ============================================

test('Pos_Fun_01 - Convert simple sentence about going home', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('naan veedu selgiren ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  // Verify Tamil output contains Tamil Unicode characters (U+0B80-U+0BFF)
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_02 - Convert simple sentence about eating', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('naan saappidugireen ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_03 - Convert simple sentence about studying', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('avan padikkiraan ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/அவன்|படிக்கிறான்/);
});

// ============================================
// COMPOUND SENTENCES
// ============================================

test('Pos_Fun_04 - Convert compound sentence with two actions', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('naan saappittean piragu veliye ponean ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_05 - Convert compound sentence with conjunction', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('amma samaikkiraal appaa velaikkup pogiraar ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/அம்மா|சமைக்கிறாள்|அப்பா|வேலைக்கு|போகிறார்/);
});

// ============================================
// COMPLEX SENTENCES
// ============================================

test('Pos_Fun_06 - Convert complex sentence with condition', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('mazhai peidhaal naan vara maattean ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

// ============================================
// INTERROGATIVE (QUESTIONS)
// ============================================

test('Pos_Fun_07 - Convert interrogative sentence asking what', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('unakku enna venum ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_08 - Convert interrogative sentence asking when', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('nee epppo varuvai ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_09 - Convert interrogative sentence asking where', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('nee enge pogirai ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

// ============================================
// IMPERATIVE (COMMANDS)
// ============================================

test('Pos_Fun_10 - Convert imperative command to come', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('inge vaa ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_11 - Convert imperative command to take', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('adhai edu ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

// ============================================
// POSITIVE AND NEGATIVE FORMS
// ============================================

test('Pos_Fun_12 - Convert positive sentence form', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('naan padikkirean ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_13 - Convert negative sentence form', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('naan padikka villai ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

// ============================================
// GREETINGS, REQUESTS, RESPONSES
// ============================================

test('Pos_Fun_14 - Convert common greeting', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('vanakkam ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_15 - Convert polite request', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('thayavu seithu udhavungal ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_16 - Convert thank you response', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('mikka nandri ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

// ============================================
// POLITE VS INFORMAL PHRASING
// ============================================

test('Pos_Fun_17 - Convert polite phrasing with honorifics', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('thayavu seithu thanneer kodungal ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_18 - Convert informal friendly phrasing', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('da seekkiram vaa ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

// ============================================
// DAILY EXPRESSIONS
// ============================================

test('Pos_Fun_19 - Convert daily expression about hunger', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('enakku pasikkudhu ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_20 - Convert daily expression about tiredness', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('enakku thookkam varudhu ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

// ============================================
// TENSE VARIATIONS
// ============================================

test('Pos_Fun_21 - Convert past tense sentence', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('naan netru chennaikkup ponean ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_22 - Convert present tense sentence', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('naan ippo saappidugireen ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_23 - Convert future tense sentence', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('naan naalai varuvean ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

// ============================================
// SINGULAR AND PLURAL FORMS
// ============================================

test('Pos_Fun_24 - Convert singular pronoun sentence', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('avan vandhaan ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_25 - Convert plural pronoun sentence', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('avargal vandhargal ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

// ============================================
// MIXED THANGLISH + ENGLISH
// ============================================

test('Pos_Fun_26 - Convert sentence with English technical term', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('naan office kku pogireen ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_27 - Convert sentence with English brand name', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('enakku WhatsApp la message vandhirukku ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

// ============================================
// PUNCTUATION AND NUMERIC FORMATS
// ============================================

test('Pos_Fun_28 - Convert sentence with question mark', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('nee varuvaya? ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toContain('?');
});

test('Pos_Fun_29 - Convert sentence with time format', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('naan 9 manikku varuvean ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

// ============================================
// INPUT LENGTH VARIATIONS
// ============================================

test('Pos_Fun_30 - Convert medium length input', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('inru kaalai naan velaikkup ponean adhan piragu oru manikku saappittean ', { delay: 80 });
  await page.waitForTimeout(3000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_31 - Convert long paragraph input', async ({ page }) => {
  test.setTimeout(90000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  
  const longInput = 'naan oru maanavan enakku padippu romba pidikkum thina mum kaalai ezhundhu pallakaiya vilakaium adhan piragu saappiduven pinbu pallikkoodam selvean pallikkoodathil naan niraiya nanbarkalai santhippen ';
  
  await textarea.type(longInput, { delay: 50 });
  await page.waitForTimeout(4000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output.length).toBeGreaterThan(100);
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

// ============================================
// MULTI-WORD EXPRESSIONS
// ============================================

test('Pos_Fun_32 - Convert multi-word expression come quickly', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('seekkiram vaa ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

test('Pos_Fun_33 - Convert colloquial expression', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('paravayillai ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});

// ============================================
// REQUEST FORMS WITH POLITENESS
// ============================================

test('Pos_Fun_34 - Convert very polite request form', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  await textarea.click();
  await textarea.type('konjam porumaiyaaga irungal ', { delay: 80 });
  await page.waitForTimeout(2000);
  
  const output = await textarea.inputValue();
  console.log('Output:', output);
  
  expect(output).toMatch(/[\u0B80-\u0BFF]/);
});
