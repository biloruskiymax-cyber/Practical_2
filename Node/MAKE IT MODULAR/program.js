const mymodule = require('./module');

const dir = process.argv[2];
const ext = process.argv[3];

mymodule(dir, ext, function (err, data) {
  if (err) return console.error(err);

  data.forEach(function (file) {
    console.log(file);
  });
});
