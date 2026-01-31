const { test, expect } = require('@playwright/test');

// ============================================
// UI TEST CASES
// These test cases verify the user interface
// behavior and usability
// ============================================

test('Pos_UI_01 - Real-time output updates automatically while typing', async ({ page }) => {
  test.setTimeout(60000);
  
  // Navigate to the application
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  // Locate the main textarea input
  const textarea = page.locator('#transliterateTextarea');
  
  // Verify the textarea is visible
  await expect(textarea).toBeVisible();
  
  // Clear any existing content
  await textarea.fill('');
  
  // Type first word and press space to trigger conversion
  await textarea.type('vanakkam ', { delay: 100 });
  await page.waitForTimeout(1500);
  
  // Capture the first output
  const firstOutput = await textarea.inputValue();
  console.log('First Output:', firstOutput);
  
  // Verify first word was converted (should contain Tamil characters)
  expect(firstOutput).toMatch(/[\u0B80-\u0BFF]/); // Tamil Unicode range
  
  // Continue typing second word
  await textarea.type('nanbargale ', { delay: 100 });
  await page.waitForTimeout(1500);
  
  // Capture the second output
  const secondOutput = await textarea.inputValue();
  console.log('Second Output:', secondOutput);
  
  // Verify the output has updated and is different from first
  expect(secondOutput).not.toBe(firstOutput);
  expect(secondOutput.length).toBeGreaterThan(firstOutput.length);
  
  // Verify real-time conversion happened - second output should have more Tamil characters
  const tamilCharsFirst = (firstOutput.match(/[\u0B80-\u0BFF]/g) || []).length;
  const tamilCharsSecond = (secondOutput.match(/[\u0B80-\u0BFF]/g) || []).length;
  
  expect(tamilCharsSecond).toBeGreaterThan(tamilCharsFirst);
  
  // Verify no page reload was needed (check URL is same)
  expect(page.url()).toContain('tamil.changathi.com');
  
  console.log('Real-time update verification passed!');
  console.log(`Tamil characters in first output: ${tamilCharsFirst}`);
  console.log(`Tamil characters in second output: ${tamilCharsSecond}`);
});

// Additional UI verification tests

test('Pos_UI_02 - Input textbox is visible and accessible', async ({ page }) => {
  test.setTimeout(60000);
  
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  
  // Verify visibility
  await expect(textarea).toBeVisible();
  
  // Verify it's enabled and can receive input
  await expect(textarea).toBeEnabled();
  
  // Verify we can click on it
  await textarea.click();
  
  // Verify we can type in it
  await textarea.type('test ', { delay: 50 });
  
  const value = await textarea.inputValue();
  expect(value.length).toBeGreaterThan(0);
  
  console.log('Input textbox accessibility verified');
});

test('Pos_UI_03 - Clear and re-enter input works correctly', async ({ page }) => {
  test.setTimeout(60000);
  
  await page.goto('https://tamil.changathi.com/', { waitUntil: 'domcontentloaded' });
  
  const textarea = page.locator('#transliterateTextarea');
  
  // Enter first input
  await textarea.click();
  await textarea.type('naan ', { delay: 80 });
  await page.waitForTimeout(1000);
  
  const firstValue = await textarea.inputValue();
  console.log('First value:', firstValue);
  
  // Clear the textarea using select all and delete
  await textarea.fill('');
  await page.waitForTimeout(500);
  
  // Verify cleared
  const clearedValue = await textarea.inputValue();
  expect(clearedValue).toBe('');
  
  // Enter new input
  await textarea.type('vanakkam ', { delay: 80 });
  await page.waitForTimeout(1000);
  
  const newValue = await textarea.inputValue();
  console.log('New value:', newValue);
  
  // Verify new input is different from first
  expect(newValue).not.toBe(firstValue);
  expect(newValue).toMatch(/[\u0B80-\u0BFF]/); // Should have Tamil characters
  
  console.log('Clear and re-enter functionality verified');
});
