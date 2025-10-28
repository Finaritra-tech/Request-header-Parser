// index.js
// where your node app starts

// init project
require('dotenv').config();
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC
var cors = require('cors');
app.use(cors({ optionsSuccessStatus: 200 })); // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get('/', function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// your first API endpoint...
app.get('/api/hello', function (req, res) {
  res.json({ greeting: 'hello API' });
});

app.set('trust proxy', true); 

function extractIpAddress(ip) {

  if (ip.startsWith('::ffff:')) {

    return ip.substring(7);
  }
  
  if (ip === '::1') {
    return '127.0.0.1';
  }

  return ip;
}

app.get('/api/whoami', (req, res) => {
 
  const rawIp = req.ip; 
  
  
  const finalIp = extractIpAddress(rawIp); 
  
  
  const language = req.headers['accept-language'];
  const software = req.headers['user-agent'];

  res.json({
    ipaddress: finalIp, 
    language: language,
    software: software,
  });
});
// listen for requests :)
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
