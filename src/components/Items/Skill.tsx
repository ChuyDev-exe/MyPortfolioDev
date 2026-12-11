import { useState, type ComponentType } from "react"
import * as Icon from "../Tools/Icons"

// Sin ícono se muestran las iniciales
type Skill = [name: string, icon?: ComponentType<{ size?: string; width?: string; height?: string }>]

const groups: { label: string; skills: Skill[] }[] = [
  {
    label: "Embebidos",
    skills: [
      ["Espressif", Icon.Espressif],
      ["STM32", Icon.ST],
      ["NXP", Icon.NXP],
      ["Texas Instruments"],
      ["Raspberry Pi", Icon.RaspberryPI],
      ["AVR", Icon.ATMEL],
      ["Microchip", Icon.Microchip],
      ["BeagleBone"],
      ["Arduino", Icon.Arduino],
      ["Zephyr RTOS"],
      ["FreeRTOS"],
      ["Yocto"],
    ],
  },
  {
    label: "Lenguajes",
    skills: [
      ["C", Icon.C],
      ["C++", Icon.Cpp],
      ["Rust", Icon.Rust],
      ["Go", Icon.Go],
      ["Java", Icon.Java],
      ["JavaScript", Icon.JavaScript],
      ["TypeScript", Icon.TypeScript],
      ["Python", Icon.Python],
      ["C#", Icon.CSharp],
      ["Bash", Icon.Bash],
    ],
  },
  {
    label: "Interfaces",
    skills: [
      ["React", Icon.React],
      ["Next.js", Icon.Nextjs],
      ["Angular", Icon.Angular],
      ["Astro", Icon.AstroI],
      ["TanStack", Icon.TanStack],
      ["Tailwind CSS", Icon.TailwindCSS],
      ["LVGL", Icon.LVGL],
      ["Qt", Icon.Qt],
      ["SDL"],
      ["WebAssembly", Icon.WebAssembly],
      ["Shopify", Icon.Shopify],
      ["Figma", Icon.Figma],
    ],
  },
  {
    label: "Backend",
    skills: [
      ["Spring Boot", Icon.SpringBoot],
      ["Node.js", Icon.Nodejs],
      [".NET", Icon.DotNet],
      ["GraphQL", Icon.GraphQL],
      ["MySQL", Icon.MySQL],
      ["MongoDB", Icon.MongoDB],
      ["Redis", Icon.Redis],
      ["WordPress", Icon.WordPress],
      ["n8n", Icon.N8n],
      ["Postman", Icon.Postman],
      ["JUnit", Icon.JUnit],
      ["Mockito"],
    ],
  },
  {
    label: "Cloud y DevOps",
    skills: [
      ["Linux", Icon.Linux],
      ["Docker", Icon.Docker],
      ["AWS", Icon.AWS],
      ["Cloudflare", Icon.Cloudflare],
      ["Cloudflare Workers", Icon.CloudflareWorkers],
      ["Terraform", Icon.Terraform],
      ["Nginx", Icon.Nginx],
      ["Netlify", Icon.Netlify],
      ["GitHub Actions", Icon.GithubActions],
      ["Datadog", Icon.Datadog],
      ["Git", Icon.Git],
    ],
  },
]

export default function TabsComponent() {
  const [active, setActive] = useState(0)

  return (
    <div className="mt-8 lg:mt-12 lg:grid lg:grid-cols-[15rem_1fr] lg:gap-12">
      {/* En celular, las pestañas son una tira que se desliza de lado */}
      <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-6 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0 lg:p-0">
        {groups.map(({ label, skills }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={active === index}
            onClick={(event) => {
              setActive(index)
              event.currentTarget.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" })
            }}
            className="group flex min-h-11 flex-none cursor-pointer items-center gap-3 rounded-lg border border-line px-4 text-muted transition-colors hover:text-fg aria-pressed:border-fg aria-pressed:bg-fg aria-pressed:text-bg lg:min-h-16 lg:justify-between lg:rounded-none lg:border-0 lg:border-b lg:px-0 lg:text-lg lg:aria-pressed:border-accent lg:aria-pressed:bg-transparent lg:aria-pressed:text-fg"
          >
            {label}
            <span className="font-mono text-xs opacity-60">{skills.length}</span>
          </button>
        ))}
      </div>

      {/* Celular: 4 filas de 6rem. Desde sm: 3 de 8rem. Siempre 24rem, así la página no salta al cambiar de pestaña */}
      <ul key={active} className="grid min-h-96 grid-cols-3 content-start pt-px pl-px sm:grid-cols-4">
        {groups[active].skills.map(([name, Svg], index) => (
          <li
            key={name}
            className="skill relative -mt-px -ml-px flex h-24 animate-fade-up flex-col items-center justify-center gap-3 border border-line bg-bg/60 px-2 text-center sm:h-32 sm:items-start sm:justify-between sm:p-4 sm:text-left"
            style={{ animationDelay: `${index * 35}ms` }}
          >
            <span className="skill-icon flex size-8 items-center justify-center sm:size-9">
              {Svg ? (
                <Svg size="100%" width="100%" height="100%" />
              ) : (
                <span aria-hidden="true" className="font-mono text-xl">{name.split(" ").map((word) => word[0]).join("")}</span>
              )}
            </span>
            <span className="text-xs leading-tight text-muted sm:text-sm">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
