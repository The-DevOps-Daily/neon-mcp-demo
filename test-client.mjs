import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

const base = process.argv[2];
const url = new URL(base.replace(/\/$/, '') + '/mcp');
const client = new Client({ name: 'devops-daily-test', version: '1.0.0' });
const transport = new StreamableHTTPClientTransport(url);

const t0 = Date.now();
await client.connect(transport);
console.log('connect (initialize + handshake):', Date.now() - t0, 'ms');

const tools = await client.listTools();
console.log('tools/list:', tools.tools.map((t) => t.name).join(', '));

let t = Date.now();
let r = await client.callTool({ name: 'create_contact', arguments: { name: 'Ada Lovelace', email: 'ada@example.com', company: 'Analytical Engines', notes: 'first programmer' } });
console.log('create_contact (' + (Date.now() - t) + 'ms):', r.content[0].text.replace(/\s+/g,' ').slice(0,140));

t = Date.now();
r = await client.callTool({ name: 'create_contact', arguments: { name: 'Grace Hopper', email: 'grace@example.com', company: 'US Navy', notes: 'coined debugging' } });
console.log('create_contact 2 (' + (Date.now() - t) + 'ms) ok');

t = Date.now();
r = await client.callTool({ name: 'search_contacts', arguments: { query: 'navy' } });
console.log('search_contacts "navy" (' + (Date.now() - t) + 'ms):', r.content[0].text.replace(/\s+/g,' ').slice(0,200));

t = Date.now();
r = await client.callTool({ name: 'search_contacts', arguments: {} });
console.log('search_contacts all (' + (Date.now() - t) + 'ms):', r.content[0].text.replace(/\s+/g,' ').slice(0,80));

await client.close();
console.log('OK');
