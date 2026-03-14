const http = require('http')
const map = require('through2-map')

const port = Number(process.argv[2])

const server = http.createServer((req, res) => {
  if (req.method === 'POST') {
    res.writeHead(200, { 'Content-Type': 'text/plain' })

    req.pipe(
      map(function (chunk) {
        return chunk.toString().toUpperCase()
      })
    ).pipe(res)
  } else {
    res.writeHead(405, { 'Content-Type': 'text/plain' })
    res.end()
  }
})

server.listen(port)
