import React from "react";
import AuthProvider from "@/components/AuthProvider";
import Navbar from "@/components/Navbar"; 
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export default function RootLayoutGroup({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <AuthProvider>
        <Navbar /> 
        
        <main className="flex-grow pt-[76px]">
          {children}
        </main>

        <Footer />

        <ChatBot />
      </AuthProvider>
    </div>
  );
}