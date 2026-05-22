import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Toaster } from "@/components/ui/sonner";
import { AboutView } from "@/components/AboutView";
import BlockChain from "@blockchain/page/BlockChain";

export default function App() {
  const [currentTab, setCurrentTab] = useState("dashboard");

  return (
    <Layout
      currentTab={currentTab}
      onTabChange={setCurrentTab}
    >
      <Toaster position="bottom-right" />

      {currentTab === "dashboard" ? (
          <>
            <BlockChain />
          </>
      ) : (
        <AboutView />
      )}
    </Layout>
  );
}