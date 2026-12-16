import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#F5F1E8", color: "#202420", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ maxWidth: 520 }}>
        <p style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: "#666A64" }}>Page not found</p>
        <h1 style={{ fontSize: 48, lineHeight: 1.05, margin: "16px 0 16px", fontFamily: "Georgia, serif", fontWeight: 400 }}>This page isn&apos;t here.</h1>
        <p style={{ color: "#666A64", lineHeight: 1.8, marginBottom: 24 }}>The page you’re looking for may have moved. You can head back home or call Charly&apos;s Auto Service at (702) 647-1920.</p>
        <Link href="/" style={{ display: "inline-flex", padding: "14px 22px", background: "#365343", color: "#F6F4EF", textDecoration: "none" }}>Go home</Link>
      </div>
    </main>
  );
}
