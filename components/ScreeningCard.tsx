interface Screening {
    title: string;
    start_time: string;
    end_time: string;
}

// Component for displaying a card of individual films and their title and screening time
export default function ScreeningCard({ screen }: { screen: Screening }) {
    return (
        <div className="bg-white rounded-lg shadow-sm border p-5">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
                {screen.title}
            </h2>

            <p className="text-gray-500 text-sm mb-3">
                Screening time
            </p>

            <div className="inline-block bg-blue-50 border border-blue-200 rounded-md px-4 py-2">
                <p className="font-medium text-blue-700">
                    {screen.start_time} - {screen.end_time}
                </p>
            </div>
        </div>
    );
}