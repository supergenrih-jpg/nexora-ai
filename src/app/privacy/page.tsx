import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { builtBy, siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How this demonstration website handles data." };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="[date]">
      <section>
        <h2>About this website</h2>
        <p>
          {siteConfig.name} is a demonstration project created by {builtBy.name} to show AI solutions for business. It
          is not a commercial service and does not sell subscriptions. Questions about privacy: contact {builtBy.name}{" "}
          via <a href={builtBy.url} className="underline underline-offset-2">{builtBy.url.replace("https://", "")}</a>.
        </p>
      </section>
      <section>
        <h2>Lead form demo</h2>
        <p>
          Details entered into the demo form are validated on the server and then discarded. They are not stored,
          logged or sent anywhere.
        </p>
      </section>
      <section>
        <h2>AI assistant</h2>
        <p>
          Messages typed into the assistant are sent to OpenAI to generate replies, with storage disabled on the
          request. This website does not keep chat history after you close or reload the page. Please do not share
          personal or sensitive information in the chat.
        </p>
      </section>
      <section>
        <h2>Technical data</h2>
        <ul>
          <li>Your IP address is held briefly in server memory to prevent abuse (rate limiting). It is not stored.</li>
          <li>This website does not use advertising or analytics cookies.</li>
          <li>The site is hosted on Vercel, which processes standard request data to serve pages.</li>
        </ul>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>
          You can ask {builtBy.name} about any data relating to you, and you may complain to your local data protection
          authority. [Add the operator&rsquo;s legal details before publishing.]
        </p>
      </section>
    </LegalPage>
  );
}
