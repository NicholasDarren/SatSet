import { Header } from './Header'

interface AuthLayoutProps {
  children: React.ReactNode
  title?: string
}

export function AuthLayout({ children, title = 'SATSET' }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header showSearch={false} />
      <main className="flex-1 flex flex-col">
        {children}
      </main>
    </div>
  )
}