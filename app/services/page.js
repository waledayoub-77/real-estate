import InfoCard from "@/components/InfoCard";
import SectionTitle from "@/components/SectionTitle";

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <SectionTitle
        title="Our Services"
        subtitle="Simple and practical services for home buyers, sellers, and investors."
      />

      <div className="grid gap-5 md:grid-cols-3">
        <InfoCard title="Property Sales">Buy and sell homes with expert guidance.</InfoCard>
        <InfoCard title="Investment Advisory">
          Choose high-potential projects based on clear market data.
        </InfoCard>
        <InfoCard title="Property Management">
          End-to-end support for rented and managed properties.
        </InfoCard>
      </div>
    </div>
  );
}
