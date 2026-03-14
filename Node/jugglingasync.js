const http = require('http');

const urls = [process.argv[2], process.argv[3], process.argv[4]];
const results = [];
let count = 0;

function getData(index) {
  http.get(urls[index], function (response) {
    response.setEncoding('utf8');

    let data = '';

    response.on('data', function (chunk) {
      data += chunk;
    });

    response.on('end', function () {
      results[index] = data;
      count++;

      if (count === 3) {
        results.forEach(function (result) {
          console.log(result);
        });
      }
    });
  });
}

for (let i = 0; i < 3; i++) {
  getData(i);
}
