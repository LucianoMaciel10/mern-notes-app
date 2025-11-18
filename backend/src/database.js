  const mongoose = require('mongoose');

  const URI = process.env.MONGODB_URI ?? 'mongodb://localhost:27017/dbtest';

  mongoose.connect(URI)
    .then(() => console.log('✅ DB is connected'))
    .catch(err => console.error('❌ DB connection error:', err));
