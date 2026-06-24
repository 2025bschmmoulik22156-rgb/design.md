import React, { useState } from 'react';
import {
  Sparkles,
  TerminalSquare,
  Upload,
  ChevronDown,
  Layers,
  Database,
  Wand2,
  Settings,
  History,
  Workflow
} from 'lucide-react';

function App() {
  const [intent, setIntent] = useState('');
  const [targetOutput, setTargetOutput] = useState('AKHIL V3 Framework');
  const [outputResult, setOutputResult] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!intent) return;
    setIsGenerating(true);

    try {
      const response = await fetch(import.meta.env.VITE_API_URL || 'http://localhost:3001/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          intent,
          framework: targetOutput,
          context: [] // Simulated context for now
        }),
      });

      const data = await response.json();
      if (data.success) {
        setOutputResult(data.result);
      } else {
        setOutputResult(`Error: ${data.message || 'Generation failed'}`);
      }
    } catch (error) {
      setOutputResult('Error: Could not connect to the Forge engine. Ensure the backend is running.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex h-screen w-full bg-surface overflow-hidden font-body-md text-on-surface">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-surface-container border-r border-outline-variant flex flex-col">
        <div className="p-6 border-b border-outline-variant flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-on-primary">
            <Sparkles size={18} />
          </div>
          <div>
            <h1 className="font-headline-md text-lg tracking-tight leading-tight">Pramod's AI</h1>
            <p className="text-secondary text-xs font-label-md tracking-wider">THE FORGE</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div>
            <p className="text-on-surface-variant font-label-md text-xs mb-3 px-2">MODULES</p>
            <nav className="space-y-1">
              <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-md bg-surface-container-high text-primary font-medium">
                <TerminalSquare size={16} />
                Command Center
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-md text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface transition-colors">
                <Layers size={16} />
                Asset Library
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-md text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface transition-colors">
                <Workflow size={16} />
                Prompt Chains
              </a>
            </nav>
          </div>

          <div>
            <p className="text-on-surface-variant font-label-md text-xs mb-3 px-2">RECENT</p>
            <nav className="space-y-1">
              <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-md text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface transition-colors text-sm">
                <History size={14} />
                Cyberpunk Market
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-md text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface transition-colors text-sm">
                <History size={14} />
                Diwali Campaign '24
              </a>
            </nav>
          </div>
        </div>

        <div className="p-4 border-t border-outline-variant">
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-md text-on-surface-variant hover:bg-surface-container-highest transition-colors">
            <Settings size={16} />
            Preferences
          </a>
        </div>
      </aside>

      {/* Main Canvas */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-surface-bright/20 via-surface to-surface">
        <header className="h-16 flex items-center justify-between px-8 border-b border-outline-variant/50 backdrop-blur-sm z-10">
          <h2 className="font-headline-md text-xl">Unified Command Center</h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-on-surface-variant bg-surface-container-lowest border border-outline-variant rounded-full px-4 py-1.5">
              <Database size={14} className="text-secondary" />
              <span>Model: GPT-4o Architecture</span>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">

            {/* Left Column: Input Form */}
            <div className="lg:col-span-5 flex flex-col gap-6">

              <div className="card-glass">
                <h3 className="font-headline-md text-lg mb-4 flex items-center gap-2">
                  <Wand2 size={18} className="text-primary" />
                  Raw Intent
                </h3>
                <textarea
                  className="input-field min-h-[160px] resize-y"
                  placeholder="Describe your abstract idea, aesthetic, or goal. e.g., 'A futuristic Indian street market infused with cyberpunk elements, focusing on neon turmeric and kumkum colors.'"
                  value={intent}
                  onChange={(e) => setIntent(e.target.value)}
                />
              </div>

              <div className="card-glass flex flex-col gap-4">
                <div>
                  <label className="block font-label-md text-on-surface-variant text-xs mb-2">TARGET OUTPUT ARCHITECTURE</label>
                  <div className="relative">
                    <select
                      className="input-field appearance-none"
                      value={targetOutput}
                      onChange={(e) => setTargetOutput(e.target.value)}
                    >
                      <option value="AKHIL V3 Framework">AKHIL V3 Framework</option>
                      <option value="Master Prompt Engineer v4.0">Master Prompt Engineer v4.0</option>
                      <option value="Midjourney V6 Structured">Midjourney V6 Structured</option>
                      <option value="DALL-E 3 Narrative">DALL-E 3 Narrative</option>
                    </select>
                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-on-surface-variant">
                      <ChevronDown size={16} />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block font-label-md text-on-surface-variant text-xs mb-2">CONTEXT (OPTIONAL)</label>
                  <button className="w-full btn-secondary border-dashed border-2 hover:border-secondary hover:text-secondary group">
                    <Upload size={18} className="mr-2 group-hover:-translate-y-1 transition-transform" />
                    Upload Image, PDF, or URL
                  </button>
                </div>
              </div>

              <button
                className="btn-primary w-full relative overflow-hidden"
                onClick={handleGenerate}
                disabled={isGenerating || !intent.trim()}
              >
                {isGenerating ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Executing Alchemy...
                  </span>
                ) : (
                  <>
                    <span className="relative z-10 flex items-center gap-2 font-bold tracking-wide">
                      <Sparkles size={18} />
                      GENERATE ARCHITECTURE
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-container via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                  </>
                )}
              </button>

            </div>

            {/* Right Column: Output/Result */}
            <div className="lg:col-span-7">
              <div className="card-glass h-full min-h-[500px] flex flex-col border-tertiary/20">
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-outline-variant/50">
                  <h3 className="font-headline-md text-lg text-tertiary-container flex items-center gap-2">
                    <TerminalSquare size={18} />
                    Technical Architecture
                  </h3>
                  <div className="flex gap-2">
                    <button className="text-xs font-label-md text-on-surface-variant hover:text-secondary px-2 py-1 transition-colors">COPY</button>
                    <button className="text-xs font-label-md text-on-surface-variant hover:text-secondary px-2 py-1 transition-colors">EXPORT</button>
                  </div>
                </div>

                <div className="flex-1 bg-surface-container-lowest rounded-md border border-outline-variant p-4 font-mono text-sm text-on-surface-variant overflow-y-auto whitespace-pre-wrap">
                  {outputResult ? outputResult : (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-50 space-y-4">
                      <Layers size={48} className="text-outline" />
                      <p className="max-w-xs font-body-md text-on-surface-variant">
                        The Forge is idle. Input your raw intent and initiate alchemy to generate prompt architecture.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
