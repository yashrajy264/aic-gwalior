import { LiquidGlassProvider } from "@/components/layout/LiquidGlassProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/layout/ThemeContext";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <LiquidGlassProvider>
        <Navbar />
        <main className="flex-1 flex flex-col relative z-10 pt-0">
          {children}
        </main>
        <Footer />
      </LiquidGlassProvider>
    </ThemeProvider>
  );
}
