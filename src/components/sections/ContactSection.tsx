import { ConsultationForm } from "./ConsultationForm";

const realProject = [
  { title: "Store the request", text: "Save it to your CRM, database or spreadsheet the moment it is submitted." },
  { title: "Notify your team", text: "Send an instant alert by email, Telegram or Slack with all the details." },
  { title: "Start the follow-up", text: "Reply automatically, book a call or hand the lead to the AI assistant." },
];

export function ContactSection() {
  return (
    <section id="lead-demo" aria-labelledby="lead-demo-title" className="relative py-[var(--nx-section-y)]">
      <div className="nx-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <h2 id="lead-demo-title" className="text-[clamp(2rem,4vw,3rem)] font-semibold">
            Lead capture, demonstrated
          </h2>
          <p className="mt-4 max-w-[44ch] text-muted">
            Fill in the form to see validation and confirmation in action. This is a demo: your answers are checked on
            the server and then discarded.
          </p>
          <h3 className="mt-10 font-display text-[0.95rem] font-medium text-text">In a real project, this form would</h3>
          <ol className="mt-5 space-y-6">
            {realProject.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line font-display text-sm text-cyan">
                  {i + 1}
                </span>
                <div>
                  <p className="font-display font-medium text-text">{s.title}</p>
                  <p className="mt-0.5 text-[0.92rem] text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="nx-glass nx-neon-border relative rounded-[var(--nx-r-lg)] p-6 sm:p-8">
          <ConsultationForm />
        </div>
      </div>
    </section>
  );
}
