const express = require('express');
const { exec } = require('child_process');
const app = express();

// Vulnerability 1: Uncontrolled command line (Command Injection)
app.get('/ping', (req, res) => {
  const host = req.query.host;
  exec('ping -c 1 ' + host, (err, stdout) => {
    if (err) return res.status(500).send('Error');
    res.send(stdout);
  });
});

// Vulnerability 2: Reflected Cross-Site Scripting (XSS)
app.get('/greet', (req, res) => {
  res.send('<h1>Hello ' + req.query.name + '</h1>');
});

module.exports = app;