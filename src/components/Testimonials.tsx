import { Quote } from "lucide-react";

// Quotes are the clients' own words; do not reword them
const testimonials = [
  {
    quote: [
      "I have been working with Ali and the AirBridge team for a while now, and what I love most about them is that they understand your problem really well. They take ownership, follow through, and build what actually fits. That frees you up to focus on your business whether that’s expanding distribution or the other areas that need your attention.",
    ],
    name: "Dustin Hemesath",
    roles: ["Founder, FanFood & NFZ"],
    photo: "/images/testimonials/dustin-hemesath.webp",
    logo: { src: "/images/clients/fanfood.webp", alt: "FanFood", width: 498 },
  },
  {
    quote: [
      "Working with the team has been a great experience. They took the time to understand our business needs and vision, and successfully translated them into a customized website that reflects our brand identity.",
      "What we appreciated most was their professionalism, flexibility, and willingness to accommodate our specific requirements throughout the process. The team was supportive, responsive, and committed to delivering a solution tailored to our business.",
    ],
    name: "Hessa Alsagri",
    roles: ["CEO, Red or Nude & Blow Dry", "Board Member, Dahna Group"],
    logo: { src: "/images/clients/red-or-nude.webp", alt: "Red or Nude", width: 351 },
  },
  {
    quote: [
      "Over the past year, we’ve worked with Airbridge to build a cutting-edge multi-agent AI product. Their team is skilled, responsive, and works seamlessly with ours. It’s been a successful partnership from day one.",
    ],
    name: "Sherif Makhlouf",
    roles: ["Co-founder, WOW AI"],
    photo: "/images/testimonials/sherif-makhlouf.webp",
    logo: { src: "/images/clients/wow-ai.webp", alt: "WOW AI", width: 504 },
  },
];

const Testimonials = () => (
  <section className="bg-[#FFFFFF] pb-12 pt-4 md:pb-20">
    <div className="container mx-auto px-4 sm:px-6">
      <h2 className="mb-8 text-center text-2xl font-bold md:mb-12 lg:text-4xl">What Our Clients Say</h2>
      <div className="grid gap-5 lg:grid-cols-3 lg:gap-8">
        {testimonials.map((t) => (
          <figure key={t.name} className="flex flex-col rounded-2xl bg-[#F7F4FD] p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              {/* multiply hides the white background some logo files have */}
              <img
                src={t.logo.src}
                alt={t.logo.alt}
                width={t.logo.width}
                height={168}
                loading="lazy"
                decoding="async"
                className="h-10 w-auto mix-blend-multiply"
              />
              <Quote className="h-8 w-8 fill-current text-primary/20" aria-hidden="true" />
            </div>
            <blockquote className="space-y-4 leading-relaxed text-[#444444]">
              {t.quote.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </blockquote>
            <figcaption className="mt-auto flex items-center gap-4 pt-8">
              {t.photo ? (
                <img
                  src={t.photo}
                  alt=""
                  width={160}
                  height={160}
                  loading="lazy"
                  decoding="async"
                  className="h-14 w-14 shrink-0 rounded-full"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white font-bold text-primary"
                >
                  {t.name.split(" ").map((part) => part[0]).join("")}
                </span>
              )}
              <div>
                <p className="font-bold text-[#222222]">{t.name}</p>
                {t.roles.map((role) => (
                  <p key={role} className="text-sm text-[#444444]">{role}</p>
                ))}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
