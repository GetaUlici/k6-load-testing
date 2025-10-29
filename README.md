# 🚀 k6 Load Testing Project

[![k6](https://img.shields.io/badge/k6-v0.45.0-orange)](https://k6.io/)

This project contains load testing scripts built with **k6**, an open-source performance testing tool. It allows engineering teams to simulate realistic traffic, validate API performance, and ensure system reliability.

---

## 📂 Project Structure

```
├── lib/
│   ├── error-handler.js    # Utilities for custom error handling
│   └── get-token.js        # JWT token management
├── script.js               # Main k6 test script
├── package.json            # Project metadata and npm scripts
└── result.html             # Generated HTML test report
```

---

## ✨ Features

- Load testing for multiple API endpoints
- JWT-based authentication testing
- Custom error handling with detailed logs
- Performance metrics tracking with custom trends
- HTML and console report generation
- Configurable test stages (ramp-up, steady, ramp-down)
- Threshold monitoring to enforce performance SLAs

---

## 🧪 Test Scenarios

The test suite includes:

1. Retrieve all products
2. Retrieve all images
3. User login
4. Retrieve authenticated user details

---

## 📊 Performance Metrics

Custom trends tracked:

| Metric                | Description                       |
| --------------------- | --------------------------------- |
| `get_products`        | Product listing response time     |
| `get_images`          | Image retrieval response time     |
| `post_login_endpoint` | Login endpoint performance        |
| `get_users_me`        | Authenticated user data retrieval |

---

## ⚡ Running the Tests

### Prerequisites

- [k6](https://k6.io/docs/getting-started/installation/) installed
- Node.js and npm (for development dependencies)

### Scripts

```bash
# Run tests with default configuration
npm test

# Run tests with 2 virtual users for 5 seconds
npm run test:users:cli

# Format code
npm run format
```

### Test Configuration

- **Ramp-up:** 3s
- **Steady state:** 3s
- **Ramp-down:** 2s
- **Performance thresholds:** 95% of requests complete < 5000ms

---

## 📑 Reports

Test results are generated in two formats:

- **HTML report:** `result.html`
- **Console summary:** stdout

---

## ⚠️ Error Handling

Custom error handling captures:

- URL
- HTTP status code
- Error code
- Trace parent information

This helps identify and debug performance or API issues efficiently.

---

## 🚀 Getting Started

1. Clone the repository:

```bash
git clone https://github.com/GetaUlici/k6-load-testing
cd k6-load-testing
```

2. Install dependencies:

```bash
npm install
```

3. Run a test:

```bash
npm test
```

4. View results in `result.html` or console output.
