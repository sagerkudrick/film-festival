interface Screening {
    title: string;
    start_time: string;
    end_time: string;
}

// Component for displaying a card of individual films and their title and screening time
export default function ScreeningCard({ screen }: { screen: Screening }) {
    return (
        <article className="card">
            <h3>{screen.title}</h3>
            <p className="label">Screening time</p>
            <span className="time-chip">
                {screen.start_time} – {screen.end_time}
            </span>
        </article>
    );
}
