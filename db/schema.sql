-- force foreign key constraints to be enforced
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS films (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL, -- not unique, for example: Aladdin 1992, 2019, etc.
    duration_minutes INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS screening_rooms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    capacity INTEGER NOT NULL
);

-- Create tables for screenins, linking films and screening rooms.
-- DATETIME is used to ensure no overlapping screenings in the same room; 
-- and dates contain more information that could be audited if ever necessary
CREATE TABLE IF NOT EXISTS screenings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    film_id INTEGER NOT NULL REFERENCES films(id),
    room_id INTEGER NOT NULL REFERENCES screening_rooms(id),

    start_time DATETIME NOT NULL,
    end_time DATETIME NOT NULL,

    CHECK (end_time > start_time) -- ensure end_time is actually after start time
);

-- Trigger to ensure we can't insert screenings that overlap in the same room.ABORT
-- Raises an error if you try to do such a thing; handled in the DB so it's a concrete
-- Exclusion and can't be removed or accidentally broken in the server code
CREATE TRIGGER IF NOT EXISTS prevent_screening_overlap
BEFORE INSERT ON screenings
BEGIN
    SELECT RAISE(ABORT, 'Room already has a screening scheduled during this time.')
    WHERE EXISTS (
        SELECT 1 
        FROM screenings
        WHERE room_id = NEW.room_id
        AND start_time < NEW.end_time
        AND end_time > NEW.start_time
    );
END