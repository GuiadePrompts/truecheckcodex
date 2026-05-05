"use client";

import { useEffect, useMemo, useState } from "react";
import { Mock3DViewer } from "@/components/Mock3DViewer";
import { ProcessingSteps, STEPS } from "@/components/ProcessingSteps";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    return () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, [imageUrl]);

  const canGenerate = useMemo(() => Boolean(file) && !isProcessing, [file, isProcessing]);

  const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextFile = event.target.files?.[0];
    if (!nextFile) return;

    if (imageUrl) URL.revokeObjectURL(imageUrl);
    setFile(nextFile);
    setImageUrl(URL.createObjectURL(nextFile));
    setCurrentStep(-1);
    setIsComplete(false);
  };

  const startGeneration = () => {
    if (!file || isProcessing) return;

    setIsProcessing(true);
    setCurrentStep(0);
    setIsComplete(false);

    STEPS.forEach((_, index) => {
      setTimeout(() => {
        setCurrentStep(index);
        if (index === STEPS.length - 1) {
          setIsProcessing(false);
          setIsComplete(true);
        }
      }, index * 1000);
    });
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-6 py-12">
      <section className="card p-10">
        <p className="mb-3 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
          Prototype • Local only
        </p>
        <h1 className="text-4xl font-bold tracking-tight">ImageTo3D Studio</h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          Transforme imagens em assets 3D de forma visual com um fluxo simulado de IA. Este protótipo roda 100% local, sem banco, sem autenticação e sem APIs externas.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="card space-y-5">
          <h2 className="text-xl font-semibold">1) Upload & Input</h2>

          <label className="block cursor-pointer rounded-xl border border-dashed border-slate-700 bg-slate-900/60 p-6 text-center hover:border-cyan-500/60">
            <input type="file" accept="image/*" className="hidden" onChange={onFileChange} />
            <p className="font-medium text-slate-200">Clique para enviar uma imagem</p>
            <p className="mt-1 text-sm text-slate-400">PNG, JPG, WEBP…</p>
          </label>

          {imageUrl ? (
            <div>
              <p className="mb-2 text-sm text-slate-300">Preview da imagem:</p>
              <img src={imageUrl} alt="Preview do upload" className="h-56 w-full rounded-xl border border-slate-800 object-cover" />
            </div>
          ) : (
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 text-sm text-slate-400">
              Nenhuma imagem enviada ainda.
            </div>
          )}

          <button className="btn-primary w-full" onClick={startGeneration} disabled={!canGenerate}>
            {isProcessing ? "Generating..." : "Generate 3D Asset"}
          </button>
        </div>

        <div className="card space-y-5">
          <h2 className="text-xl font-semibold">2) Processing Pipeline</h2>
          <ProcessingSteps currentStep={currentStep} />
        </div>
      </section>

      {isComplete && (
        <section className="card space-y-6">
          <div>
            <h2 className="text-xl font-semibold">3) Mock 3D Preview</h2>
            <p className="text-sm text-slate-400">Objeto temporário renderizado com React Three Fiber.</p>
          </div>

          <Mock3DViewer />

          <div className="flex flex-wrap gap-3">
            <button className="btn-secondary">Download GLB</button>
            <button className="btn-secondary">Download OBJ</button>
            <button className="btn-secondary">Download Texture</button>
          </div>
        </section>
      )}
    </main>
  );
}
