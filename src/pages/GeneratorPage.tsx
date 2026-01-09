/**
 * GeneratorPage.tsx
 * 
 * The main UI component generator page.
 * Users can enter prompts, select frameworks, and generate code.
 */

import { useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Code2, ArrowLeft } from "lucide-react";
import { PromptInput } from "@/components/PromptInput";
import { FrameworkSelector, Framework } from "@/components/FrameworkSelector";
import { CodePreview } from "@/components/CodePreview";
import { Loader } from "@/components/Loader";
import { Button } from "@/components/ui/button";
import { generateCode } from "@/services/mockAI";
import { toast } from "sonner";

const GeneratorPage = () => {
  const [prompt, setPrompt] = useState("");
  const [framework, setFramework] = useState<Framework>("react");
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a description for your component");
      return;
    }

    setIsLoading(true);
    setGeneratedCode(null);

    try {
      const code = await generateCode(prompt, framework);
      setGeneratedCode(code);
      toast.success("Component generated successfully!");
    } catch (error) {
      toast.error("Failed to generate component. Please try again.");
      console.error("Generation error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border sticky top-0 bg-background/80 backdrop-blur-sm z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">
                  PixelPro
                </span>
              </div>
            </div>
            <span className="text-sm text-muted-foreground hidden sm:block">
              UI Component Generator
            </span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Generate UI Components
            </h1>
            <p className="text-muted-foreground">
              Describe your component and choose a framework
            </p>
          </div>

          {/* Generator Card */}
          <div className="bg-card border border-border rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg">
            {/* Input Section */}
            <div className="flex flex-col gap-6 md:grid md:grid-cols-2 mb-6">
              <div className="md:col-span-2">
                <PromptInput
                  value={prompt}
                  onChange={setPrompt}
                  disabled={isLoading}
                />
              </div>

              <FrameworkSelector
                value={framework}
                onChange={setFramework}
                disabled={isLoading}
              />

              <div className="flex">
                <Button
                  variant="generate"
                  size="lg"
                  className="w-full"
                  onClick={handleGenerate}
                  disabled={isLoading || !prompt.trim()}
                >
                  <Sparkles className="w-5 h-5" />
                  {isLoading ? "Generating..." : "Generate Component"}
                </Button>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              {isLoading ? (
                <Loader />
              ) : generatedCode ? (
                <CodePreview code={generatedCode} framework={framework} />
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                    <Code2 className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    Ready to Generate
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-sm">
                    Enter a description above and click generate to create your
                    custom UI component.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-border py-6 mt-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Built with ❤️ for the open-source community • PixelPro v1.0
          </p>
        </div>
      </footer>
    </div>
  );
};

export default GeneratorPage;
