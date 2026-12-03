import { TerminalBox } from "@/components/terminal-box";

export default function Home() {
  return (
    <div className="flex flex-col gap-6">
      <div className="border border-amber-dim p-4 sm:p-6 flex flex-col items-center gap-2 overflow-hidden">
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
        <p className="text-amber-dim text-glow text-sm sm:text-base mt-1">
          Software Engineer
        </p>
      </div>

      <TerminalBox title="ABOUT">
        <div className="space-y-4 text-amber-dim">
          <p className="text-amber">
            I’m a Senior Full-Stack Engineer with 10+ years of experience
            building, improving, and scaling software.
          </p>
          <p>
            I help businesses turn ideas into production-ready applications, fix
            AI-generated codebases, integrate complex systems, and automate
            repetitive processes.
          </p>
          <p>
            I combine experienced software engineering with AI-powered
            development workflows to deliver reliable solutions with shorter
            development cycles.
          </p>
          <p>Available for freelance projects worldwide.</p>
        </div>
      </TerminalBox>

      <TerminalBox title="LINKS">
        <div className="flex flex-wrap gap-4">
          <SocialLink
            label="LINKEDIN"
            href="https://linkedin.com/in/johnvilela77"
          />
          <SocialLink label="GITHUB" href="https://github.com/johnvilela77" />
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
