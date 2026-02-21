import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('=====================================');
console.log('Backend Setup Verification');
console.log('=====================================\n');

let issuesFound = 0;

console.log('1. Checking .env file...');
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  console.log('✓ .env file exists');

  const envContent = fs.readFileSync(envPath, 'utf-8');
  const requiredVars = [
    'MONGODB_URI',
    'JWT_SECRET',
    'CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET',
    'GEMINI_API_KEY'
  ];

  console.log('\n2. Checking required environment variables...');
  requiredVars.forEach(varName => {
    if (envContent.includes(varName)) {
      const value = envContent.match(new RegExp(`${varName}=(.+)`))?.[1]?.trim();
      if (value && value !== 'your_' && !value.includes('your_')) {
        console.log(`✓ ${varName} is set`);
      } else {
        console.log(`✗ ${varName} is set but appears to be a placeholder`);
        issuesFound++;
      }
    } else {
      console.log(`✗ ${varName} is missing`);
      issuesFound++;
    }
  });
} else {
  console.log('✗ .env file not found');
  console.log('  Please copy .env.example to .env and configure it');
  issuesFound++;
}

console.log('\n3. Checking uploads directory...');
const uploadsPath = path.join(__dirname, 'uploads');
if (fs.existsSync(uploadsPath)) {
  console.log('✓ uploads directory exists');
} else {
  console.log('✗ uploads directory not found');
  console.log('  Creating uploads directory...');
  fs.mkdirSync(uploadsPath);
  console.log('✓ uploads directory created');
}

console.log('\n4. Checking node_modules...');
const nodeModulesPath = path.join(__dirname, 'node_modules');
if (fs.existsSync(nodeModulesPath)) {
  console.log('✓ Dependencies installed');
} else {
  console.log('✗ node_modules not found');
  console.log('  Please run: npm install');
  issuesFound++;
}

console.log('\n=====================================');
console.log('Summary');
console.log('=====================================');

if (issuesFound === 0) {
  console.log('✓ All checks passed!');
  console.log('\nYou can now start the server with: npm start');
} else {
  console.log(`✗ Found ${issuesFound} issue(s)`);
  console.log('\nPlease fix the issues above before starting the server.');
  console.log('Refer to SETUP.md for detailed instructions.');
}

console.log('\n');
