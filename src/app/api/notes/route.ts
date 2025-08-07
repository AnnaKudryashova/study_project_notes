import { NextResponse, NextRequest } from 'next/server';
import getCollection from "@/helpers/dbConnector";
import { ObjectId } from "mongodb";

export async function GET(req: NextRequest) {
  const collection = await getCollection();
  const findResult = await collection.find({}).toArray();

  return NextResponse.json(findResult);
}

export async function POST(req: NextRequest) {
  const collection = await getCollection();
  const newNote = await req.json();
  await collection.insertOne(newNote);

  return NextResponse.json({ status: "success" });
}

export async function PUT(req: NextRequest) {
  const collection = await getCollection();
  const updatedNote = await req.json();
  const _id = new ObjectId(updatedNote._id);
  delete updatedNote._id;
  await collection.updateOne({ _id }, { $set: updatedNote });
  console.log(updatedNote);

  return NextResponse.json({ status: "success" });
}
