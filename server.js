const express = require('express');
const os = require('os');

const app = express();
const PORT = 3000;

// Route for the homepage
app.get('/', (req, res) => {
  const currentTime = new Date().toLocaleString();
  const hostname = os.hostname();
  
  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>AWS EC2 Application</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          margin: 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .container {
          background: white;
          padding: 40px;
          border-radius: 10px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
          text-align: center;
          max-width: 600px;
        }
        h1 {
          color: #333;
          margin: 0 0 20px 0;
          font-size: 2.5em;
        }
        .info-box {
          background: #f5f5f5;
          padding: 20px;
          margin: 20px 0;
          border-radius: 5px;
          border-left: 4px solid #667eea;
        }
        .info-item {
          margin: 15px 0;
          font-size: 1.1em;
        }
        .label {
          font-weight: bold;
          color: #667eea;
        }
        .value {
          color: #333;
          margin-top: 5px;
        }
        footer {
          margin-top: 30px;
          color: #666;
          font-size: 0.9em;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Hello from EC2 and Sanjay</h1>
        
        <div class="info-box">
          <div class="info-item">
            <div class="label">My first AWS deployment</div>
          </div>
          
          <div class="info-item">
            <div class="label">📅 Current Server Time:</div>
            <div class="value">${currentTime}</div>
          </div>
          
          <div class="info-item">
            <div class="label">🖥️ Server Hostname:</div>
            <div class="value">${hostname}</div>
          </div>
        </div>
        
        <footer>
          <p>✅ Your Node.js/Express application is running successfully!</p>
        </footer>
      </div>
    </body>
    </html>
  `;
  
  res.send(htmlContent);
});

// Health check endpoint (useful for monitoring)
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Application is running' });
});

// Start the server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📍 Listening on 0.0.0.0:${PORT}`);
  console.log(`🌐 Access the application at: http://localhost:${PORT}`);
  console.log(`💡 Press Ctrl+C to stop the server`);
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...');
  process.exit(0);
});
