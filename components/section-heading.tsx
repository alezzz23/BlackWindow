import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  id?: string
  title: string
  description: string
  /** `h1` solo en páginas que no tienen otro título principal. */
  as?: "h1" | "h2"
  className?: string
}

export function SectionHeading({ id, title, description, as: Tag = "h2", className }: SectionHeadingProps) {
  return (
    <div className={cn("mx-auto mb-10 max-w-4xl text-center", className)}>
      <Tag
        id={id}
        className="text-4xl font-extrabold tracking-tight lg:text-6xl text-white [text-shadow:_0_4px_20px_rgb(0_0_0_/_60%)] font-open-sans-custom"
      >
        {title}
      </Tag>
      <p className="text-gray-300 mx-auto mt-4 max-w-2xl text-sm md:text-base font-open-sans-custom [text-shadow:_0_2px_10px_rgb(0_0_0_/_50%)]">
        {description}
      </p>
    </div>
  )
}
