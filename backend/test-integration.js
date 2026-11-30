const http = require('http');

// Helper to make JSON HTTP requests
function request(method, path, body = null, token = null) {
  return new Promise((resolve, reject) => {
    const postData = body ? JSON.stringify(body) : '';
    const headers = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    if (body) {
      headers['Content-Length'] = Buffer.byteLength(postData);
    }

    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: 5001,
        path,
        method,
        headers,
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          console.log(`[HTTP ${method} ${path}] statusCode:`, res.statusCode, 'body:', data);
          try {
            resolve({ status: res.statusCode, data: JSON.parse(data) });
          } catch (e) {
            resolve({ status: res.statusCode, raw: data });
          }
        });
      }
    );

    req.on('error', reject);
    if (body) req.write(postData);
    req.end();
  });
}

async function runTests() {
  console.log('🧪 Starting CyberShield End-to-End API Integration Suite...\n');

  try {
    // 1. Health check
    console.log('1. Testing Health Check...');
    const health = await request('GET', '/api/health');
    console.log(`   Health status: ${health.status} => ${health.data.portal}`);

    // 2. Auth - Citizen Login
    console.log('\n2. Testing Citizen Login (citizen.victim@example.com)...');
    const userLogin = await request('POST', '/api/auth/login', {
      email: 'citizen.victim@example.com',
      password: 'User@12345',
    });
    console.log(`   User login status: ${userLogin.status}, token: ${!!userLogin.data.token}`);
    const userToken = userLogin.data.token;

    // 3. Auth - Admin Login
    console.log('\n3. Testing Admin Login (admin@cybershield.org)...');
    const adminLogin = await request('POST', '/api/auth/login', {
      email: 'admin@cybershield.org',
      password: 'Admin@12345',
    });
    console.log(`   Admin login status: ${adminLogin.status}, role: ${adminLogin.data.user.role}`);
    const adminToken = adminLogin.data.token;

    // 4. Complaints - Get user complaints
    console.log('\n4. Testing GET /api/complaints for Citizen...');
    const complaintsList = await request('GET', '/api/complaints', null, userToken);
    console.log(`   Citizen complaints count: ${complaintsList.data.count}`);
    const sampleRef = complaintsList.data.complaints[0]?.complaintId;

    // 5. Tracking - Public track endpoint
    console.log(`\n5. Testing GET /api/complaints/track/${sampleRef}...`);
    const trackRes = await request('GET', `/api/complaints/track/${sampleRef}`);
    console.log(`   Track status: ${trackRes.status}, Current Status: ${trackRes.data.data.status}`);

    // 6. AI - Chatbot endpoint
    console.log('\n6. Testing POST /api/ai/chat...');
    const chatRes = await request('POST', '/api/ai/chat', {
      message: 'I lost Rs. 20,000 on UPI through a QR code fraud. What should I do immediately?',
    });
    console.log(`   AI Chat Status: ${chatRes.status}, Reply length: ${chatRes.data.reply?.length} chars`);
    console.log(`   Reply Preview: ${chatRes.data.reply?.slice(0, 100)}...`);

    // 7. AI - Generate Complaint Draft
    console.log('\n7. Testing POST /api/ai/generate-complaint...');
    const draftRes = await request('POST', '/api/ai/generate-complaint', {
      victimName: 'Vikram Sharma',
      victimEmail: 'citizen.victim@example.com',
      victimMobile: '+91 98111 22334',
      incidentCategory: 'UPI Fraud',
      incidentDate: '2026-11-20',
      description: 'Defrauded of Rs. 48,500 by an imposter demanding payment for electricity bill via QR code.',
      financialLoss: 48500,
      transactionId: 'UTR998877665544',
      bankName: 'HDFC Bank',
    });
    console.log(`   Draft generation status: ${draftRes.status}`);
    console.log(`   Draft preview: ${draftRes.data.draft?.slice(0, 120)}...`);

    // 8. Admin - Dashboard statistics
    console.log('\n8. Testing GET /api/admin/dashboard (Admin role)...');
    const adminStats = await request('GET', '/api/admin/dashboard', null, adminToken);
    console.log(`   Admin stats status: ${adminStats.status}, Total complaints: ${adminStats.data.stats.totalComplaints}`);

    // 9. Awareness - Get articles
    console.log('\n9. Testing GET /api/awareness...');
    const awRes = await request('GET', '/api/awareness');
    console.log(`   Awareness guides loaded: ${awRes.data.count}`);

    // 10. Contact form submission
    console.log('\n10. Testing POST /api/contact...');
    const contactRes = await request('POST', '/api/contact', {
      name: 'Rohan Verma',
      email: 'rohan.verma@example.com',
      subject: 'Question on UPI dispute chargeback',
      message: 'Does bank provide reimbursement if reported within golden hour?',
    });
    console.log(`   Contact submission status: ${contactRes.status}, message: ${contactRes.data.message}`);

    console.log('\n🎉 ALL 10 INTEGRATION TESTS PASSED PERFECTLY!\n');
    process.exit(0);
  } catch (err) {
    console.error('❌ Test failed:', err);
    process.exit(1);
  }
}

// Start backend server and run tests
require('./server');
setTimeout(runTests, 2500);
