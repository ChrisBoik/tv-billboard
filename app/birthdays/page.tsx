import { BirthdaySlide } from "@/components/billboard/slides";
import { BackgroundLayer } from "@/components/billboard/background-layer";
import { ClockDisplay } from "@/components/billboard/clock-display";
import { QROverlay } from "@/components/billboard/qr-overlay";
import { mockEmployees, backgroundImages } from "@/lib/mock-data";

export const metadata = {
  title: "Birthdays - Company Billboard",
  description: "Celebrate your colleagues",
};

export default function BirthdaysPage() {
  return (
    <div className="h-screen w-screen overflow-hidden relative">
      <BackgroundLayer images={backgroundImages} blur />

      <header className="absolute top-0 left-0 right-0 z-40 p-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-xl font-bold text-primary-foreground">A</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Acme Corp</h1>
              <p className="text-sm text-muted-foreground">Team Birthdays</p>
            </div>
          </div>
          <ClockDisplay />
        </div>
      </header>

      <main className="h-full pt-28">
        <BirthdaySlide employees={mockEmployees} />
      </main>

      <QROverlay currentSlide="birthdays" />
    </div>
  );
}
