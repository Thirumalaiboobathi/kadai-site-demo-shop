"use client";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="plain">
      <h1>Something went wrong <span lang="ta">· ஏதோ தவறு நடந்துவிட்டது</span></h1>
      <p><button onClick={reset}>Try again <span lang="ta">· மீண்டும் முயற்சிக்கவும்</span></button></p>
    </main>
  );
}
