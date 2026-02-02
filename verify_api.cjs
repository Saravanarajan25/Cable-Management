const http = require('http');

const domain = 'localhost';
const port = 3001;

function request(path, method, body = null, token = null) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: domain,
            port: port,
            path: path,
            method: method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }

        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                if (res.statusCode >= 200 && res.statusCode < 300) {
                    try {
                        resolve(JSON.parse(data));
                    } catch (e) {
                        resolve(data);
                    }
                } else {
                    reject({ statusCode: res.statusCode, body: data });
                }
            });
        });

        req.on('error', (e) => reject(e));
        if (body) {
            req.write(JSON.stringify(body));
        }
        req.end();
    });
}

async function runTests() {
    console.log('--- Starting Comprehensive API Verification ---');
    try {
        const now = new Date();
        const month = now.getMonth() + 1;
        const year = now.getFullYear();

        // 1. Test Login
        console.log('1. Testing Login...');
        const loginRes = await request('/api/login', 'POST', { username: 'admin', password: 'admin123' });
        const token = loginRes.token;
        console.log('   ✅ Login successful.');

        // 2. Test Dashboard Stats
        console.log(`2. Testing Dashboard Stats (Month: ${month}, Year: ${year})...`);
        const stats = await request(`/api/dashboard/stats?month=${month}&year=${year}`, 'GET', null, token);
        console.log('   ✅ Stats:', stats);

        // 3. Test Payments List (All Homes with status)
        console.log(`3. Testing GET /api/payments?month=${month}&year=${year}...`);
        const payments = await request(`/api/payments?month=${month}&year=${year}`, 'GET', null, token);
        console.log(`   ✅ Received ${payments.length} home payment records.`);

        // 4. Test Single Home Search
        if (payments.length > 0) {
            const homeId = payments[0].home_id;
            console.log(`4. Testing GET /api/homes/${homeId}...`);
            const home = await request(`/api/homes/${homeId}`, 'GET', null, token);
            console.log(`   ✅ Home found: ${home.customer_name}`);
        }

        // 5. Test Mark Paid
        console.log('5. Testing Mark Paid /api/payments/mark-paid...');
        const markRes = await request('/api/payments/mark-paid', 'POST', { home_id: 101, month: month, year: year }, token);
        console.log(`   ✅ Mark paid success. Status: ${markRes.status}`);

        // 6. Test Excel Export Header
        console.log('6. Testing Excel Export Download (Check Headers)...');
        return new Promise((resolve, reject) => {
            const options = {
                hostname: domain,
                port: port,
                path: `/api/export/excel?month=${month}&year=${year}&status=all`,
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            };
            const req = http.request(options, (res) => {
                if (res.statusCode === 200 && res.headers['content-type'].includes('spreadsheetml')) {
                    console.log('   ✅ Excel export successful (received correct content type).');
                    resolve();
                } else {
                    reject(`   ❌ Excel export failed. Status: ${res.statusCode}, Content-Type: ${res.headers['content-type']}`);
                }
            });
            req.on('error', (e) => reject(e));
            req.end();
        }).then(() => {
            console.log('\n--- All Core API Verifications Passed ---');
        });

    } catch (e) {
        console.error('\n--- API Verification Failed ---');
        console.error(e);
        process.exit(1);
    }
}

runTests();
