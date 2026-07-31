import { NextResponse } from 'next/server';
export async function POST(request: Request) { const data = await request.json(); if (data.website) return NextResponse.json({ ok: true }); console.info('Quote submission ready for Sanity/Resend integration', data); return NextResponse.json({ ok: true }); }
