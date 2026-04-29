async function test() {
  const res = await fetch('http://localhost:5000/api/v1/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'test@example.com',
      password: 'newpassword123',
      fullName: 'Test User',
      role: 'STUDENT'
    })
  });
  const data = await res.json();
  console.log(JSON.stringify(data, null, 2));
}
test();
