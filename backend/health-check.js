import axios from 'axios';

const SERVER_URL = 'http://localhost:5000';

async function checkHealth() {
  console.log('Checking backend server health...\n');

  try {
    const response = await axios.get(SERVER_URL);
    console.log('✓ Server is running');
    console.log(`  URL: ${SERVER_URL}`);
    console.log(`  Message: ${response.data.message}`);
    console.log(`  Version: ${response.data.version}`);
    console.log(`  Documentation: ${SERVER_URL}/api-docs`);
    console.log('\n✓ Backend is healthy and ready to accept requests!');
    process.exit(0);
  } catch (error) {
    console.log('✗ Server is not responding');
    console.log(`  Error: ${error.message}`);
    console.log('\nPlease ensure:');
    console.log('  1. Backend server is running: cd backend && npm start');
    console.log('  2. MongoDB is connected');
    console.log('  3. .env file exists with correct configuration');
    console.log('  4. Port 5000 is not in use by another application');
    process.exit(1);
  }
}

checkHealth();
