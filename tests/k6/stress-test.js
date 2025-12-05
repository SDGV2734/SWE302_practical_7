import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "2m", target: 20 }, // Ramp up to 20 users
    { duration: "5m", target: 50 }, // Increase to 50 users (stress)
    { duration: "5m", target: 50 }, // Hold at 50 users
    { duration: "2m", target: 0 }, // Ramp down
  ],
  thresholds: {
    http_req_duration: ["p(90)<1000"], // Aim for 90% under 1 second
    http_req_failed: ["rate<0.15"], // Accept up to 15% failures under stress
  },
};

const BASE_URL = __ENV.BASE_URL || "http://localhost:3000";

export default function () {
  // Simulate stressed system user behavior

  // 1. Load homepage
  let response = http.get(BASE_URL);
  check(response, {
    "homepage status 200": (r) => r.status === 200,
    "homepage duration": (r) => r.timings.duration < 3000,
  });

  sleep(1);

  // 2. Fetch all breeds
  response = http.get(`${BASE_URL}/api/dogs/breeds`);
  check(response, {
    "breeds list available": (r) => r.status === 200,
  });

  sleep(1);

  // 3. Multiple random dog requests (high load)
  for (let i = 0; i < 3; i++) {
    response = http.get(`${BASE_URL}/api/dogs`);
    check(response, {
      "random dog API status 200": (r) => r.status === 200,
    });
    sleep(0.5);
  }

  // 4. Multiple breed-specific requests
  const breeds = [
    "labrador",
    "bulldog",
    "poodle",
    "husky",
    "retriever",
    "corgi",
    "dachshund",
    "shepherd",
  ];
  for (let i = 0; i < 2; i++) {
    const breed = breeds[Math.floor(Math.random() * breeds.length)];
    response = http.get(`${BASE_URL}/api/dogs?breed=${breed}`);
    check(response, {
      "breed API response": (r) => r.status === 200,
    });
    sleep(0.5);
  }

  sleep(1);
}
