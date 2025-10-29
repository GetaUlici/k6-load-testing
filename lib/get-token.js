import http from 'k6/http';
import { check, sleep, group } from 'k6';
import { errorHandler } from './error-handler.js';

const baseUrl = 'https://api.practicesoftwaretesting.com';
let checkResult, resp;

export const getJwtToken = (email = 'john@doe.example', psw = 'SuperSecure@123') => {
  const loginRequestBody = {
    email: email,
    password: psw,
  };

  resp = http.post(`${baseUrl}/users/login`, loginRequestBody);
  checkResult = check(resp, {
    'status for POST login is 200': (r) => r.status === 200,
  });
  errorHandler.logError(!checkResult, resp);
  console.log('functie-get token: ' + resp.json('access_token'));
  return resp.json('access_token');
};
