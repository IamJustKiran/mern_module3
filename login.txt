$ curl -i -c cookies.txt -X POST http://localhost:5000/customer/login -H "Content-Type: application/json" -d '{"username":"testuser","password":"testpassword"}'
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: text/html; charset=utf-8
Content-Length: 28
ETag: W/"1c-..."
Set-Cookie: connect.sid=s%3A...; Path=/; HttpOnly
Date: Mon, 30 Nov 2026 17:27:00 GMT
Connection: keep-alive

User successfully logged in
