import http from 'k6/http';
import { check, sleep, group } from 'k6';
import { randomIntBetween, randomString } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { errorHandler } from './lib/error-handler.js';
import { Trend } from 'k6/metrics';

import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.1.0/index.js';
import { getJwtToken } from './lib/get-token.js';

export function handleSummary(data) {
  return {
    'result.html': htmlReport(data),
    stdout: textSummary(data, { indent: ' ', enableColors: true }),
  };
}

let SLEEP_TIME = randomIntBetween(1, 2);

export let options = {
  stages: [
    { duration: '3s', target: 2 }, //rampup
    { duration: '3s', target: 2 }, // hold period
    { duration: '2s', target: 0 }, // rampdown
  ],
  thresholds: {
    http_req_duration: ['p(95)<5000'], // 95% of requests must complete below 500ms
  },
};
// init

const ProductsTrend = new Trend('get_products');
const ImagesTrend = new Trend('get_images');
const PostLoginTrend = new Trend('post_login_endpoint');
const getUsersMeTrend = new Trend('get_users_me');

const baseUrl = 'https://api.practicesoftwaretesting.com';

export function setup() {
  console.log('Before hook');
  const jwtToken = getJwtToken();
  return jwtToken;
}

export default function (jwtToken) {
  let checkResult, resp;

  group('get all products', function () {
    resp = http.get(`${baseUrl}/products`);
    checkResult = check(resp, {
      'status is 200': (r) => r.status === 200,
    });
    errorHandler.logError(!checkResult, resp);
    ProductsTrend.add(resp.timings.duration);
    sleep(SLEEP_TIME);
  });

  group('get all images', function () {
    resp = http.get(`${baseUrl}/images`);
    checkResult = check(resp, {
      'status is 200': (r) => r.status === 200,
    });
    errorHandler.logError(!checkResult, resp);
    ImagesTrend.add(resp.timings.duration);
    sleep(SLEEP_TIME);
  });

  group('test POST login user', function () {
    const loginRequestBody = {
      email: 'john@doe.example',
      password: 'SuperSecure@123',
    };

    resp = http.post(`${baseUrl}/users/login`, loginRequestBody);
    checkResult = check(resp, {
      'status for POST login is 200': (r) => r.status === 200,
    });
    errorHandler.logError(!checkResult, resp);
    PostLoginTrend.add(resp.timings.duration);
    sleep(SLEEP_TIME);
  });

  group('test GET users/me details', function () {
    console.log('token din users me ' + jwtToken);

    const params = {
      headers: {
        Authorization: 'Bearer ' + jwtToken,
      },
    };

    resp = http.get(`${baseUrl}/users/me`, params);
    checkResult = check(resp, {
      'status for GET users /me is 200': (r) => r.status === 200,
    });
    errorHandler.logError(!checkResult, resp);
    getUsersMeTrend.add(resp.timings.duration);
    sleep(SLEEP_TIME);
  });
}

export function teardown() {
  console.log('After hook');
}
