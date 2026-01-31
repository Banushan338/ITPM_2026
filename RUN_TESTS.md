# How to Run Tests - IT23297272

## Step 1: Install Dependencies

Open **PowerShell** or **Command Prompt** and run:

```powershell
cd c:\Users\user\Desktop\ITPM\IT23297272
npm install
```

## Step 2: Install Playwright Browsers

**Important:** This downloads ~170MB. Run in a terminal and wait for it to complete:

```powershell
npx playwright install chromium
```

If this fails, try running your terminal **as Administrator** (right-click → Run as administrator).

## Step 3: Run All Tests

```powershell
npx playwright test
```

### Optional: Run with browser visible
```powershell
npx playwright test --headed
```

### Optional: Run specific test files
```powershell
npx playwright test tests/pos.spec.js
npx playwright test tests/neg.spec.js
npx playwright test tests/ui.spec.js
```

## Step 4: View Test Report

After tests complete, open the HTML report:

```powershell
npx playwright show-report
```

This opens a report in your browser with:
- Pass/fail status for each test
- Screenshots (for failed tests)
- Error details

## Step 5: Update Excel with Actual Outputs

1. Run tests and note the console output (each test logs "Output: ...")
2. Open `IT23297272_Test_Cases.csv` in Excel
3. Update the "Actual Output" column with the real outputs from your test run
4. Save as `IT23297272_Test_Cases.xlsx` for submission

## Troubleshooting

**"Error: spawn EPERM"**
- Run your terminal as Administrator
- Or try: `npx playwright install chromium --with-deps`

**Tests timeout**
- Check your internet connection (tests load tamil.changathi.com)
- Increase timeout in playwright.config.js if needed

**Browser not found**
- Ensure `npx playwright install` completed successfully
- Check that no antivirus is blocking the download
