import Link from "next/link";
import InfoCard from "@/components/InfoCard";
import SectionTitle from "@/components/SectionTitle";

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-100 via-white to-cyan-50">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-2 md:items-center">
          <div>
            <p className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
              Trusted Real Estate Agency
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight text-slate-800 md:text-5xl">
              Find your dream home with confidence.
            </h1>
            <p className="mt-5 max-w-xl text-slate-600">
              We help families and investors discover quality properties with clear pricing,
              transparent service, and expert support.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="rounded-lg bg-sky-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-sky-700"
              >
                Explore Projects
              </Link>
              <Link
                href="/contact"
                className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-sky-300 hover:text-sky-700"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-4 shadow-xl ring-1 ring-slate-200">
            <img
              src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop"
              alt="Luxury home"
              className="h-[320px] w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle
          title="Why Choose PrimeEstates"
          subtitle="Simple process, honest communication, and a strong portfolio for every budget."
        />

        <div className="grid gap-5 md:grid-cols-3">
          <InfoCard title="Carefully Selected Listings">
            Every project is reviewed by our team before we publish it.
          </InfoCard>
          <InfoCard title="Friendly Advisors">
            Our team explains every step in plain language so you never feel lost.
          </InfoCard>
          <InfoCard title="Fast Response">
            We reply quickly to messages and project interest requests.
          </InfoCard>
        </div>
      </section>
    </div>
  );
}
