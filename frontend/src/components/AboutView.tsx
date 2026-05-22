import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Zap, BarChart3, Lock, Code2, Database, Coins, Layers } from "lucide-react";

export function AboutView() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      {/* Hero Section */}
      <section className="text-center space-y-4 py-8">
        <Badge variant="outline" className="rounded-full border-primary/20 text-primary px-4 py-1 font-bold tracking-widest uppercase text-[10px]">
          Protocolo v1.0.0
        </Badge>
        <h3 className="text-4xl font-black tracking-tighter uppercase italic">
          Sobre <span className="text-primary underline underline-offset-8 decoration-primary/30">BrokerRegistry</span>
        </h3>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
          Un ledger contable descentralizado basado en un modelo híbrido: operaciones financieras simuladas con liquidación de comisiones reales en la blockchain.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <Coins size={80} />
          </div>
          <CardHeader>
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <CardTitle className="text-xl font-black uppercase tracking-tight">Modelo Híbrido</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-sm leading-relaxed">
            Combina la simulación de precios y volúmenes de activos financieros internacionales (vía ISIN/Ticker) con la recaudación inmutable de comisiones de corretaje reales en Ether.
          </CardContent>
        </Card>

        <Card className="border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <Layers size={80} />
          </div>
          <CardHeader>
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
              <Database className="h-5 w-5 text-primary" />
            </div>
            <CardTitle className="text-xl font-black uppercase tracking-tight">Ultra-Eficiencia en Gas</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-sm leading-relaxed">
            Al no emitir ni custodiar tokens ERC-20 complejos, el contrato almacena únicamente punteros contables y balances indexados, abaratando los costes de red al mínimo absoluto.
          </CardContent>
        </Card>

        <Card className="border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <BarChart3 size={80} />
          </div>
          <CardHeader>
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
              <BarChart3 className="h-5 w-5 text-primary" />
            </div>
            <CardTitle className="text-xl font-black uppercase tracking-tight">Auditoría On-Chain</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-sm leading-relaxed">
            Cada orden de compra o venta dispara eventos criptográficos indexados. Esto permite reconstruir carteras e historiales de transacciones directamente desde el bloque sin bases de datos externas.
          </CardContent>
        </Card>

        <Card className="border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <Lock size={80} />
          </div>
          <CardHeader>
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
              <ShieldCheck className="h-5 w-5 text-primary" />
            </div>
            <CardTitle className="text-xl font-black uppercase tracking-tight">Gestión No Custodia</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground text-sm leading-relaxed">
            El motor matemático calcula la tasa del broker basada en puntos básicos (BPS) y exige únicamente el equivalente exacto en Wei, manteniendo los fondos del usuario seguros en su MetaMask.
          </CardContent>
        </Card>
      </div>

      <section className="space-y-6 pt-6">
        <h4 className="text-sm font-black uppercase tracking-[0.3em] text-primary/60 text-center">Especificaciones Técnicas</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center gap-2">
            <Database className="h-5 w-5 text-primary/40" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Solidity</span>
            <span className="text-xs font-black">v0.8.20</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary/40" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Seguridad</span>
            <span className="text-xs font-black uppercase">Retiros CEI</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center gap-2">
            <Code2 className="h-5 w-5 text-primary/40" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Network</span>
            <span className="text-xs font-black uppercase italic">Sepolia Testnet</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center gap-2">
            <Lock className="h-5 w-5 text-primary/40" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Licencia</span>
            <span className="text-xs font-black uppercase italic">MIT</span>
          </div>
        </div>
      </section>
    </div>
  );
}