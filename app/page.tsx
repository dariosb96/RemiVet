import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Clock, MapPin } from "lucide-react";

import { authOptions } from "@/lib/auth";
import { IntroAnimation } from "@/components/layout/intro-animation";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { Reveal } from "@/components/landing/reveal";
import { landingContent } from "@/data/landing";

const eyebrow = "mb-3 text-sm font-medium text-pink-600 dark:text-pink-400";
const sectionTitle = "text-3xl font-semibold tracking-tight text-balance sm:text-4xl";

const ctaClass =
  "inline-flex h-12 items-center justify-center rounded-md bg-pink-600 px-8 text-sm font-medium text-white shadow-sm transition-all hover:bg-pink-500 hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export default async function HomePage() {
  const session = await getServerSession(authOptions);

  if (session?.user) {
    redirect("/dashboard");
  }

  const { services, location, contact } = landingContent;

  return (
    <>
      <IntroAnimation />
      <LandingNavbar />

      <main className="min-h-dvh">
        {/* HERO */}
        <section
          id="inicio"
          className="relative flex min-h-dvh items-center bg-gradient-to-b from-pink-400/15 via-pink-400/5 to-transparent px-6 pb-16 pt-28 dark:from-pink-400/10 dark:via-pink-400/5"
        >
          <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-16">
            <div className="hero-seq order-2 text-center md:order-1 md:text-left">
              <h1
                style={{ "--i": 0 } as React.CSSProperties}
                className="text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-5xl"
              >
                Agenda en línea la visita de tu animal de compañía
              </h1>

              <p
                style={{ "--i": 1 } as React.CSSProperties}
                className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-muted-foreground md:mx-0"
              >
                Elige el servicio, el día y la hora. Nosotros te esperamos en la
                clínica.
              </p>

              <div style={{ "--i": 2 } as React.CSSProperties} className="mt-9">
                <Link href="/reservar" className={ctaClass}>
                  Agendar cita
                </Link>
              </div>
            </div>

            <div className="logo-in order-1 flex justify-center md:order-2">
              <Image
                src="/Remi2.png"
                alt="Remi Vet"
                width={420}
                height={420}
                sizes="(min-width: 768px) 380px, 220px"
                priority
                className="h-auto w-[220px] sm:w-[300px] md:w-[380px]"
              />
            </div>
          </div>
        </section>

        {/* SERVICIOS */}
        <section id="servicios" className="scroll-mt-16 border-y bg-muted/50 px-6 py-24 sm:py-28">
          <div className="mx-auto w-full max-w-6xl">
            <Reveal>
              <div className="mb-14 max-w-2xl">
                <p className={eyebrow}>Nuestros servicios</p>
                <h2 className={sectionTitle}>Cuidamos de quienes más quieres</h2>
              </div>
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, i) => (
                <Reveal key={service.title} delay={(i % 3) * 100}>
                  <div className="h-full rounded-xl border bg-card p-7 shadow-sm">
                    <h3 className="text-lg font-semibold">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* UBICACIÓN */}
        <section
          id="ubicacion"
          className="scroll-mt-16 bg-pink-400/10 px-6 py-24 sm:py-28 dark:bg-pink-400/[0.07]"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-2 md:items-center md:gap-16">
            <Reveal>
              <div>
                <p className={eyebrow}>Visítanos</p>
                <h2 className={sectionTitle}>Nuestra ubicación</h2>

                <div className="mt-10 space-y-7">
                  <div className="flex gap-4">
                    <MapPin
                      className="mt-0.5 size-5 shrink-0 text-pink-600 dark:text-pink-400"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-medium">Dirección</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {location.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Clock
                      className="mt-0.5 size-5 shrink-0 text-pink-600 dark:text-pink-400"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-medium">Horario</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {location.schedule}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                <iframe
                  src={location.embedUrl}
                  width="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="Ubicación de Remi Vet"
                  className="h-[320px] w-full sm:h-[420px]"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="scroll-mt-16 border-t px-6 py-24 sm:py-28">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className={sectionTitle}>¿Tienes alguna pregunta?</h2>
              <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted-foreground">
                Llámanos al{" "}
                <a
                  href={`tel:${contact.phone}`}
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  {contact.displayPhone}
                </a>{" "}
                o agenda tu cita en línea.
              </p>
              <div className="mt-8">
                <Link href="/reservar" className={ctaClass}>
                  Agendar cita
                </Link>
              </div>
            </div>
          </Reveal>
        </section>

        {/* FOOTER */}
        <footer className="border-t bg-muted/60 px-6 py-6">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
            <p>© {new Date().getFullYear()} RemiVet</p>
            <Link href="/login" className="transition-colors hover:text-foreground hover:underline">
              Acceso administrativo
            </Link>
          </div>
        </footer>
      </main>
    </>
  );
}