import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { builtBy, siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How NEXORA AI handles personal data." };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="[date]">
      <section>
        <h2>Who we are</h2>
        <p>
          {siteConfig.name} is operated by {builtBy.name} ([legal name and address]). Privacy questions:{" "}
          {siteConfig.contact.email}.
        </p>
      </section>
      <section>
        <h2>What we collect</h2>
        <ul>
          <li>Contact form: the form is not sent to this website. It builds a message from what you enter and opens Telegram (or your email app) with it, so the message only reaches us if you send it yourself.</li>
          <li>AI assistant: the messages you type into the chat window.</li>
          <li>Technical data: your IP address is held briefly in server memory to prevent abuse. It is not stored.</li>
        </ul>
        <p>This website does not use advertising or analytics cookies.</p>
      </section>
      <section>
        <h2>How we use it</h2>
        <ul>
          <li>Messages you send us on Telegram or by email are used only to discuss your project.</li>
          <li>Chat messages are sent to OpenAI to generate the assistant&rsquo;s replies, with storage disabled on the request. This website does not keep chat history. Please don&rsquo;t share sensitive personal data in the chat.</li>
        </ul>
      </section>
      <section>
        <h2>Service providers</h2>
        <ul>
          <li>Vercel hosts the website.</li>
          <li>Telegram and your email provider deliver the messages you choose to send us.</li>
          <li>OpenAI generates the AI assistant&rsquo;s replies.</li>
        </ul>
      </section>
      <section>
        <h2>How long we keep it</h2>
        <p>We keep project requests for as long as needed to discuss your project, and for [period] afterwards unless we start working together.</p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>
          You can ask to access, correct or delete your data, or withdraw consent, by writing to {siteConfig.contact.email}.
          You can also complain to your local data protection authority.
        </p>
      </section>
    </LegalPage>
  );
}
