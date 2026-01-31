# IT23297272 - Thanglish to Tamil Transliteration Test Suite

## Project Overview
This project contains automated test cases using Playwright to test the Thanglish to Tamil transliteration system available at https://tamil.changathi.com/

## Prerequisites
- Node.js (version 16 or higher)
- npm (Node Package Manager)

## Installation Instructions

### Step 1: Install Node.js
Download and install Node.js from https://nodejs.org/

### Step 2: Install Project Dependencies
Open a terminal in the project directory and run:
```bash
npm install
```

### Step 3: Install Playwright Browsers
```bash
npx playwright install
```

## Running the Tests

### Run All Tests
```bash
npm test
```

### Run Tests with Browser Visible (Headed Mode)
```bash
npm run test:headed
```

### Run Specific Test Files
```bash
# Run only positive functional tests
npm run test:pos

# Run only negative functional tests
npm run test:neg

# Run only UI tests
npm run test:ui
```

### Run Individual Test
```bash
npx playwright test --grep "Pos_Fun_01"
```

## Test Structure

```
IT23297272/
├── package.json              # Project configuration and dependencies
├── playwright.config.js      # Playwright test configuration
├── README.md                 # This file
├── tests/
│   ├── pos.spec.js          # Positive functional test cases (24 scenarios)
│   ├── neg.spec.js          # Negative functional test cases (10 scenarios)
│   └── ui.spec.js           # UI test cases (1 scenario)
├── test-results/            # Test execution results (generated after running tests)
└── playwright-report/       # HTML test report (generated after running tests)
```

## Test Categories Covered

### Positive Functional Tests (24 scenarios)
- Simple, compound, and complex sentences
- Interrogative (questions) and imperative (commands) forms
- Positive and negative sentence forms
- Common greetings, requests, and responses
- Polite vs informal phrasing
- Frequently used day-to-day expressions
- Multi-word expressions and frequent collocations
- Tense variations (past, present, future)
- Singular/plural usage and pronoun variations
- Mixed Thanglish + English content
- Punctuation and numeric formats
- Input length variations (S, M, L)

### Negative Functional Tests (10 scenarios)
- Joined words without spaces
- Typographical errors
- Slang and colloquial phrasing
- Repeated characters for emphasis
- Mixed incorrect inputs

### UI Tests (1 scenario)
- Real-time output update behavior

## Viewing Test Results
After running tests, open the HTML report:
```bash
npx playwright show-report
```

## Git Repository
[Add your Git repository link here]

## Author
Registration Number: IT23297272
Course: IT3040 - ITPM
Assignment: Assignment 1 - Thanglish to Tamil Transliteration Testing
