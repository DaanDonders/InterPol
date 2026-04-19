export default async function Home() {
  const res = await fetch("http://localhost:3001/api/health");
  const data = await res.json();

  return (
    <main style={{ padding: 40 }}>
      <h1>Frontend + Backend Connected ✅</h1>
      <p>Status: {data.status}</p>
    </main>
  );
}
