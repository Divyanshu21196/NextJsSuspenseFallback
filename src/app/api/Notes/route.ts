import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFile = path.join(process.cwd(), 'data', 'NotesData.json');

export async function GET() {
  try {
    const data = fs.readFileSync(dataFile, 'utf-8');
    
    await new Promise(resolve => setTimeout(resolve, 5000));
    return NextResponse.json(JSON.parse(data));
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read notes.' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = fs.existsSync(dataFile)
      ? JSON.parse(fs.readFileSync(dataFile, 'utf-8'))
      : [];
    data.push(body);
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add note.' }, { status: 500 });
  }
}
