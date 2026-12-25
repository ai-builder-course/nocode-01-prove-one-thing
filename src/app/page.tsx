import Walks from "./walks";

export default function Home() {
  return (
    <main className="mx-auto max-w-[var(--width)] px-4 py-10">
      <div className="hero">
        <h1>Greta's Dog Walks</h1>
        <p className="mt-2 text-lg text-muted">Morning and lunchtime walks for dogs whose people are at work.</p>
      </div>

      <h2 className="mt-10">Who I am</h2>
      <p className="mt-3 max-w-prose">
        I am Greta. I have walked dogs around Pennard Park for six years. I take at most four dogs at a time, and I know
        every one by name.
      </p>

      <Walks />

      <h2 className="mt-10">Where I walk</h2>
      <p className="mt-3 max-w-prose">
        Pennard Road, Clifton Street, Wren Lane and the park itself. I pick up and drop off at your door, only in those
        streets.
      </p>

      <h2 className="mt-10">Get in touch</h2>
      <p className="mt-3">
        <a href="mailto:greta@gretadogwalks.example">Email Greta</a>
      </p>
      <p className="mt-3 text-muted">Prices are per dog. This page is made up: the walks, prices and address are not real.</p>
    </main>
  );
}
