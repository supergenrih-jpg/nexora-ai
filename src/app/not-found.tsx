import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found">The page you are looking for does not exist or has moved.</PageHeader>
      <div className="nx-container flex justify-center pb-24">
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </>
  );
}
