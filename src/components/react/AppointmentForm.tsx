import { useState } from 'react';

export default function AppointmentForm() {
  const [sent, setSent] = useState(false);
  return sent ? (
    <p>Thank you! We will call you soon.</p>
  ) : (
    <form
      onSubmit={(e) => { e.preventDefault(); setSent(true); /* TODO: send to API */ }}
      className="grid gap-4 max-w-md"
    >
      <input required placeholder="Full name" className="rounded-xl border p-3" />
      <input required type="tel" placeholder="Phone" className="rounded-xl border p-3" />
      <textarea placeholder="Message" className="rounded-xl border p-3" />
      <button className="rounded-full bg-brand-500 py-3 text-white">Send</button>
    </form>
  );
}
