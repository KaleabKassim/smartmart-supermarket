#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

console.log('🚀 Starting SmartMart Supermarket...\n');

// Check if database exists
const dbPath = path.join(__dirname, 'database', 'smartmart.db');
const dbExists = fs.existsSync(dbPath);

if (!dbExists) {
    console.log('📦 Database not found. Initializing...');
    
    // Run database initialization
    const initProcess = spawn('node', ['database/init.js'], {
        stdio: 'inherit',
        cwd: __dirname
    });

    initProcess.on('close', (code) => {
        if (code === 0) {
            console.log('✅ Database initialized successfully!\n');
            startServer();
        } else {
            console.error('❌ Database initialization failed');
            process.exit(1);
        }
    });
} else {
    console.log('✅ Database found. Starting server...\n');
    startServer();
}

function startServer() {
    // Start the main server
    const serverProcess = spawn('node', ['server.js'], {
        stdio: 'inherit',
        cwd: __dirname,
        env: { ...process.env, NODE_ENV: process.env.NODE_ENV || 'development' }
    });

    serverProcess.on('close', (code) => {
        console.log(`\n🛑 Server stopped with code ${code}`);
    });

    // Handle graceful shutdown
    process.on('SIGINT', () => {
        console.log('\n🛑 Shutting down gracefully...');
        serverProcess.kill('SIGINT');
    });

    process.on('SIGTERM', () => {
        console.log('\n🛑 Shutting down gracefully...');
        serverProcess.kill('SIGTERM');
    });
}