export const ModelResults = () => {
  const [selected, setSelected] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReducedMotion(motion.matches)
    sync()
    motion.addEventListener("change", sync)
    return () => motion.removeEventListener("change", sync)
  }, [])
  const views = [
    {
      name: "Reply speed",
      showMethod: true,
      animation: "/images/truffle/model-speed.gif",
      still: "/images/truffle/model-speed.png",
      caption: "With multi-token prediction (MTP), median output speed on NVIDIA Orin rose from 46.6 to 87.5 tokens per second.",
      description: "Median output tokens per second on NVIDIA Jetson AGX Orin, standard versus multi-token prediction. Data extraction, 46.7 versus 92.0. Tool planning, 46.6 versus 91.0. Writing code, 46.6 versus 87.5. Scheduling, 46.4 versus 83.2. Drafting emails, 46.7 versus 74.3. Median generation speed rose 88% across five tasks with five prompts each. Data extraction reached 1.97× the standard rate.",
    },
    {
      name: "Task success",
      animation: "/images/truffle/model-tasks.gif",
      still: "/images/truffle/model-tasks.png",
      description: "Task success rose from 71.9% for base Qwen4-35B to 81.3% for Truffle Qwen4-35B.",
      caption: "We ran 57 AppWorld tasks three times each. Truffle succeeded on 139 of 171 attempts, up from 123 for base Qwen4-35B.",
    },
  ]
  const view = views[selected]

  return (
    <div className="not-prose -mx-4 sm:mx-0" style={{ marginTop: 24 }}>
      <div role="group" aria-label="Model results" className="flex justify-center">
        <div className="inline-flex rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
          {views.map((option, index) => (
            <button
              key={option.name}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              className="min-h-11 cursor-pointer rounded-md px-2 text-sm sm:min-h-9 sm:px-3"
              style={{
                color: "inherit",
                backgroundColor: selected === index ? "color-mix(in srgb, currentColor 9%, transparent)" : "transparent",
              }}
            >
              {option.name}
            </button>
          ))}
        </div>
      </div>
      <figure aria-live="polite" className="m-0 mt-4">
        <div className="overflow-hidden rounded-xl bg-black" style={{ aspectRatio: "16 / 9" }}>
          <img
            key={view.name}
            src={reducedMotion ? view.still : view.animation}
            alt={view.description}
            width="1280"
            height="720"
            style={{ display: "block", width: "100%", height: "auto", margin: 0 }}
          />
        </div>
        <figcaption className="mt-3 px-4 text-sm leading-5 text-zinc-600 sm:px-0 dark:text-zinc-400">
          {view.caption}
        </figcaption>
      </figure>
      {view.showMethod && (
        <div className="mt-2 px-4 text-zinc-600 sm:px-0 dark:text-zinc-400">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="reply-speed-method"
            onClick={() => setExpanded(!expanded)}
            className="mx-auto flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-md px-1 text-sm font-medium tracking-tight hover:text-zinc-950 dark:hover:text-white"
          >
            How we measured reply speed
            <svg
              width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"
              className="shrink-0 motion-safe:transition-transform motion-safe:duration-200"
              style={{ transform: expanded ? "rotate(180deg)" : "rotate(0deg)" }}
            >
              <path d="M3.5 6 8 10.5 12.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div id="reply-speed-method" hidden={!expanded} style={{ fontSize: 15, lineHeight: 1.55 }}>
            <p className="mt-3 block">We gave Truffle five tasks, each with five prompts. Turning on multi-token prediction increased median generation speed by 88%, from 46.6 to 87.5 tokens per second.</p>
            <p className="mt-3 block">We ran the same 25 synthetic prompts in both modes using Qwen4-35B-A3B on a single NVIDIA Jetson AGX Orin. Truffle answered one prompt at a time. Inputs ranged from 124 to 258 tokens, and every reply finished within the 1,024-token limit.</p>
            <p className="mt-3 block">We timed generation after the first token. The test excluded prompt processing, app actions and answer quality.</p>
          </div>
        </div>
      )}
    </div>
  )
}
