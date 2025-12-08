import { NextResponse } from 'next/server';
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";
import pool from '@/lib/db';

export async function GET(request: Request) {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        // @ts-ignore
        const userId = session.user.id;
        const { rows } = await pool.query('SELECT * FROM locations WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
        return NextResponse.json(rows);
    } catch (error) {
        console.error('Error fetching locations:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { name, lat, lon, displayName } = await request.json();
        // @ts-ignore
        const userId = session.user.id;

        const { rows } = await pool.query(
            'INSERT INTO locations (user_id, name, lat, lon, display_name) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [userId, name, lat, lon, displayName]
        );
        return NextResponse.json(rows[0], { status: 201 });
    } catch (error) {
        console.error('Error saving location:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
