import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { useRef, useEffect, useState } from "react";
import { RefreshCw, Upload, Copy, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/lib/auth";

declare global {
  interface Window {
    monaco?: any;
  }
}

const DEFAULT_CODE = `module 0x1::HelloWorld {
  use std::signer;

  struct Hello has key {
    message: vector<u8>
  }

  public fun create_hello(account: &signer, message: vector<u8>) {
    move_to(account, Hello { message })
  }

  public fun get_message(account: address): vector<u8> acquires Hello {
    borrow_global<Hello>(account).message
  }
}`;

export default function Playground() {
  const editorRef = useRef<any>(null);
  const monacoRef = useRef<any>(null);
  const { toast } = useToast();
  const { authenticated } = useAuth();
  const [code, setCode] = useState(() => {
    return localStorage.getItem("playground-code") || DEFAULT_CODE;
  });
  const [consoleLogs, setConsoleLogs] = useState<string[]>(() => {
    const saved = localStorage.getItem("playground-console");
    return saved ? JSON.parse(saved) : [];
  });
  const [isCompiling, setIsCompiling] = useState(false);

  // Initialize Monaco Editor
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.50.0/min/vs/loader.min.js";
    script.async = true;
    script.onload = () => {
      const require = (window as any).require;
      if (require?.config) {
        require.config({ 
          paths: { vs: "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.50.0/min/vs" } 
        });
      }
      require(["vs/editor/editor.main"], () => {
        if (!monacoRef.current && editorRef.current) {
          monacoRef.current = window.monaco;
          
          // Register Move language
          window.monaco.languages.register({ id: "move" });
          window.monaco.languages.setMonarchTokensProvider("move", {
            tokenizer: {
              root: [
                [/\b(module|struct|fun|public|native|acquires|let|mut|move|copy|drop|store|key)\b/, "keyword"],
                [/\b(u8|u16|u32|u64|u128|bool|address|vector)\b/, "type"],
                [/"[^"]*"/, "string"],
                [/\/\/.*/, "comment"],
                [/\/\*.*?\*\//, "comment"],
                [/[0-9]+/, "number"],
                [/[a-zA-Z_][a-zA-Z0-9_]*/, "identifier"],
                [/[{}()[\],;]/, "delimiter"],
              ],
            },
          });

          const editor = window.monaco.editor.create(editorRef.current, {
            value: code,
            language: "move",
            theme: "vs-dark",
            fontSize: 14,
            fontFamily: '"JetBrains Mono", monospace',
            wordWrap: "on",
            automaticLayout: true,
            minimap: { enabled: true },
            scrollBeyondLastLine: false,
          });

          editor.onDidChangeModelContent(() => {
            const newCode = editor.getValue();
            setCode(newCode);
            localStorage.setItem("playground-code", newCode);
          });
        }
      });
    };
    document.head.appendChild(script);

    return () => {
      if (monacoRef.current?.editor?.getEditors) {
        monacoRef.current.editor.getEditors().forEach((e: any) => e.dispose());
      }
    };
  }, []);

  const handleDeploy = async () => {
    if (!authenticated) {
      toast({
        title: "Sign In Required",
        description: "Please sign in to deploy contracts",
        variant: "destructive",
      });
      return;
    }

    setIsCompiling(true);
    setConsoleLogs(["Compiling Move module..."]);

    try {
      const response = await fetch("/api/compile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      if (!response.ok) {
        const error = await response.json();
        setConsoleLogs((prev) => [
          ...prev,
          `❌ Compilation Error: ${error.message || "Unknown error"}`,
        ]);
        return;
      }

      const result = await response.json();
      setConsoleLogs((prev) => [
        ...prev,
        "✅ Compilation successful!",
        ...(result.logs || []),
      ]);

      toast({
        title: "Success!",
        description: "Contract compiled successfully",
      });
    } catch (error) {
      setConsoleLogs((prev) => [
        ...prev,
        `❌ Error: ${error instanceof Error ? error.message : "Failed to compile"}`,
      ]);
    } finally {
      setIsCompiling(false);
      localStorage.setItem("playground-console", JSON.stringify(consoleLogs));
    }
  };

  const handleReset = () => {
    setCode(DEFAULT_CODE);
    localStorage.setItem("playground-code", DEFAULT_CODE);
    localStorage.removeItem("playground-console");
    setConsoleLogs([]);
    toast({ title: "Editor reset" });
  };

  const handleClearConsole = () => {
    setConsoleLogs([]);
    localStorage.removeItem("playground-console");
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    toast({ title: "Code copied to clipboard" });
  };

  return (
    <div className="h-screen flex flex-col bg-black text-white">
      <Navbar />
      
      <div className="flex-grow flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="h-14 border-b border-border flex items-center px-4 justify-between bg-card">
          <span className="font-mono text-sm text-primary font-bold">main.move</span>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopyCode}
              className="text-xs hover:text-primary hover:bg-transparent"
              data-testid="button-copy"
            >
              <Copy className="h-3 w-3 mr-2" /> COPY
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              className="text-xs hover:text-primary hover:bg-transparent"
              data-testid="button-reset"
            >
              <RefreshCw className="h-3 w-3 mr-2" /> RESET
            </Button>
            <Button
              size="sm"
              onClick={handleDeploy}
              disabled={isCompiling}
              className="bg-primary text-black hover:bg-white text-xs font-bold rounded-none h-8"
              data-testid="button-deploy"
            >
              <Upload className="h-3 w-3 mr-2" /> {isCompiling ? "COMPILING..." : "DEPLOY"}
            </Button>
          </div>
        </div>

        {/* Editor + Console Layout */}
        <div className="flex-grow flex flex-col overflow-hidden gap-0">
          {/* Editor */}
          <div
            ref={editorRef}
            className="flex-grow bg-[#1e1e1e]"
            data-testid="editor-main"
          />

          {/* Console Panel */}
          <div className="h-48 border-t border-border flex flex-col bg-[#1c2333] overflow-hidden">
            <div className="h-10 border-b border-border flex items-center px-4 justify-between bg-card">
              <span className="font-mono text-xs text-primary font-bold">CONSOLE OUTPUT</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearConsole}
                className="text-xs hover:text-primary hover:bg-transparent"
                data-testid="button-clear-console"
              >
                Clear
              </Button>
            </div>
            <div
              className="flex-grow overflow-y-auto p-4 font-mono text-sm text-gray-300"
              data-testid="console-output"
            >
              {consoleLogs.length === 0 ? (
                <div className="text-gray-600">Ready to compile...</div>
              ) : (
                consoleLogs.map((log, idx) => (
                  <div
                    key={idx}
                    className={log.startsWith("✅") ? "text-green-400" : log.startsWith("❌") ? "text-red-400" : ""}
                  >
                    {log}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
