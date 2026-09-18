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

async function runHealthCheck() {
  console.log('====================================================');
  console.log('  LEVROUN MONGODB ATLAS CONNECTIVITY HEALTH CHECK   ');
  console.log('====================================================\n');

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('❌ FAILED: MONGODB_URI is not set in environment.');
    process.exit(1);
  }

  // Mask password for safe logging
  const maskedUri = uri.replace(/\/\/(.*?):(.*?)@/, '//$1:****@');
  console.log(`🔗 Target Connection String: ${maskedUri}`);

  try {
    const startTime = Date.now();
    console.log('⏳ Connecting to MongoDB Atlas...');
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
    });
    const duration = Date.now() - startTime;

    console.log(`✅ Connected successfully in ${duration}ms!`);
    console.log(`📂 Connected Database: "${mongoose.connection.name}"`);
    console.log(`🌐 Cluster Host: ${mongoose.connection.host}`);
    console.log(`⚡ ReadyState: ${mongoose.connection.readyState} (1 = connected)\n`);

    // Ping test
    console.log('📡 Pinging database admin...');
    const pingResult = await mongoose.connection.db!.admin().ping();
    console.log('✅ Ping response:', pingResult);

    // List collections
    const collections = await mongoose.connection.db!.listCollections().toArray();
    console.log(`📚 Existing Collections (${collections.length}):`, collections.map((c) => c.name));

    // Test Contact model
    console.log('\n🧪 Testing Contact Model CRUD...');
    const ContactSchema = new mongoose.Schema(
      {
        name: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String },
        message: { type: String, required: true },
        status: { type: String, default: 'unread' },
        submittedAt: { type: Date, default: Date.now },
      },
      { timestamps: true }
    );
    const Contact = mongoose.models.ContactTest || mongoose.model('ContactTest', ContactSchema, 'contacts');

    const testContact = await Contact.create({
      name: 'Verification Probe',
      email: 'verify@levroun.com',
      phone: '+91 9876543210',
      message: 'Automated Atlas database connectivity check.',
      status: 'read',
    });
    console.log(`✅ Contact created with ID: ${testContact._id}`);

    const retrieved = await Contact.findById(testContact._id);
    if (!retrieved) throw new Error('Could not retrieve created contact');
    console.log(`✅ Verified created contact query by ID: ${retrieved.name}`);

    // Clean up test contact
    await Contact.deleteOne({ _id: testContact._id });
    console.log('✅ Cleaned up probe contact record.');

    // Test Visitor model
    console.log('\n🧪 Testing Visitor Model CRUD...');
    const VisitorSchema = new mongoose.Schema(
      {
        sessionId: { type: String, required: true },
        page: { type: String, required: true },
        deviceType: { type: String, default: 'desktop' },
        referrer: { type: String },
        ip: { type: String },
        visitedAt: { type: Date, default: Date.now },
      },
      { timestamps: true }
    );
    const Visitor = mongoose.models.VisitorTest || mongoose.model('VisitorTest', VisitorSchema, 'visitors');

    const testVisitor = await Visitor.create({
      sessionId: 'probe_session_atlas_test',
      page: '/healthcheck',
      deviceType: 'desktop',
      ip: '127.0.0.1',
    });
    console.log(`✅ Visitor record created with ID: ${testVisitor._id}`);
    await Visitor.deleteOne({ _id: testVisitor._id });
    console.log('✅ Cleaned up probe visitor record.');

    console.log('\n====================================================');
    console.log('  🎉 ALL MONGODB ATLAS TESTS PASSED SUCCESSFULLY!    ');
    console.log('====================================================\n');
  } catch (err) {
    console.error('❌ HEALTH CHECK FAILED:', err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected cleanly from MongoDB Atlas.');
  }
}

runHealthCheck();
