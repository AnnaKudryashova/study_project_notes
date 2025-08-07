import {MongoClient} from 'mongodb'

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url, { auth: { username: 'admin', password: 'password' } });

const dbName = 'notes';

async function getCollection() {
  await client.connect();
  console.log('Connected successfully to server');
  const db = client.db(dbName);

  return db.collection('notes');
}

export default getCollection;