const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const server = http.createServer((req, res) => {
    // Add CORS headers just in case
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    const parsed = url.parse(req.url, true);
    
    // MOCK: Auth API
    if (parsed.pathname === '/api/auth.php') {
        res.writeHead(200, {'Content-Type': 'application/json'});
        if (parsed.query.action === 'login' || parsed.query.action === 'check') {
            return res.end(JSON.stringify({ success: true, data: { role: 'admin', full_name: 'John Doe' } }));
        }
        return res.end(JSON.stringify({ success: true, message: 'Success' }));
    }

    // MOCK: Payments API
    if (parsed.pathname === '/api/payments.php') {
        res.writeHead(200, {'Content-Type': 'application/json'});
        if (parsed.query.action === 'summary') {
            return res.end(JSON.stringify({
                success: true,
                data: {
                    totals: { total_collected: 342000, total_pending: 125000, total_transactions: 48 },
                    total_students: 215,
                    recent: [
                        { id: 1, receipt_no: 'RCP-2026-V1A2', student_name: 'David Brown', amount_paid: 45000, due_amount: 0, payment_date: '2026-04-14', status: 'paid', fee_type: 'Tuition Fee' },
                        { id: 2, receipt_no: 'RCP-2026-Z9X8', student_name: 'Emma Garcia', amount_paid: 15000, due_amount: 25000, payment_date: '2026-04-13', status: 'partial', fee_type: 'Hostel Fee' }
                    ],
                    status_counts: [
                        { status: 'paid', cnt: 32 },
                        { status: 'partial', cnt: 12 },
                        { status: 'pending', cnt: 4 }
                    ]
                }
            }));
        }
        // POST Handler for recording payments
        if (req.method === 'POST') {
            return res.end(JSON.stringify({ 
                success: true, 
                message: 'Payment recorded successfully', 
                data: { 
                    receipt_no: 'RCP-2026-N' + Math.floor(Math.random() * 9000),
                    student_name: 'Manual Entry' 
                } 
            }));
        }

        // Return dummy regular payments list
        return res.end(JSON.stringify({ success: true, data: [
            { id: 1, receipt_no: 'RCP-2026-V1A2', student_name: 'David Brown', student_email: 'david@student.com', student_roll: '201', amount_paid: 45000, due_amount: 0, payment_date: '2026-04-14', status: 'paid', fee_type: 'Tuition Fee', payment_method: 'online' },
            { id: 2, receipt_no: 'RCP-2026-Z9X8', student_name: 'Emma Garcia', student_email: 'emma@student.com', student_roll: '202', amount_paid: 15000, due_amount: 25000, payment_date: '2026-04-13', status: 'partial', fee_type: 'Hostel Fee', payment_method: 'cash' },
            { id: 3, receipt_no: 'RCP-2026-L5P4', student_name: 'Sophia Lee', student_email: 'sophia@student.com', student_roll: '203', amount_paid: 10000, due_amount: 5000, payment_date: '2026-04-10', status: 'partial', fee_type: 'Library Fee', payment_method: 'bank_transfer' }
        ]}));
    }

    // MOCK: Students API
    if (parsed.pathname === '/api/students.php') {
        res.writeHead(200, {'Content-Type': 'application/json'});
        return res.end(JSON.stringify({ success: true, data: [
            { id: 1, student_id: 'STU-201', full_name: 'David Brown', email: 'david@student.com', phone: '9876543220', total_paid: 45000, total_due: 0, total_transactions: 2, created_at: '2026-02-05' },
            { id: 2, student_id: 'STU-202', full_name: 'Emma Garcia', email: 'emma@student.com', phone: '9876543221', total_paid: 15000, total_due: 25000, total_transactions: 1, created_at: '2026-02-12' },
            { id: 3, student_id: 'STU-203', full_name: 'Sophia Lee', email: 'sophia@student.com', phone: '9876543222', total_paid: 10000, total_due: 5000, total_transactions: 3, created_at: '2026-03-01' }
        ]}));
    }

    // ROUTER: Serve static files
    let filePath = '.' + decodeURIComponent(parsed.pathname);
    if (filePath === './') filePath = './index.html';
    
    const extname = path.extname(filePath);
    const mimeTypes = {
        '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2'
    };
    const contentType = mimeTypes[extname] || 'application/octet-stream';

    fs.readFile(filePath, (err, content) => {
        if (err) {
            if(err.code === 'ENOENT') {
                res.writeHead(404);
                res.end("404 Not Found");
            } else {
                res.writeHead(500);
                res.end("500 Server Error");
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(3000, () => {
    console.log('Mock Node.js Backend Server running magically at http://localhost:3000/');
});
