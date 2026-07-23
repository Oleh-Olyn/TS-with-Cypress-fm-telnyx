# TS-with-Cypress-fm-telnyx

## Summary of the repository

This project contains automated end-to-end UI tests for the Telnyx website using Cypress.  
The GitHub pipeline automatically:

- installs dependencies
- runs Cypress tests
- records execution to Cypress Dashboard

## Requirements

Before running the project locally, install:

- Node.js (>=18)
- npm
- Git

## Steps to install

Clone repository:
git clone https://github.com/Oleh-Olyn/TS-with-Cypress-fm-telnyx.git  
Navigate to project:  
cd TS-with-Cypress-fm-telnyx  
Install dependencies:  
npm install

## Steps to launch tests

Run all tests:  
npx cypress run
Open Cypress UI:  
npx cypress open  
Run in Chrome:  
npm run cy:chrome  
Run in Edge
npm run cy:edge

## Steps to create Cypress Dashboard report

Run tests with recording enabled:  
npx cypress run --record --key YOUR_RECORD_KEY  
The execution report will automatically appear in the Cypress Dashboard.

Dashboard link:
https://cloud.cypress.io/
