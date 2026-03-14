const http = require('http');

const url = process.argv[2];
let result = '';

http.get(url, function (response) {
  response.setEncoding('utf8');

  response.on('data', function (data) {
    result += data;
  });

  response.on('end', function () {
    console.log(result.length);
    console.log(result);
  });

  response.on('error', function (err) {
    console.error(err);
  });
});
