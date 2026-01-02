import http from 'http';
import 'dotenv/config';

const PORT = process.env.PORT;

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    
    if (req.url === '/status' && req.method === 'GET') {
        res.statusCode = 200;
        res.end(JSON.stringify({ status: "Online", message: "Server is healthy" }));
    } 
    
    else if (req.url === '/version' && req.method === 'GET') {
        res.statusCode = 200;
        res.end(JSON.stringify({ version: "1.0.0" }));
    }
    // Route 3: 404 Catch-all
    else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Resource not found" }));
    }
});

server.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});