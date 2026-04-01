import SectionTitle from "@/components/SectionTitle";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <SectionTitle
        title="About PrimeEstates"
        subtitle="We are a modern real estate team focused on trust, quality, and long-term client relationships."
      />
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <p className="leading-7 text-slate-600">
          PrimeEstates helps buyers, sellers, and investors make smart property decisions. Our
          mission is to make the process simple and transparent for everyone.
        </p>
      </div>
    </div>
  );
}
