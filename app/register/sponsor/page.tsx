import type { Metadata } from "next";
import SponsorForm from "../_components/SponsorForm";

export const metadata: Metadata = {
  title: "Register as a Sponsor | MedBX",
};

export default async function SponsorRegistrationPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const params = await searchParams;
  const requestType = params.type === "booth" ? "booth" : "sponsorship";

  return (
    <main className="min-h-screen bg-surface py-24">
      <SponsorForm requestType={requestType} />
    </main>
  );
}
