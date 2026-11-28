import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How NEXORA AI handles personal data." };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="[date]">
      <section>
        <h2>Who we are</h2>
        <p>
          This website is operated by {siteConfig.legalEntity} ([legal entity name, address, registration number]).
          Contact for privacy questions: {siteConfig.contact.email}.
        </p>
      </section>
      <section>
        <h2>What we collect</h2>
        <ul>
          <li>Consultation requests: name, business email, company, business type, service of interest, your description of the challenge, and the time you gave consent.</li>
          <li>AI assistant conversations: the messages you type into the chat window.</li>
          <li>Technical data: your IP address is used briefly in server memory to prevent abuse (rate limiting). It is not stored with your request.</li>
        </ul>
        <p>This website does not use advertising or analytics cookies.</p>
      </section>
      <section>
        <h2>Why we use it</h2>
        <ul>
          <li>To reply to your consultation request and prepare a proposal (legal basis: your consent and steps prior to a contract).</li>
          <li>To answer your questions through the AI assistant.</li>
          <li>To protect the website from spam and abuse (legitimate interest).</li>
        </ul>
      </section>
      <section>
        <h2>Service providers</h2>
        <ul>
          <li>OpenAI processes chat messages to generate the assistant&rsquo;s replies. Requests are sent with storage disabled. Please do not share sensitive personal data in the chat.</li>
          <li>Supabase stores consultation requests in a database.</li>
          <li>Vercel hosts the website.</li>
        </ul>
        <p>[List the data regions and transfer safeguards that apply to your configuration.]</p>
      </section>
      <section>
        <h2>How long we keep it</h2>
        <p>Consultation requests are kept for [period] after our last contact, unless we start working together. Chat messages are not stored by this website.</p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>
          You can ask to access, correct or delete your data, withdraw consent, or object to processing by writing to{" "}
          {siteConfig.contact.email}. You may also complain to your local data protection authority.
        </p>
      </section>
    </LegalPage>
  );
}
