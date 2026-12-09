export default function NoAccessPage() {
  return (
    <div>
      <h1 className="text-2xl">No shop linked to this account</h1>
      <p className="mt-2 max-w-md text-base text-muted">
        You are signed in, but this account is not linked to a shop. Ask the
        owner to link it, then sign in again.
      </p>
    </div>
  );
}