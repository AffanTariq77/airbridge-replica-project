// Every file is trimmed and 168px tall, so equal spacing in the row looks equal
const clientLogos = [
  { name: "UseLocal", logo: "/images/clients/uselocal.webp", width: 325 },
  { name: "Raff", logo: "/images/clients/raff.webp", width: 135 },
  { name: "FuseSport", logo: "/images/clients/fusesport.webp", width: 635 },
  { name: "WorkerFIT", logo: "/images/clients/workerfit.webp", width: 466 },
  { name: "Boarded to Built", logo: "/images/clients/boarded-to-built.webp", width: 332 },
  { name: "SPAi", logo: "/images/clients/spai.webp", width: 372 },
  { name: "Devblock", logo: "/images/clients/devblock.webp", width: 492 },
  { name: "The Guest House Natchez", logo: "/images/clients/guest-house-natchez.webp", width: 166 },
  { name: "WOW AI", logo: "/images/clients/wow-ai.webp", width: 504 },
  { name: "VacantWatch", logo: "/images/clients/vacantwatch.webp", width: 479 },
  { name: "إثنين", logo: "/images/clients/ithnain.webp", width: 336 },
  { name: "Red or Nude", logo: "/images/clients/red-or-nude.webp", width: 351 },
  { name: "FanFood", logo: "/images/clients/fanfood.webp", width: 498 },
];

export default function ClientsCarousel() {
  return (
    <section className="py-8 md:py-16">
      <div className="container mx-auto px-6">
        <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-center mb-6 md:mb-12">
          Clients We Worked With
        </h3>
      </div>

      <div className="overflow-hidden">
        {/* Four identical sets; the animation moves by exactly one, so the loop has no gap */}
        <div className="flex w-max animate-marquee motion-reduce:w-full motion-reduce:animate-none">
          {[0, 1, 2, 3].map((set) => (
            <ul
              key={set}
              aria-hidden={set > 0}
              className={`flex shrink-0 items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6 ${
                set > 0 ? "motion-reduce:hidden" : ""
              }`}
            >
              {clientLogos.map((client) => (
                <li key={client.name} className="shrink-0 px-5 md:px-8 lg:px-10">
                  <img
                    src={client.logo}
                    alt={client.name}
                    width={client.width}
                    height={168}
                    decoding="async"
                    className="h-9 w-auto max-w-none md:h-12 lg:h-14"
                    draggable={false}
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
