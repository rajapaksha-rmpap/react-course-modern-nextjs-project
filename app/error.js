"use client";

export default function ErrorPage({ error }) {
  console.log(error);
  return (
    <main className="error">
      <h1>Oops... Something Went Wrong</h1>
      <p>We couldn&apos;t load this page. Please try again later.</p>
    </main>
  );
}
