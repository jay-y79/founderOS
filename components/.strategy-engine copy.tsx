"use client";
// Force l'import de la clé depuis le fichier outputs
import outputs from '@/amplify_outputs.json';

import React, { useState, useCallback } from "react";
import {
  Upload,
  Sparkles,
  FileText,
  X,
  Lightbulb,
  Wand2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ReasoningConsole, type LogEntry } from "@/components/reasoning-console";
import { post } from 'aws-amplify/api'; // Importation cruciale

// 1. Change l'import
import { generateClient } from 'aws-amplify/data';
import type { Schema } from '@/amplify/data/resource';

export function StrategyEngine() {
  const [idea, setIdea] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [testComplete, setTestComplete] = useState(false);

  // --- Gestion des fichiers ---
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles((prev) => [...prev, ...droppedFiles]);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
    }
  }, []);

  const removeFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  // 2. Dans ta fonction runStressTest, remplace le bloc try/catch :
const runStressTest = async () => {
  if (!idea.trim()) return;

  // On passe la configuration en DIRECT au client pour ne laisser aucune place au doute
  const client = generateClient<Schema>({
    authMode: 'apiKey',
    authToken: outputs.data.api_key // On force l'utilisation de la clé présente dans le JSON
  });

  setIsRunning(true);
  setLogs([]);
  
  setTestComplete(false);

  
  addLog("SYSTEM", "Contacting Board of Directors...");

  // --- PREMIER ESSAI AVEC LE CLIENT DATA (AppSync) ---
  try {
    const result = await client.queries.analyzeStartup({
      idea: idea
    });

    // Extraction directe de la chaîne de caractères
    const responseText = result.data; 

    if (responseText) {
      // On affiche directement la réponse brute de Nova
      addLog("VC_SKEPTIC", "Analysis Complete:");
      addLog("SYSTEM", responseText); 
      setTestComplete(true);
    } else {
      addLog("SYSTEM", "Error: The Board returned an empty response.");
    }

  } catch (error: any) {
    console.error("Client Error:", error);
    addLog("SYSTEM", "Connection Error. Check your internet or AWS Sandbox.");
  } finally {
    setIsRunning(false);
  }

// --- DEUXIEME ESSAI AVEC UN APPEL DIRECT VIA API REST (Contournement AppSync) ---
  // try {
  //   // Appel via le client Data (AppSync)
  //   const { data: response, errors } = await client.queries.analyzeStartup({
  //     idea: idea
  //   });

  //   if (errors) {
  //    // throw new Error(errors[0].message);
  //     console.error("AppSync Errors:", errors);
  //     addLog("SYSTEM", "The Board encountered an error: " + errors[0].message);
  //     return;
  //   }

  //   // --- LA CORRECTION EST ICI ---
  //   // 'response' est directement la chaîne de caractères renvoyée par la Lambda
  //   if (response) {
  //     addLog("VC_SKEPTIC", "Analysis received. Relaying verdict...");
      
  //     // On ajoute l'analyse complète dans les logs pour qu'elle s'affiche dans la console
  //     addLog("SYSTEM", response); 
      
  //     setTestComplete(true);
  //   } else {
  //     addLog("SYSTEM", "The Board remained silent. Try refining your idea.");
  //   }

  //   // addLog("VC_SKEPTIC", "Analysis complete.");
  //   // addLog("SYSTEM", response || "No response from Nova.");
  //   // setTestComplete(true);

  // } catch (error: any) {
  //   console.error("Erreur:", error);
  //   addLog("SYSTEM", "The Board is busy. Please try again.");
  // } finally {
  //   setIsRunning(false);
  // }
  
};

  // Helper pour ajouter des logs proprement
  const addLog = (agent: LogEntry["agent"], content: string) => {
    setLogs((prev) => [
      ...prev,
      {
        agent,
        content,
        timestamp: new Date().toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      },
    ]);
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Strategy Engine <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full ml-2">Nova Pro Live</span>
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Stress-test your startup idea with real-time AWS Bedrock analysis
        </p>
      </div>

      {/* Input Section */}
      <div className="flex flex-col gap-4">
        <div className="relative">
          <div className="absolute left-4 top-4">
            <Lightbulb className="w-4 h-4 text-muted-foreground" />
          </div>
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            disabled={isRunning}
            placeholder="Describe your startup idea in detail..."
            className="w-full min-h-[120px] rounded-xl border border-border bg-card text-foreground px-4 py-4 pl-11 text-sm leading-relaxed resize-none focus:ring-2 focus:ring-primary/30 outline-none transition-all"
          />
        </div>

        {/* Drag & Drop Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "relative flex flex-col items-center justify-center gap-3 p-8 rounded-xl border-2 border-dashed transition-all",
            isDragging ? "border-primary bg-primary/5" : "border-border bg-card/50"
          )}
        >
          <input type="file" multiple onChange={handleFileInput} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-secondary">
            <Upload className="w-5 h-5 text-muted-foreground" />
          </div>
          <p className="text-sm font-medium">Upload pitch decks & sketches (Multi-modal ready)</p>
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={runStressTest}
          disabled={!idea.trim() || isRunning}
          className={cn(
            "flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold transition-all",
            idea.trim() && !isRunning
              ? "bg-primary text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/20"
              : "bg-secondary text-muted-foreground cursor-not-allowed"
          )}
        >
          <Sparkles className={cn("w-4 h-4", isRunning && "animate-spin")} />
          {isRunning ? "Nova Pro is thinking..." : "Run AI Stress Test"}
        </button>
      </div>

      {/* Reasoning Console */}
      <ReasoningConsole logs={logs} isRunning={isRunning} />

      {/* Final Action */}
      {testComplete && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-sm font-semibold bg-accent text-accent-foreground hover:opacity-90 transition-all"
          >
            <Wand2 className="w-4 h-4" />
            Generate MVP Roadmap based on Nova's Verdict
          </button>
        </div>
      )}
      
    </div>
  );
}
