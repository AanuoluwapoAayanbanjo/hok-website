const STEPS = [
  { t: 'Chat with us', d: 'Message us on WhatsApp or book a video call. Tell us the occasion, the date and the look you have in mind.' },
  { t: 'Get measured by video', d: 'We take your measurements on a guided video call, wherever you live. No tailor visit needed.' },
  { t: 'Approve your fabric', d: 'We show you fabric options and the design before we cut, so you see exactly what you are getting.' },
  { t: 'Made and delivered', d: 'Your outfit is made by hand in our Lagos workshop and shipped to you, at home or abroad.' },
];

export function HowSteps({ light = false }: { light?: boolean }) {
  return (
    <div className={`steps${light ? ' light' : ''}`}>
      {STEPS.map((s) => (
        <div key={s.t} className="step"><h3>{s.t}</h3><p>{s.d}</p></div>
      ))}
    </div>
  );
}
