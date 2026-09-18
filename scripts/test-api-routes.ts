import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';

// Load .env.local
function loadEnv() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf8');
    content.split('\n').forEach((line) => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let val = match[2] || '';
        if (val.length > 0 && val.charAt(0) === '"' && val.charAt(val.length - 1) === '"') {
          val = val.substring(1, val.length - 1);
        }
        if (val.length > 0 && val.charAt(0) === "'" && val.charAt(val.length - 1) === "'") {
          val = val.substring(1, val.length - 1);
        }
        process.env[key] = val.trim();
      }
    });
  }
}

loadEnv();

import { POST as handleContact } from '../src/app/api/contact/route';
import { POST as handleTrack } from '../src/app/api/track/route';
import Contact from '../src/lib/models/Contact';
import Visitor from '../src/lib/models/Visitor';

async function testRoutes() {
  console.log('Testing /api/contact route with real MongoDB Atlas...');

  const contactReq = new Request('http://localhost:3000/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Levroun Client',
      email: 'client@example.com',
      phone: '+91 9999999999',
      message: 'Looking for enterprise custom software development.',
    }),
  });

  const contactRes = await handleContact(contactReq);
  const contactData = await contactRes.json();
  console.log('Contact API response:', contactRes.status, contactData);

  if (contactRes.status !== 201 || !contactData.success) {
    throw new Error('Contact API did not return 201 success');
  }

  const savedContact = await Contact.findById(contactData.data.id);
  console.log('Verified saved contact in MongoDB Atlas:', savedContact?.name, savedContact?.email);

  console.log('\nTesting /api/track route with real MongoDB Atlas...');
  const trackReq = new Request('http://localhost:3000/api/track', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      'referer': 'https://google.com',
    },
    body: JSON.stringify({
      sessionId: 'test_session_123',
      page: '/services',
    }),
  });

  const trackRes = await handleTrack(trackReq as any);
  const trackData = await trackRes.json();
  console.log('Track API response:', trackRes.status, trackData);

  if (trackRes.status !== 200 || !trackData.ok) {
    throw new Error('Track API did not return 200 ok');
  }

  const savedVisitor = await Visitor.findOne({ sessionId: 'test_session_123' });
  console.log('Verified saved visitor in MongoDB Atlas:', savedVisitor?.sessionId, savedVisitor?.deviceType);

  // Clean up
  await Contact.deleteOne({ _id: savedContact?._id });
  await Visitor.deleteOne({ _id: savedVisitor?._id });
  console.log('\nCleaned up test records from MongoDB Atlas.');

  await mongoose.disconnect();
  console.log('API Route Integration Test Completed Successfully!');
}

testRoutes().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
