import type { ReactNode, RefObject } from 'react'

type WorkspaceShellProps = {
  children: ReactNode
  contentRef?: RefObject<HTMLElement | null>
  scrollable?: boolean
}

export function WorkspaceShell({
  children,
  contentRef,
  scrollable = true,
}: WorkspaceShellProps) {
  return (
    <div className="atlas-workspace min-w-0 flex-1 rounded-[28px] p-1.5 sm:rounded-[34px] sm:p-3 lg:h-full lg:overflow-hidden lg:rounded-[40px]">
      <main
        ref={contentRef}
        className={`space-y-5 rounded-[24px] p-2 sm:space-y-6 sm:rounded-[28px] sm:p-3 lg:h-full lg:p-4 ${
          scrollable
            ? 'contained-scroll lg:overflow-y-auto'
            : 'contained-scroll lg:overflow-y-auto xl:overflow-hidden'
        }`}
      >
        {children}
      </main>
    </div>
  )
}
