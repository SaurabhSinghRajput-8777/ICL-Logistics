import { neon } from '@neondatabase/serverless';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      firstName, 
      lastName, 
      email, 
      phone, 
      companyName, 
      serviceRequired, 
      message 
    } = body;

    // Basic validation
    if (!firstName || !email) {
      return NextResponse.json(
        { error: 'First name and email are required.' },
        { status: 400 }
      );
    }

    if (!process.env.DATABASE_URL) {
      console.error("DATABASE_URL is not set.");
      return NextResponse.json(
        { error: 'Server configuration error.' },
        { status: 500 }
      );
    }

    const sql = neon(process.env.DATABASE_URL);

    // Ensure the table exists
    await sql`
      CREATE TABLE IF NOT EXISTS quotes (
        id SERIAL PRIMARY KEY,
        first_name VARCHAR(255) NOT NULL,
        last_name VARCHAR(255),
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        company_name VARCHAR(255),
        service_required VARCHAR(255),
        message TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // Insert the data
    await sql`
      INSERT INTO quotes (
        first_name, 
        last_name, 
        email, 
        phone, 
        company_name, 
        service_required, 
        message
      ) VALUES (
        ${firstName}, 
        ${lastName || null}, 
        ${email}, 
        ${phone || null}, 
        ${companyName || null}, 
        ${serviceRequired || null}, 
        ${message || null}
      )
    `;

    return NextResponse.json({ success: true, message: 'Quote request submitted successfully.' });
  } catch (error) {
    console.error('Error submitting quote:', error);
    return NextResponse.json(
      { error: 'An error occurred while submitting your request.' },
      { status: 500 }
    );
  }
}
