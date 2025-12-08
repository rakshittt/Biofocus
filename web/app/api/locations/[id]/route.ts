import { NextResponse } from 'next/server';
import { getServerSession } from "next-auth/next";
import { authOptions } from "../../auth/[...nextauth]/route";
import pool from '@/lib/db';

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { id } = await params;
        // @ts-ignore
        const userId = session.user.id;

        const result = await pool.query('DELETE FROM locations WHERE id = $1 AND user_id = $2 RETURNING *', [id, userId]);

        if (result.rowCount === 0) {
            return NextResponse.json({ error: 'Location not found or unauthorized' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Location deleted' });
    } catch (error) {
        console.error('Error deleting location:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
