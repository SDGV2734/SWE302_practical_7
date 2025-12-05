# Performance Testing - Dog CEO API Application

This is a Next.js application integrated with the [Dog CEO API](https://dog.ceo/dog-api/) for demonstrating performance testing using k6.

## Getting Started

### Prerequisites

- Node.js and pnpm installed
- k6 installed (for local testing)
- k6 Cloud account (optional, for cloud-based testing)

### Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Run linting
pnpm lint
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## Features

- Retrieve random dog images from the Dog CEO API
- List all available dog breeds
- Filter dog images by specific breed
- Responsive user interface built with Next.js and Tailwind CSS
- RESTful API endpoints for accessing dog data

---

## API Endpoints

### 1. Get Random Dog Image

- **Endpoint**: `GET /api/dogs`
- **Query Parameters**:
  - `breed` (optional): Filter results by specific breed
  - `count` (optional): Number of images to retrieve (default: 1)
- **Response**: JSON object containing dog image URL(s)

### 2. Get All Breeds

- **Endpoint**: `GET /api/dogs/breeds`
- **Response**: JSON array containing all available dog breeds

---

## Performance Testing with k6

### Test Scenarios

#### 1. Smoke Test

- **Purpose**: Verify basic system functionality and connectivity
- **Duration**: 30 seconds
- **Virtual Users (VUs)**: 1
- **Expected Thresholds**:
  - Mean Response Time: < 500ms
  - 95th Percentile Response Time: < 1000ms
  - Error Rate: 0%

#### 2. Average Load Test

- **Purpose**: Validate system performance under typical user load
- **Duration**: 9 minutes (2m ramp-up + 5m sustained + 2m ramp-down)
- **Virtual Users (VUs)**: 15
- **Expected Thresholds**:
  - 95th Percentile Response Time: < 500ms
  - 99th Percentile Response Time: < 1000ms
  - Error Rate: < 5%
  - Minimum Throughput: 15 requests/second

#### 3. Spike Load Test

- **Purpose**: Evaluate system resilience when handling sudden traffic surges
- **Duration**: 4 minutes
- **Virtual Users (VUs)**: Escalates from 10 to 100 users in 30 seconds
- **Expected Thresholds**:
  - 95th Percentile Response Time: < 1000ms
  - 99th Percentile Response Time: < 2000ms
  - Error Rate: < 10%
  - System remains operational without service degradation

#### 4. Stress Test

- **Purpose**: Identify system breaking point and failure thresholds
- **Duration**: 14 minutes
- **Virtual Users (VUs)**: 50
- **Expected Thresholds**:
  - 90th Percentile Response Time: < 1000ms
  - Error Rate: < 15%
  - System remains stable and recoverable under sustained stress

#### 5. Soak Test

- **Purpose**: Detect stability issues and resource degradation over extended runtime
- **Duration**: 34 minutes (2m ramp-up + 30m sustained + 2m ramp-down)
- **Virtual Users (VUs)**: 15
- **Expected Thresholds**:
  - 99th Percentile Response Time: < 2000ms
  - Error Rate: < 5%
  - No memory leaks or performance degradation during sustained operation

---

## Running Tests Locally

### Run Specific Test

```bash
# Smoke test
pnpm test:k6:smoke

# Average load test
pnpm test:k6:average

# Spike load test
pnpm test:k6:spike

# Stress test
pnpm test:k6:stress

# Soak test
pnpm test:k6:soak

# Run all tests
pnpm test:k6:all
```

### Run Tests Against Custom URL

Configure the `BASE_URL` environment variable:

```bash
BASE_URL=http://your-app.com k6 run tests/k6/smoke-test.js
```

---

## Running Tests on k6 Cloud

### Setup

1. Create a free account at [k6 Cloud](https://cloud.k6.io)
2. Authenticate with k6:
   ```bash
   k6 login cloud
   ```

### Run Cloud Tests

```bash
# Smoke test
pnpm test:k6:cloud:smoke

# Average load test
pnpm test:k6:cloud:average

# Spike load test
pnpm test:k6:cloud:spike

# Stress test
pnpm test:k6:cloud:stress

# Soak test
pnpm test:k6:cloud:soak
```

---

## Test Results Interpretation

### Key Metrics

| Metric                | Description                        | Threshold       |
| --------------------- | ---------------------------------- | --------------- |
| **http_req_duration** | Response time for HTTP requests    | < 1000ms        |
| **http_req_failed**   | Percentage of failed requests      | < 5%            |
| **http_reqs**         | Total number of HTTP requests      | n/a             |
| **iterations**        | Number of complete test iterations | n/a             |
| **vus**               | Virtual users at a given time      | depends on test |
| **vus_max**           | Maximum virtual users reached      | depends on test |

### Interpreting Results

- **Green checkmarks (✓)**: Performance thresholds met
- **Red X marks (✗)**: Performance thresholds exceeded
- **High error rates**: Indicate system failures or resource exhaustion
- **Increased latency under load**: Expected behavior; disproportionate increases indicate performance bottlenecks

---

## Troubleshooting

### Connection Errors

If connection errors occur:

1. Confirm the Next.js application is running: `pnpm dev`
2. Verify the `BASE_URL` environment variable is correctly configured
3. Check firewall and network security settings

### High Error Rates

- Review application logs for error messages and stack traces
- Verify all API endpoints respond with expected status codes
- Confirm external dependencies (Dog CEO API) are accessible and functioning

### Memory Issues

For long-running tests (soak):

- Monitor system resource utilization (CPU, memory, disk)
- Execute tests on a dedicated machine with adequate resources
- Analyze application for memory leaks using profiling tools

---

## File Structure

```
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main application page
│   │   ├── layout.tsx        # Root layout
│   │   ├── globals.css       # Global styles
│   │   └── api/
│   │       └── dogs/
│   │           ├── route.ts          # Random dog endpoint
│   │           └── breeds/route.ts   # Breeds endpoint
│   └── ...
├── tests/
│   └── k6/
│       ├── smoke-test.js             # Smoke test
│       ├── average-load-test.js      # Average load test
│       ├── spike-load-test.js        # Spike load test
│       ├── stress-test.js            # Stress test
│       ├── soak-test.js              # Soak test
│       ├── api-endpoint-test.js      # API endpoint test
│       ├── page-load-test.js         # Page load test
│       └── concurrent-users-test.js  # Concurrent users test
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

---

## Resources

- [k6 Documentation](https://k6.io/docs/)
- [k6 Examples](https://k6.io/docs/examples/)
- [Dog CEO API](https://dog.ceo/dog-api/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Performance Testing Guide](https://k6.io/docs/testing-guides/)

---

## License

This project is for educational purposes.
