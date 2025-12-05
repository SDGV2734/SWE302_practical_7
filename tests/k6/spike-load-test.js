import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "1m", target: 10 }, // Ramp up to 10 users (warm up)
    { duration: "30s", target: 100 }, // SPIKE: Quickly ramp to 100 users
    { duration: "1m", target: 100 }, // Stay at peak for 1 minute
    { duration: "30s", target: 10 }, // Quick drop back to 10 users
    { duration: "1m", target: 0 }, // Ramp down
  ],
  thresholds: {
    http_req_duration: ["p(95)<1000", "p(99)<2000"], // Allow higher latency during spike
    http_req_failed: ["rate<0.1"], // Error rate below 10% (higher tolerance)
  },
};

const BASE_URL = __ENV.BASE_URL || "http://localhost:3000";

export default function () {
  // Simulate user interactions during spike

  // 1. Load homepage
  let response = http.get(BASE_URL);
  check(response, {
    "homepage status 200": (r) => r.status === 200,
  });

  sleep(1);

  // 2. Fetch breeds (commonly accessed)
  response = http.get(`${BASE_URL}/api/dogs/breeds`);
  check(response, {
    "breeds API status 200": (r) => r.status === 200,
  });

  sleep(1);

  // 3. Get random dog image
  response = http.get(`${BASE_URL}/api/dogs`);
  check(response, {
    "random dog API status 200": (r) => r.status === 200,
  });

  sleep(1);

  // 4. Random breed fetch
  const breeds = [
    "labrador",
    "bulldog",
    "poodle",
    "husky",
    "retriever",
    "corgi",
    "dachshund",
  ];
  const breed = breeds[Math.floor(Math.random() * breeds.length)];
  response = http.get(`${BASE_URL}/api/dogs?breed=${breed}`);
  check(response, {
    "breed-specific API status 200": (r) => r.status === 200,
  });

  sleep(1);
}
