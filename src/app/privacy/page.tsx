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
          <li>Contact form: your name, email, optional company, type of business, the service you need, optional budget and the description of your task.</li>
          <li>AI assistant: the messages you type into the chat window.</li>
          <li>Technical data: your IP address is held briefly in server memory to prevent abuse. It is not stored.</li>
        </ul>
        <p>This website does not use advertising or analytics cookies.</p>
      </section>
      <section>
        <h2>How we use it</h2>
        <ul>
          <li>Contact form requests are delivered to our Telegram so we can reply to you. We use them only to discuss your project.</li>
          <li>Chat messages are sent to OpenAI to generate the assistant&rsquo;s replies, with storage disabled on the request. This website does not keep chat history. Please don&rsquo;t share sensitive personal data in the chat.</li>
        </ul>
      </section>
      <section>
        <h2>Service providers</h2>
        <ul>
          <li>Vercel hosts the website.</li>
          <li>Telegram delivers contact form requests to us.</li>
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
