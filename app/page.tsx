import { db } from "@/lib/db";

export default function Home() {

  const films = db.prepare('SELECT * FROM films').all();

  return (
    <div>
      <h1 className="page-title">Films</h1>

      <div className="card-grid">
        {films.map((film: any) => (
          <div key={film.id} className="card">
            <h2>{film.title}</h2>
            <p>{film.duration_minutes} min</p>
          </div>
        ))}
      </div>
    </div>
  );
}
