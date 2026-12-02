const http = require('http');
const fs = require('fs');

const mysrvr = http.createServer((req, res) => {
    const log = `${Date.now()} ${req.method} ${req.url}`;
    fs.appendFile('log.txt', log + '\n', (err) => {
        if (err) {
            return res.end('Some error occured');
        }
        res.end('Hello World\n');
    });
});

mysrvr.listen(3000, () => console.log('Server started on port 3000'));