import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "2m", target: 15 }, // Ramp up to 15 users
    { duration: "30m", target: 15 }, // SOAK: Stay at 15 users for 30 minutes
    { duration: "2m", target: 0 }, // Ramp down
  ],
  thresholds: {
    http_req_duration: ["p(99)<2000"], // 99% of requests under 2 seconds
    http_req_failed: ["rate<0.05"], // Error rate below 5%
  },
};

const BASE_URL = __ENV.BASE_URL || "http://localhost:3000";

export default function () {
  // Simulate sustained user load for extended period

  // 1. Load homepage
  let response = http.get(BASE_URL);
  check(response, {
    "homepage status 200": (r) => r.status === 200,
  });

  sleep(2);

  // 2. Fetch breeds
  response = http.get(`${BASE_URL}/api/dogs/breeds`);
  check(response, {
    "breeds API status 200": (r) => r.status === 200,
  });

  sleep(1);

  // 3. Get random dog
  response = http.get(`${BASE_URL}/api/dogs`);
  check(response, {
    "random dog API status 200": (r) => r.status === 200,
  });

  sleep(2);

  // 4. Get specific breed
  const breeds = [
    "labrador",
    "bulldog",
    "poodle",
    "husky",
    "retriever",
    "corgi",
    "dachshund",
    "shepherd",
    "dalmatian",
    "beagle",
  ];
  const breed = breeds[Math.floor(Math.random() * breeds.length)];
  response = http.get(`${BASE_URL}/api/dogs?breed=${breed}`);
  check(response, {
    "breed-specific API status 200": (r) => r.status === 200,
  });

  sleep(2);
}
