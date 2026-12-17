import { db } from "@/lib/db";
import ScreeningCard from "@/components/ScreeningCard";
import ScreeningForm from "@/components/ScreeningForm";

export default function Screening() {

    // Return an array of all the screenings
    const screenings = db.prepare(`
        SELECT films.title, screenings.room_id, screenings.start_time, screenings.end_time 
        FROM screenings 
        join films on screenings.film_id = films.id
        ORDER BY screenings.start_time;
    `).all() as any[];

    // Return an array of all the films
    const films = db.prepare(`
        SELECT id, title, duration_minutes
        FROM films
        ORDER BY title;
    `).all() as any[];

    // Return an array of all the rooms
    const rooms = db.prepare(`
        SELECT rooms.name, rooms.id
        FROM screening_rooms AS rooms;
    `).all() as any[];

        console.log(films)
        console.log(rooms)

    return (
        <main className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-4xl mx-auto">

                <h1 className="text-3xl font-bold mb-8 text-gray-900">
                    Book a screening
                </h1>

                <ScreeningForm films={films} rooms={rooms} />

                {/* For every room (so we group by room) 
                    check if we have screenings in that room. 
                    If we do, create a ScreeningCard for each film in that room.*/}
               {rooms.map(room => {
                    
                    {/* See if we have any screenings in this room */}
                    const roomScreenings = screenings.filter(s => s.room_id === room.id);

                    return (
                        <section key={room.id} className="mt-8">
                            <h2 className="text-2xl font-semibold mb-3 text-gray-900">{room.name}</h2>

                            {/* No screenings in this room. Return that message */}
                            {roomScreenings.length === 0 ? (
                                <p className="text-gray-500">No screenings yet</p>
                            ) : (
                                // Ternary operator; we have screenings...so create ScreeningCards
                                // for each film in this room
                                <div className="space-y-4">
                                    {roomScreenings.map(s => (
                                        <ScreeningCard key={`${s.room_id}-${s.start_time}`} screen={s} />
                                    ))}
                                </div>
                            )}
                        </section>
                    );
                })}
  
            </div>
        </main>
    );

    
}