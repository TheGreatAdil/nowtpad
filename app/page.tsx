import Link from "next/link";

export default function page() {
  return (
    <section className="flex flex-col justify-center items-center">
      <h1 className="text-accent text-[16rem] font-extrabold tracking-tigher">
        nowtpad.
      </h1>

      <p className="font-mono text-6xl text-secondary">
        Share notes instantly.
      </p>

      <Link
        href={"/create"}
        className="text-2xl text-background font-space font-bold px-4 py-2 mt-16 rounded-lg bg-accent"
      >
        Start writing
      </Link>

      <div className="w-full flex justify-center">
        <div className="grid grid-cols-3 gap-24 text-accent font-black font-space py-32">
          <div className="info-card">
            <h2 className="text-2xl font-mono">Create or join</h2>
            <p className="font-mono font-normal text-secondary text-sm">
              Start a new note or enter an existing one using a PIN.
            </p>
          </div>

          <div className="info-card">
            <h2 className="text-2xl font-mono">Share access</h2>
            <p className="font-mono font-normal text-secondary text-sm">
              Copy the PIN or scan the QR to open the same note anywhere.
            </p>
          </div>

          <div className="info-card">
            <h2 className="text-2xl font-mono">Write together</h2>
            <p className="font-mono font-normal text-secondary text-sm">
              Edit and view notes instantly. No accounts. No setup.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
