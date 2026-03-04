## Logging 2

## Requirements
- Node.js 18
- express 4.18.2
- winston 3.11.0

## Install
npm install

## Run
npm start

Server starts on port 3000 (or PORT env var).

## Endpoints
- GET /counter-read -> { "count": number }
- GET /counter-increase -> { "count": number }
- GET /counter-reset -> { "count": 0 }

## Logging
Main:
- [MAIN] Starting
- [MAIN] Stopping

Routes:
- [ENDPOINT] GET '/counter-read' etc.

Counter:
- [COUNTER] read X
- [COUNTER] increase X
- [COUNTER] zeroed 0

Logs are written to:
- logs/error.log
- logs/combined.log

## Tests
npm test

## Notes
Generated `logs/` is excluded from git history (.gitignore). ChatGPT helped to write this