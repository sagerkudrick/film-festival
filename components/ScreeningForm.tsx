"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

// Helper function for formatting ending time. Given a start time and the duration,
// we return the formatted date. Used for displaying the preview end time, as well as 
// building the end_time for the database insertion
function previewEndTime(start: string, minutes: number): string {
    const [date, time] = start.split("T");
    const [y, mo, d] = date.split("-").map(Number);
    const [h, mi] = time.split(":").map(Number);
    const end = new Date(Date.UTC(y, mo - 1, d, h, mi + minutes));
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${end.getUTCFullYear()}-${pad(end.getUTCMonth() + 1)}-${pad(end.getUTCDate())} ` +
           `${pad(end.getUTCHours())}:${pad(end.getUTCMinutes())}`;
}

// Component for the form responsible for creating screenings
// given a film name, screening room, and start time
export default function ScreeningForm({
        films,
        rooms
    }: {
        films: any[],
        rooms: any[]
    }) {

    const [filmId, setFilmId] = useState("");
    const [roomId, setRoomId] = useState("");
    const [startTime, setStartTime] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const router = useRouter();
    const selectedFilm = films.find(film => String(film.id) === filmId);
    const endPreview = selectedFilm && startTime
        ? previewEndTime(startTime, selectedFilm.duration_minutes)
        : "";

    async function addScreen(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");
        setSuccess("");

        const response = await fetch("api/films", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                filmId,
                roomId,
                startTime,
                endTime: endPreview})
        })

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            setError(data.error ?? "Could not add screening");
            return;
        }
        setSuccess("Screening added");
        setFilmId("");
        setRoomId("");
        setStartTime("");
        router.refresh();
    }

    return (
        <form onSubmit={addScreen} className="flex flex-col gap-2">

            <select
                value={filmId}
                onChange={(e) => setFilmId(e.target.value)}
                required
                className="border rounded px-3 py-2"
            >
                <option value="">Select a movie</option>
                {films.map(film => (
                        <option key = {film.id} value={film.id}>
                        {film.title}
                        </option>
                    ))}
            </select>

            <select
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value)}
                    required
                    className="border rounded px-3 py-2"
            >
                <option value="">Select a room</option>
                {
                    rooms.map(room => (
                        <option key = {room.id} value={room.id}>
                            {room.name}
                        </option>
                    ))
                }
            </select>

            <label>Start Time</label>
            <input
                type="datetime-local"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
                className="border rounded px-3 py-2"
            />

            {endPreview && (
                <p className="text-sm text-gray-600">Ends at {endPreview}</p>
            )}

            {error && (
                <p role="alert" className="text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">
                    {error}
                </p>
            )}

            {success && <p className="text-green-700">{success}</p>}


            <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded"
            >
                Add Screening
            </button>
        </form>
    );

}