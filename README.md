# sample-node-ci

A tiny Node.js HTTP server with Jest tests and an Azure DevOps pipeline example to learn CI/CD.

Contents
- `index.js` - minimal HTTP server
- `tests/sample.test.js` - basic tests
- `azure-pipelines.yml` - example pipeline

Quick start
1. Install dependencies: npm install
2. Run tests: npm test
3. Run locally: npm start

GitHub + Azure DevOps
- Push this repo to GitHub.
- In Azure DevOps, create a new pipeline pointing to the GitHub repo and use the included `azure-pipelines.yml`.

This is a minimal example to practice building pipelines, running tests, and deploying artifacts.
