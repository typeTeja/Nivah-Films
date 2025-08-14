import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CopyGeneratorForm } from "@/components/copy-generator-form";

export default function CopyGeneratorPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold font-headline">AI-Powered Copywriter</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Generate compelling taglines and ad copy from your key talking points. Let our AI kickstart your creative process.
            </p>
          </div>
          <CopyGeneratorForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
