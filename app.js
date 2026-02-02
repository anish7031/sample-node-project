// Importing required packages
const http = require('http');
const express = require('express');
const path = require('path');

const app = express();

// Set port
app.set('port', process.env.PORT || 3000);

// Set view engine and views folder
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'server', 'views'));

// Set public folder for static files
app.use(express.static(path.join(__dirname, 'public')));

// Import routes
require('./app/routes')(app);

// Create server
const server = http.createServer(app).listen(app.get('port'), () => {
  console.log(`The application is running on port ${app.get('port')}`);
});

module.exports = server;
