const http = require('http')
const { URL } = require('url')

const port = Number(process.argv[2])

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, 'http://localhost')

  if (req.method === 'GET' && parsedUrl.pathname === '/api/parsetime') {
    const iso = parsedUrl.searchParams.get('iso')
    const date = new Date(iso)

    const result = {
      hour: date.getHours(),
      minute: date.getMinutes(),
      second: date.getSeconds()
    }

    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(result))
  } 
  else if (req.method === 'GET' && parsedUrl.pathname === '/api/unixtime') {
    const iso = parsedUrl.searchParams.get('iso')
    const date = new Date(iso)

    const result = {
      unixtime: date.getTime()
    }

    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(result))
  } 
  else {
    res.writeHead(404)
    res.end()
  }
})

server.listen(port)
