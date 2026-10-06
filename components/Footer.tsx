import { Mail, Phone } from "lucide-react";
import { hotel } from "@/data";
import { socialIcons } from "./icons";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="focus-light bg-pine-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-serif text-2xl">{hotel.name}</p>
          <p className="mt-3 text-white/85">{hotel.address}</p>
          <ul className="mt-4 space-y-2 text-white/80">
            <li className="flex items-center gap-2">
              <Phone size={16} aria-hidden />
              <a href={`tel:${hotel.phone.replace(/\s/g, "")}`} className="hover:underline">
                {hotel.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} aria-hidden />
              <a href={`mailto:${hotel.email}`} className="hover:underline">
                {hotel.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold">Follow us</h2>
          <ul className="mt-4 flex gap-3">
            {hotel.social.map((s) => {
              const Icon = socialIcons[s.network];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={`${s.label} (opens in new tab)`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 transition hover:bg-white/10"
                  >
                    <Icon size={20} aria-hidden />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h2 className="font-semibold">Mountain news, once a month</h2>
          <p className="mb-4 mt-1 text-sm text-white/80">Seasonal offers and trail tips. No spam.</p>
          <NewsletterForm />
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-6 text-center text-sm text-white/75">
        © {new Date().getFullYear()} {hotel.name}. A portfolio demo project. Photography from{" "}
        <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline">
          Unsplash<span className="sr-only"> (opens in new tab)</span>
        </a>
        .
      </div>
    </footer>
  );
}
