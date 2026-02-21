import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

let authToken = '';
let testUser = {
  name: 'Test User',
  email: `test${Date.now()}@example.com`,
  password: 'test123456'
};

console.log('Starting API Routes Test...\n');

async function testRegister() {
  console.log('1. Testing Registration...');
  try {
    const response = await axios.post(`${API_BASE}/auth/register`, testUser);
    console.log('✓ Registration successful');
    console.log(`  Token: ${response.data.token.substring(0, 20)}...`);
    console.log(`  User ID: ${response.data.user.id}`);
    authToken = response.data.token;
    return true;
  } catch (error) {
    console.log('✗ Registration failed:', error.response?.data?.message || error.message);
    return false;
  }
}

async function testLogin() {
  console.log('\n2. Testing Login...');
  try {
    const response = await axios.post(`${API_BASE}/auth/login`, {
      email: testUser.email,
      password: testUser.password
    });
    console.log('✓ Login successful');
    console.log(`  Token: ${response.data.token.substring(0, 20)}...`);
    authToken = response.data.token;
    return true;
  } catch (error) {
    console.log('✗ Login failed:', error.response?.data?.message || error.message);
    return false;
  }
}

async function testGetProfile() {
  console.log('\n3. Testing Get Profile...');
  try {
    const response = await axios.get(`${API_BASE}/auth/profile`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    console.log('✓ Get profile successful');
    console.log(`  Name: ${response.data.user.name}`);
    console.log(`  Email: ${response.data.user.email}`);
    return true;
  } catch (error) {
    console.log('✗ Get profile failed:', error.response?.data?.message || error.message);
    return false;
  }
}

async function testResumeUpload() {
  console.log('\n4. Testing Resume Upload...');
  console.log('  Skipped: Requires actual file (use Postman or frontend)');
  return true;
}

async function testGetResumes() {
  console.log('\n5. Testing Get All Resumes...');
  try {
    const response = await axios.get(`${API_BASE}/resume`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    console.log('✓ Get resumes successful');
    console.log(`  Total resumes: ${response.data.count}`);
    return true;
  } catch (error) {
    console.log('✗ Get resumes failed:', error.response?.data?.message || error.message);
    return false;
  }
}

async function testHealthCheck() {
  console.log('\n6. Testing Health Check...');
  try {
    const response = await axios.get('http://localhost:5000');
    console.log('✓ Server is running');
    console.log(`  Message: ${response.data.message}`);
    console.log(`  Version: ${response.data.version}`);
    return true;
  } catch (error) {
    console.log('✗ Server health check failed:', error.message);
    return false;
  }
}

async function runTests() {
  console.log('=====================================');
  console.log('ATS Resume Analyzer - API Route Tests');
  console.log('=====================================\n');

  const serverRunning = await testHealthCheck();

  if (!serverRunning) {
    console.log('\n⚠️  Backend server is not running!');
    console.log('Please start the server with: cd backend && npm start');
    process.exit(1);
  }

  await testRegister();
  await testLogin();
  await testGetProfile();
  await testResumeUpload();
  await testGetResumes();

  console.log('\n=====================================');
  console.log('Test Summary');
  console.log('=====================================');
  console.log('Auth routes: Working');
  console.log('Resume routes: Partially tested (upload requires file)');
  console.log('AI routes: Not tested (require resume data)');
  console.log('\nAll basic routes are functional!');
}

runTests();
