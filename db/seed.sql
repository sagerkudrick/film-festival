-- Seed data for presentation/testing

-- Films
INSERT INTO films (title, duration_minutes) VALUES
('Pokemon', 60),
('The Matrix', 120),
('Blade Runner', 150);

-- Screening Rooms
INSERT INTO screening_rooms (name, capacity) VALUES
('Theatre 1', 120),
('Theatre 2', 150),
('Theatre 3', 200);

-- Screenings; which movie is in which room during what time
INSERT INTO screenings (film_id, room_id, start_time, end_time) VALUES
(1, 1, '2026-12-15 10:00', '2026-12-15 11:00'), -- Pokemon into theatre 1 
(1, 2, '2026-12-15 10:00', '2026-12-15 11:00'), -- Pokemon into theatre 2

(2, 1, '2026-12-15 11:00', '2026-12-15 13:00'); -- Matrix into theatre 1

-- Leaving Theatre 3 empty 

