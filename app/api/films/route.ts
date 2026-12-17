import { db } from "@/lib/db";
import { NextResponse } from "next/server";

const TIME_FORMAT = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/;

// API request to add screenings to the database. Exists at: http://localhost:3000/api/films
// POST can be done with {"filmId": 1, "roomId": 1, "startTime": "2026-12-15T13:00"} in JSON body to test
// only the API endpoint, decoupling front-end and back-end for testing purposes
export async function POST(request: Request) {

    // if malformed, don't crash...give us null for error handling
    const body = await request.json().catch(() => null);

    // malformed body, handle gracefully
    if (!body) {
        return NextResponse.json({error: "Invalid request body"}, {status: 400});
    }

    const filmId = Number(body.filmId);
    const roomId = Number(body.roomId);
    const start = String(body.startTime ?? "").replace("T", " "); // normalize to "YYYY-MM-DD HH:MM"

    // ensure filmId, roomId, and start are all valid
    if (!Number.isInteger(filmId) || !Number.isInteger(roomId) || !TIME_FORMAT.test(start)) {
        return NextResponse.json({error: "Choose a film, a room, and a start time."}, {status: 400});
    }

    // insert the screening into the database. Automatically selects from film
    const insertScreening = db.prepare(
        `INSERT INTO screenings (film_id, room_id, start_time, end_time)
        SELECT id, @roomId, @start,
            strftime('%Y-%m-%d %H:%M', @start, '+' || duration_minutes || ' minutes')
        FROM films
        WHERE id = @filmId`);

        try {
            const result = insertScreening.run({roomId, start, filmId});

            // If we didn't add the screening, return an error
            if (result.changes === 0) {
                return NextResponse.json({error: "Could not add screening."}, {status: 400});
            }

            // Screening successfully added. Return success message
            return NextResponse.json({
                message: "Screening successfully added!",
                id: result.lastInsertRowid
            });

        }

        // error; return the error
        catch (error) {
            console.error("Error inserting screening: ", error);
            return NextResponse.json({error: "Could not add a screening, a screening already exists during this time."}, {status: 409})
        }

}