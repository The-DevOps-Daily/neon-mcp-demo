import 'dotenv/config';
// Verify the MCP_TOKEN gate on /mcp using Hono's app.request() (no server).
process.env.MCP_TOKEN = 'secret-123';
const { default: app } = await import('./src/index.js');

const post = (headers: Record<string, string> = {}) =>
  app.request('/mcp', {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', ...headers },
    body: JSON.stringify({ jsonrpc: '2.0', method: 'ping', id: 1 }),
  });

let r = await post();
console.log('no header       ->', r.status, r.status === 401 ? 'OK (rejected)' : 'FAIL');
r = await post({ authorization: 'Bearer wrong' });
console.log('wrong token     ->', r.status, r.status === 401 ? 'OK (rejected)' : 'FAIL');
r = await post({ authorization: 'Bearer secret-123' });
console.log('right token     ->', r.status, r.status !== 401 ? 'OK (passed gate)' : 'FAIL');
delete process.env.MCP_TOKEN;
r = await post();
console.log('token unset     ->', r.status, r.status !== 401 ? 'OK (open demo mode)' : 'FAIL');
process.exit(0);
