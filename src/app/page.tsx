import Link from "next/link";
import { TerminalBox } from "@/components/terminal-box";
import { pageMetadata, pages, siteUrl } from "@/seo";

export const metadata = pageMetadata("/");

const linkedIn = "https://www.linkedin.com/in/johnvilela77";
const github = "https://github.com/johnvilela";

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  mainEntity: {
    "@type": "Person",
    name: "John Vilela",
    jobTitle: "Senior Full-Stack Engineer",
    url: siteUrl,
    description: pages["/"].description,
    sameAs: [linkedIn, github],
  },
};

export default function Home() {
  return (
    <div className="flex flex-col gap-6">
      <script type="application/ld+json">
        {JSON.stringify(profile).replace(/</g, "\\u003c")}
      </script>
      <div className="border border-amber-dim p-4 sm:p-6 flex flex-col items-center gap-2 overflow-hidden">
        <div className="contents" data-nosnippet aria-hidden="true">
          <pre className="text-amber-bright text-glow-strong leading-[1.1] text-[0.45rem] sm:text-[0.65rem] md:text-sm">
            {`     ██╗ ██████╗ ██╗  ██╗███╗   ██╗
     ██║██╔═══██╗██║  ██║████╗  ██║
     ██║██║   ██║███████║██╔██╗ ██║
██   ██║██║   ██║██╔══██║██║╚██╗██║
╚█████╔╝╚██████╔╝██║  ██║██║ ╚████║
 ╚════╝  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═══╝`}
          </pre>
          <pre className="text-amber-bright text-glow-strong leading-[1.1] text-[0.35rem] sm:text-[0.55rem] md:text-[0.7rem]">
            {`██╗   ██╗██╗██╗     ███████╗██╗      █████╗
██║   ██║██║██║     ██╔════╝██║     ██╔══██╗
╚██╗ ██╔╝██║██║     █████╗  ██║     ███████║
 ╚████╔╝ ██║██║     ██╔══╝  ██║     ██╔══██║
  ╚██╔╝  ██║███████╗███████╗███████╗██║  ██║
   ╚═╝   ╚═╝╚══════╝╚══════╝╚══════╝╚═╝  ╚═╝`}
          </pre>
        </div>
        <h1 className="text-amber-dim text-glow text-sm sm:text-base mt-1">
          <span className="sr-only">John Vilela — </span>
          Senior Full-Stack Engineer
        </h1>
      </div>

      <TerminalBox title="ABOUT">
        <div className="space-y-4 text-amber-dim">
          <p className="text-amber">
            I’m John Vilela, a senior full-stack engineer with{" "}
            <Link href="/career" className="underline underline-offset-4">
              10+ years of experience
            </Link>{" "}
            building web and mobile apps.
          </p>
          <p>
            I help businesses launch new applications, fix AI-generated code,
            connect existing systems and automate repetitive work.
          </p>
          <p>
            For a logistics company, I built{" "}
            <Link
              href="/projects#motolink"
              className="underline underline-offset-4"
            >
              Motolink
            </Link>{" "}
            so the team could schedule riders, track shifts and handle payment
            requests in one place.
          </p>
          <p>Available for freelance projects worldwide.</p>
        </div>
      </TerminalBox>

      <TerminalBox title="LINKS">
        <div className="flex flex-wrap gap-4">
          <SocialLink label="LINKEDIN" href={linkedIn} />
          <SocialLink label="GITHUB" href={github} />
          <SocialLink label="EMAIL" href="mailto:johnvvilela@gmail.com" />
          <SocialLink label="DOWNLOAD CV" href="/cv.pdf" download />
        </div>
      </TerminalBox>
    </div>
  );
}

function SocialLink({
  label,
  href,
  download,
}: {
  label: string;
  href: string;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      target={download ? undefined : "_blank"}
      rel={download ? undefined : "noopener noreferrer"}
      download={download || undefined}
      className="border border-amber-dim px-3 py-1 hover:bg-amber hover:text-terminal-bg transition-colors text-amber-bright text-glow"
    >
      &gt; {label}
    </a>
  );
}
