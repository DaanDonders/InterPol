export default async function TestAPIPage() {
    const req = await fetch("http://localhost:3001/api/pollen");
    const data = await req.json();
    console.log(data);
    const { latitude, longitude, timezone, elevation, hourly, hourly_units } = data;
    return (
        <main style={{ padding: 40, fontFamily: "sans-serif" }}>
            <h1>Pollen Data </h1>

            <section style={{ marginBottom: 30 }}>
                <h2>Locatie</h2>
                <p>Latitude: {latitude}</p>
                <p>Longitude: {longitude}</p>
                <p>Timezone: {timezone}</p>
                <p>Elevation: {elevation} m</p>
            </section>

            <section style={{ marginBottom: 30 }}>
                <h2>Tijd</h2>
                <p>{hourly.time[0]}</p>
            </section>

            <section>
                <h2> Pollenwaarden</h2>

                <ul>
                    <li>Alder: {hourly.alder_pollen[0]} {hourly_units.alder_pollen}</li>
                    <li>Birch: {hourly.birch_pollen[0]} {hourly_units.birch_pollen}</li>
                    <li>Grass: {hourly.grass_pollen[0]} {hourly_units.grass_pollen}</li>
                    <li>Mugwort: {hourly.mugwort_pollen[0]} {hourly_units.mugwort_pollen}</li>
                    <li>Olive: {hourly.olive_pollen[0]} {hourly_units.olive_pollen}</li>
                    <li>Ragweed: {hourly.ragweed_pollen[0]} {hourly_units.ragweed_pollen}</li>
                </ul>
            </section>
        </main>
    );
}
