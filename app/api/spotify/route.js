import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

export async function GET() {
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root', 
      password: '', 
      database: 'ebd-demo', 
      port: 3307  
    });

    const [rows] = await connection.execute(
      'SELECT track_name, CAST(streams AS UNSIGNED) as streams FROM spotify_songs ORDER BY streams DESC LIMIT 10'
    );
    
    await connection.end();
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}