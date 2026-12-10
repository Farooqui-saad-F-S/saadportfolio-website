import { useInView } from "@/hooks/useInView"
import { cn } from "@/lib/utils"

// Fades and slides its children in once, when they scroll into view.
export default function Reveal({ children, delay = 0, className, as: Tag = "div" }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      style={{ "--reveal-delay": `${delay}ms` }}
      className={cn("reveal", inView && "is-visible", className)}
    >
      {children}
    </Tag>
  )
}
