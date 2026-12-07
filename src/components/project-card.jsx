import { XIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContent,
  MorphingDialogClose,
  MorphingDialogContainer,
} from '@/components/ui/morphing-dialog'

function ProjectPlaceholder({ name }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gradient-to-br from-zinc-100 via-zinc-50 to-zinc-200 dark:from-zinc-800 dark:via-zinc-900 dark:to-zinc-800">
      <div className="absolute inset-0 [background-image:linear-gradient(to_right,rgb(0_0_0/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(0_0_0/0.05)_1px,transparent_1px)] [background-size:24px_24px] dark:[background-image:linear-gradient(to_right,rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.06)_1px,transparent_1px)]" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs text-zinc-500 backdrop-blur dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-400">
          {name}
        </span>
      </div>
    </div>
  )
}

function ProjectMedia({ project, className }) {
  if (project.video) {
    return (
      <video
        src={project.video}
        autoPlay
        loop
        muted
        playsInline
        className={cn('aspect-video w-full rounded-xl object-cover', className)}
      />
    )
  }

  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.name} preview`}
        className={cn('aspect-video w-full rounded-xl object-cover', className)}
      />
    )
  }

  return <ProjectPlaceholder name={project.name} />
}

export function ProjectCard({ project }) {
  return (
    <div className="space-y-2">
      <div className="relative rounded-2xl bg-zinc-50/40 p-1 ring-1 ring-zinc-200/50 ring-inset dark:bg-zinc-950/40 dark:ring-zinc-800/50">
        <MorphingDialog
          transition={{
            type: 'spring',
            bounce: 0,
            duration: 0.3,
          }}
        >
          <MorphingDialogTrigger>
            <ProjectMedia project={project} className="cursor-zoom-in" />
          </MorphingDialogTrigger>
          <MorphingDialogContainer>
            <MorphingDialogContent className="relative aspect-video w-[90vw] max-w-3xl rounded-2xl bg-zinc-50 p-1 ring-1 ring-zinc-200/50 ring-inset dark:bg-zinc-950 dark:ring-zinc-800/50">
              <ProjectMedia project={project} />
            </MorphingDialogContent>
            <MorphingDialogClose
              className="fixed top-6 right-6 h-fit w-fit rounded-full bg-white p-1 dark:bg-zinc-900"
              variants={{
                initial: { opacity: 0 },
                animate: {
                  opacity: 1,
                  transition: { delay: 0.3, duration: 0.1 },
                },
                exit: { opacity: 0, transition: { duration: 0 } },
              }}
            >
              <XIcon className="h-5 w-5 text-zinc-500" />
            </MorphingDialogClose>
          </MorphingDialogContainer>
        </MorphingDialog>
      </div>
      <div className="px-1">
        <div className="flex items-baseline justify-between gap-3">
          <a
            className="group relative inline-block font-[450] text-zinc-900 dark:text-zinc-50"
            href={project.link}
            target="_blank"
            rel="noreferrer"
          >
            {project.name}
            <span className="absolute bottom-0.5 left-0 block h-[1px] w-full max-w-0 bg-zinc-900 transition-all duration-200 group-hover:max-w-full dark:bg-zinc-50" />
          </a>
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 text-xs text-zinc-400 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-100"
            >
              Source
            </a>
          ) : null}
        </div>
        <p className="text-base text-zinc-600 dark:text-zinc-400">
          {project.description}
        </p>
      </div>
    </div>
  )
}
