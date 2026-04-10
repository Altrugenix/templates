import Image from "next/image";

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  colSpan: string;
  aspectRatio: string;
  icon?: string;
}

const projects: Project[] = [
  {
    title: "Altrugenix/ui",
    description: "A robust design system and UI library focused on accessibility and performance metrics.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUqUYKqqX3smNy3fVg_dz6VJ0N8yjZJ8KzcNHK2Om7OEc0NU9yOpTB_iI0Gp6XqMKdvlFnC7CdoNv65JYimBa1Keq-q0x3M-md-44c1vE2BxfaYxUCWStCqbGO3oKxVW3YWouv3acYNwGZr7nDxtnZj8-99fyH9YqdlkFzz3HgPQc2cAw5C3fFxsYP9WhUcfjB1SWVs1ImvknUN7yZV5C-OP23FSKYh7lL8TTRv_ATh4ZWnX8kZiQLN1R5gUK-idQRXDhsfKB5OKwd",
    tags: ["Next.js", "TypeScript"],
    colSpan: "md:col-span-8",
    aspectRatio: "aspect-video",
  },
  {
    title: "Cloudflare Admin",
    description: "A high-performance boilerplate for Cloudflare Workers and Pages dashboard.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYGptkvkxcIkuTaMzoTUiIV6bi6CJSfCF_saAwVhSJNJ7WaOyuop44Hpj9a2HMpCuQT-v_BuczsZP9v9k_sx9v-7ECHYCzauYcEEVTVCUw1N0DtC2Cbi4PwLfw2GwVFsSXSwDBaEAOGp4nhNZoHBxl8f85Mb3WtcxBcmMfYk-rc5bp2pgNrE3zwzuONLlgb3jNVKc2pLYsfxvNuYDwMr3Vtt-Nv3KwZ0gM_HDFyRIKRD7l1G0VvwupGl01v4bGcW1lFhKuH1z2nzRp",
    tags: ["Cloudflare", "React"],
    colSpan: "md:col-span-4",
    aspectRatio: "aspect-[4/5]",
    icon: "bolt",
  },
  {
    title: "Open Source Contribs",
    description: "Regular contributions to the React ecosystem and developer tooling.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC02PbdjXNsemWLcRMjkmLJycIJu0HRoHa_D-vN3D0CHweuEruJO1U739VBFFg_35-G3MXfxWj89YzbXDgHJkytUoEQiBvKKvWPWOgixXOCcQALAQscp-tpRgmgN9adSAaLeDMjAF7ryhLYcM-r10OIs8HZl3jIqjVpQsZAnVHA1k5R-NxQ2H4WgqJGuCwAfIaogsJffKw7VzVQK8cPUhFkWIfPcrDaMKRO3pvwKr-h4ALZ_dby9zHUgGsRm26y6s0qgVJJ7s9EpLv3",
    tags: ["OS", "Tooling"],
    colSpan: "md:col-span-5",
    aspectRatio: "aspect-video",
  },
  {
    title: "Visual Playground",
    description: "Experiments in Three.js and Framer Motion for interactive storytelling.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4aTnMiWRIayBTcxc96PNFPr6Ihhx_md9bkeLD8iXK1tG-QG1dTEX8WHIaKWrc7SNZp4WQPLtH-xQ6QXPMoigxWa5hyInMqV19aOGf2065-omljYH1QsVTk2XJryMwOCNpZbuBAUn32X3f2FryKQorUM5S0ZWASDy0PrWj4XPHOV90xkD2gW-IKgRpNwyfrbNYrf2ebydzK6LIOE9Iq6lthARvMURdpO203VyKtRLsjQqIwPB-FpZ4IbEsWZJImxXTDGamdmsOao7Q",
    tags: ["Three.js", "Motion"],
    colSpan: "md:col-span-7",
    aspectRatio: "aspect-[21/9]",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="font-headline text-4xl font-bold tracking-tight mb-2">Featured Projects</h2>
            <p className="text-on-surface-variant">Selected engineering and design artifacts.</p>
          </div>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary font-bold flex items-center gap-1 hover:underline decoration-amber-500 underline-offset-4 transition-all"
          >
            Github <span className="material-symbols-outlined">north_east</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {projects.map((project, idx) => (
            <div 
              key={idx}
              className={`${project.colSpan} group relative overflow-hidden bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10 transition-all`}
            >
              <div className={`${project.aspectRatio} w-full overflow-hidden relative`}>
                <Image 
                  src={project.image} 
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold font-headline mb-2">{project.title}</h3>
                    <p className="text-on-surface-variant">{project.description}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {project.icon && (
                  <span className="material-symbols-outlined text-amber-500 mt-2">{project.icon}</span>
                )}
                {/* Visual accent reveal on hover */}
                <div className="h-0.5 w-0 bg-tertiary-fixed transition-all duration-300 group-hover:w-full mt-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
