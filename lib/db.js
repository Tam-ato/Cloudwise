import { MongoClient } from "mongodb";


let client;

export async function scenarios() {
  client ??= new MongoClient(process.env.MONGODB_URI).connect()
    .catch((e) => { client = undefined; throw e; });
  return (await client).db("cloudwise").collection("scenarios");
}

