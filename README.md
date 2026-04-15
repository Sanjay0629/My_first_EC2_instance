# AWS EC2 Hello Application

A beginner-friendly Node.js/Express web application designed for learning and deploying on AWS EC2 instances.

## 🌟 Features

- Simple homepage displaying "Hello from EC2"
- Shows current server time
- Displays server hostname
- Professional, responsive UI with styling
- Health check endpoint for monitoring
- Listens on `0.0.0.0` for public EC2 access

## 📋 Prerequisites

Before you start, ensure you have:

- An AWS EC2 instance (Ubuntu or Amazon Linux recommended)
- SSH access to your EC2 instance
- Internet connectivity for downloading packages

## 🚀 Installation & Setup

### Step 1: Install Node.js

**For Ubuntu/Debian:**
```bash
# Update package manager
sudo apt-get update

# Install Node.js and npm (includes npm)
sudo apt-get install -y nodejs npm

# Verify installation
node --version
npm --version
```

**For Amazon Linux 2:**
```bash
# Install Node.js 18 (LTS)
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -

# Install Node.js
sudo yum install -y nodejs

# Verify installation
node --version
npm --version
```

### Step 2: Clone or Upload the Project

**Option A: Using Git (if Git is installed)**
```bash
git clone <your-repository-url>
cd EC2_instance_project
```

**Option B: Using SCP (from your local machine)**
```bash
# Upload to your EC2 instance
scp -i your-key.pem -r EC2_instance_project/ ec2-user@your-instance-ip:/home/ec2-user/

# Then SSH into your instance and navigate
ssh -i your-key.pem ec2-user@your-instance-ip
cd EC2_instance_project
```

### Step 3: Install Dependencies

```bash
npm install
```

This will install Express.js and all required dependencies specified in `package.json`.

### Step 4: Run the Application

```bash
npm start
```

You should see output like:
```
🚀 Server is running on port 3000
📍 Listening on 0.0.0.0:3000
🌐 Access the application at: http://localhost:3000
💡 Press Ctrl+C to stop the server
```

### Step 5: Access the Application

Open your browser and navigate to:
```
http://your-ec2-instance-public-ip:3000
```

You should see the homepage with "Hello from EC2" and server information.

## 📝 API Endpoints

- **`GET /`** - Homepage with server information
- **`GET /health`** - Health check endpoint (returns JSON status)

## 🔧 Running in the Background (Production)

To keep the application running even after disconnecting SSH, use `nohup` or `screen`:

**Using nohup:**
```bash
nohup npm start > app.log 2>&1 &
```

**Using screen:**
```bash
screen -S myapp
npm start
# Press Ctrl+A then D to detach
```

To stop the background process:
```bash
# Find the process ID
ps aux | grep node

# Kill the process
kill <process-id>
```

## 🔒 Security Considerations

1. **Open Port 3000 in Security Group:**
   - Go to AWS EC2 Console → Security Groups
   - Add an inbound rule:
     - Type: Custom TCP
     - Port Range: 3000
     - Source: 0.0.0.0/0 (or restrict to your IP)

2. **Use Environment Variables (Optional):**
   - Store sensitive data in environment variables
   - Never hardcode secrets

3. **Consider Using a Process Manager:**
   - PM2: `npm install -g pm2 && pm2 start server.js`
   - Systemd: Create a service file for auto-restart

## 📁 Project Structure

```
EC2_instance_project/
├── package.json      # Project dependencies and scripts
├── server.js         # Main Express server file
└── README.md         # This documentation file
```

## 🐛 Troubleshooting

**Port 3000 already in use:**
```bash
# Find the process using port 3000
lsof -i :3000

# Kill the process
kill -9 <process-id>
```

**Cannot connect to the application:**
- Check EC2 security group allows port 3000
- Verify server is running: `ps aux | grep node`
- Check server logs for errors

**npm command not found:**
- Ensure Node.js is properly installed
- Try: `sudo apt-get install -y nodejs npm` (Ubuntu)

## 📚 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [Node.js Documentation](https://nodejs.org/docs/)
- [AWS EC2 User Guide](https://docs.aws.amazon.com/ec2/)
- [Getting Started with AWS](https://www.aws.amazon.com/getting-started/)

## 💡 Next Steps

Once you have this running, try:

1. Modifying the HTML to add more content
2. Adding a new route (e.g., `/about`)
3. Using a database (MongoDB, PostgreSQL)
4. Deploying with PM2 or Docker
5. Setting up SSL/TLS with Let's Encrypt

## 📄 License

ISC License - feel free to use and modify for learning purposes.

## ✅ Happy Deploying!

You've successfully deployed your first application on AWS EC2! 🎉

For questions or issues, refer to the AWS and Node.js documentation links above.
