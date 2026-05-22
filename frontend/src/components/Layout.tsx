import { Navbar } from "@/components/Navbar";

interface LayoutProps {
  children: React.ReactNode;
  currentTab: string;
  onTabChange: (value: string) => void;
}

export function Layout({ children, currentTab, onTabChange }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/30 flex flex-col">
      <Navbar
        currentTab={currentTab}
        onTabChange={onTabChange}
      />

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-border bg-background text-center">
        <div className="max-w-7xl mx-auto px-6 py-8">
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-foreground">
              © {new Date().getFullYear()} BrokerRegistry. Soluciones Financieras Seguras en Blockchain.
            </p>
            <div className="flex items-center justify-center gap-4 text-foreground">
              <div className="size-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Operativo</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}