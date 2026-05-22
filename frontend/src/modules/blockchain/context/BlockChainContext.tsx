import { createContext, useContext, useState, useCallback } from "react";
import { toast } from "sonner";
import { connectWallet } from "@/modules/blockchain/services/wallet";
import { getContractOwner } from "@/modules/blockchain/services/assets";

type BlockChainContextType = {
  account: string | null;
  loading: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
};

const BlockChainContext = createContext<BlockChainContextType | null>(null);

export const BlockChainProvider = ({ children }: { children: React.ReactNode }) => {
  const [account, setAccount] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const connect = useCallback(async () => {
    try {
      setLoading(true);
      const acc = await connectWallet();
      setAccount(acc);

      try {
        const ownerAddress = await getContractOwner();
        const isAdmin = acc.toLowerCase() === ownerAddress.toLowerCase();
        if (isAdmin) {
          toast.info("Modo Broker activado", { description: "Tienes permisos de administrador." });
        } else {
          toast.success("Conectado como Cliente");
        }
      } catch (err) {
        console.warn("No se pudo obtener owner del contrato:", err);
      }
    } catch (error: any) {
      toast.error(error?.message || "Error al conectar la wallet");
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setAccount(null);
  }, []);

  const value: BlockChainContextType = {
    account,
    loading,
    connect,
    disconnect,
  };

  return <BlockChainContext.Provider value={value}>{children}</BlockChainContext.Provider>;
};

export const useBlockChain = (): BlockChainContextType => {
  const context = useContext(BlockChainContext);
  if (!context) {
    throw new Error("useBlockChain debe estar dentro del proveedor BlockChainProvider");
  }
  return context;
};
