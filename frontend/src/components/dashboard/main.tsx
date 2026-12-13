import { ReactNode } from "react"

interface MainTitleProps {
  title: string
  description?: string
}

export function MainTitle({ title, description, children }: MainTitleProps & { children?: ReactNode }) {
  return (
    <div className='flex flex-wrap items-end justify-between gap-2'>
      <div>
        <h2 className='text-2xl font-bold tracking-tight'>{title}</h2>
        <p className='text-muted-foreground'>
          {description}
        </p>
      </div>
      {children}
    </div>
  )
}

export function Main({ children }: { children: ReactNode }) {
  return (
    <div className="w-full max-w-7xl flex flex-col gap-4 grow">
      {children}
    </div>
  )
}
