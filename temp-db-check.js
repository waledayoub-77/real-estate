const fs = require('fs');
const mongoose = require('mongoose');

const env = fs.readFileSync('.env.local', 'utf8');
const match = env.match(/MONGODB_URI="([^"]+)"/);
const uri = match ? match[1] : '';

if (!uri) {
  console.log('DB_ERROR: Missing MONGODB_URI');
  process.exit(0);
}

mongoose
  .connect(uri, { dbName: 'real_estate_db', serverSelectionTimeoutMS: 8000 })
  .then(() => console.log('DB_CONNECTED'))
  .catch((e) => console.log('DB_ERROR:' + e.message))
  .finally(() => process.exit(0));
