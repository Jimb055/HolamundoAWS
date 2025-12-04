import { sleep } from 'k6';
import http from 'k6/http';

export let options = {
  stages: [
    { duration: '1m', target: 500 },   // sube a 500 VUs
    { duration: '2m', target: 1000 },   // sube a 1000 VUs
    { duration: '4m', target: 3000 },  // sube a 30000 VUs
    { duration: '1m', target: 100 },     // baja a 100
  ],
};

export default function () {
  http.get('http://lb-practicadecarga-585885517.us-east-1.elb.amazonaws.com');
} sleep(0.5);



