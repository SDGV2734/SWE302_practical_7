import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "2m", target: 15 }, // Ramp up to 15 users over 2 minutes
    { duration: "5m", target: 15 }, // Stay at 15 users for 5 minutes
    { duration: "2m", target: 0 }, // Ramp down to 0 users
  ],
  thresholds: {
    http_req_duration: ["p(95)<500", "p(99)<1000"], // 95% under 500ms, 99% under 1s
    http_req_failed: ["rate<0.05"], // Error rate below 5%
  },
};

const BASE_URL = __ENV.BASE_URL || "http://localhost:3000";

export default function () {
  // Simulate realistic user behavior

  // 1. Load homepage
  let response = http.get(BASE_URL);
  check(response, {
    "homepage status 200": (r) => r.status === 200,
    "homepage loads in reasonable time": (r) => r.timings.duration < 2000,
  });

  sleep(2);

  // 2. Fetch breeds list
  response = http.get(`${BASE_URL}/api/dogs/breeds`);
  check(response, {
    "breeds API status 200": (r) => r.status === 200,
    "breeds response time < 500ms": (r) => r.timings.duration < 500,
  });

  sleep(1);

  // 3. Get random dog image
  response = http.get(`${BASE_URL}/api/dogs`);
  check(response, {
    "random dog API status 200": (r) => r.status === 200,
    "random dog response time < 800ms": (r) => r.timings.duration < 800,
  });

  sleep(1);

  // 4. Get specific breed dog
  const breeds = ["labrador", "bulldog", "poodle", "husky", "retriever"];
  const breed = breeds[Math.floor(Math.random() * breeds.length)];
  response = http.get(`${BASE_URL}/api/dogs?breed=${breed}`);
  check(response, {
    "breed-specific API status 200": (r) => r.status === 200,
    "breed response time < 1000ms": (r) => r.timings.duration < 1000,
  });

  sleep(2);
}
