require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('./config/db');

(async () => {
  try {
    await connectDB();
    const TestModel = mongoose.model('connection_test', new mongoose.Schema({ key: String, value: String }));
    const inserted = await TestModel.create({ key: 'test', value: 'connection_success' });
    console.log('Inserted document ID:', inserted._id.toString());

    const found = await TestModel.findOne({ key: 'test' }).lean();
    console.log('Read document:', found);

    const admin = mongoose.connection.db.admin();
    const dbs = await admin.listDatabases();
    console.log('Databases:', dbs.databases.map(d => d.name));

    await TestModel.deleteOne({ _id: inserted._id });
    console.log('Cleanup done.');

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Test error:', err);
    process.exit(1);
  }
})();