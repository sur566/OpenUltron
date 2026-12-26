const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const who = process.argv[2];
const exp = process.argv[3];

if (!who || !exp || !Number.isFinite(Date.parse(exp))) {
  console.log('Usage: node scripts/generate-supporter-key.js "Name" YYYY-MM-DD');
  process.exit(1);
}

const privatePath = path.join(__dirname, '../private-keys/issuer-private.pem');
const privateKey = fs.readFileSync(privatePath, 'utf8');

const body = Buffer.from(JSON.stringify({ who, exp })).toString('base64url');
const signature = crypto.sign(null, Buffer.from(body), privateKey).toString('base64url');

console.log('\nYOUR ULTRON SUPPORTER KEY:\n');
console.log(`PRO1.${body}.${signature}`);
