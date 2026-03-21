# URL Shortener

A simple Node.js and Express URL shortener API backed by MongoDB.

## Features

- Create a short ID for a long URL
- Redirect users from the short URL to the original URL
- Store visit timestamps in MongoDB

## Tech Stack

- Node.js
- Express
- MongoDB
- Mongoose
- shortid

## Project Structure

```text
url-shortner/
|-- controller/
|   `-- url.js
|-- models/
|   |-- index.js
|   `-- url.js
|-- routes/
|   `-- url.js
|-- index.js
|-- package.json
```

## Prerequisites

- Node.js installed
- MongoDB running locally on `mongodb://localhost:27017/short-url`

## Installation

```bash
npm install
```

## Run The Project

```bash
npm start
```

The server starts on:

```text
http://localhost:8000
```

## API Endpoints

### Create Short URL

**POST** `/url`

Request body:

```json
{
  "url": "https://example.com"
}
```

Example response:

```json
{
  "shortId": "abc123"
}
```

### Access Original URL

**GET** `/url/:id`

Example:

```text
GET http://localhost:8000/url/abc123
```

This redirects the user to the original URL and stores a visit timestamp in `visitorHistory`.

## Data Model

Each URL document stores:

- `shortId`: generated short identifier
- `redirectURL`: original long URL
- `visitorHistory`: array of visit timestamps
- `createdAt` and `updatedAt`: added by Mongoose timestamps

## Notes

- The app currently uses a hardcoded MongoDB connection string in [`models/index.js`](/c:/Users/manis/OneDrive/Desktop/url-shortner/models/index.js).
- The server port is currently hardcoded to `8000` in [`index.js`](/c:/Users/manis/OneDrive/Desktop/url-shortner/index.js).
- There is no validation yet for invalid or missing URLs.
- There are no automated tests yet.

## Future Improvements

- Add URL validation
- Add custom short codes
- Add analytics endpoint for click history
- Move config values to environment variables
- Add tests
