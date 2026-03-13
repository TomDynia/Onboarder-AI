/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Terminal, 
  Code2, 
  Cpu, 
  Workflow, 
  CheckCircle2, 
  ChevronRight, 
  AlertCircle, 
  Monitor, 
  Apple, 
  ExternalLink,
  Copy,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type OS = 'windows' | 'mac' | null;

interface Step {
  id: number;
  title: string;
  icon: React.ReactNode;
  description: string;
}

const STEPS: Step[] = [
  { id: 0, title: "Bienvenue", icon: <Terminal className="w-6 h-6" />, description: "Introduction et choix du système" },
  { id: 1, title: "Fondations", icon: <Code2 className="w-6 h-6" />, description: "Terminal & IDE" },
  { id: 2, title: "Environnement", icon: <Cpu className="w-6 h-6" />, description: "Node.js & Git" },
  { id: 3, title: "Claude Code", icon: <Terminal className="w-6 h-6" />, description: "Installation & API" },
  { id: 4, title: "n8n", icon: <Workflow className="w-6 h-6" />, description: "Automatisation" },
  { id: 5, title: "Checklist", icon: <CheckCircle2 className="w-6 h-6" />, description: "Validation finale" },
];

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [os, setOs] = useState<OS>(null);
  const [errorText, setErrorText] = useState("");
  const [showErrorHelp, setShowErrorHelp] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-xl">
              <h2 className="text-2xl font-bold text-blue-900 mb-2">Bonjour Stagiaire ! 👋</h2>
              <p className="text-blue-800">
                Je suis ton <strong>Assistant Onboarding</strong>. Mon objectif est de te préparer pour ta formation 
                <strong> IA & Automatisation</strong>. Nous allons configurer ensemble ton environnement de travail.
              </p>
            </div>
            
            <div className="space-y-4">
              <p className="font-medium text-gray-700">Pour commencer, quel est ton système d'exploitation ?</p>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setOs('windows')}
                  className={`flex flex-col items-center justify-center p-8 rounded-2xl border-2 transition-all ${os === 'windows' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'}`}
                >
                  <Monitor className={`w-12 h-12 mb-3 ${os === 'windows' ? 'text-blue-600' : 'text-gray-400'}`} />
                  <span className={`font-bold ${os === 'windows' ? 'text-blue-900' : 'text-gray-600'}`}>Windows</span>
                </button>
                <button 
                  onClick={() => setOs('mac')}
                  className={`flex flex-col items-center justify-center p-8 rounded-2xl border-2 transition-all ${os === 'mac' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'}`}
                >
                  <Apple className={`w-12 h-12 mb-3 ${os === 'mac' ? 'text-blue-600' : 'text-gray-400'}`} />
                  <span className={`font-bold ${os === 'mac' ? 'text-blue-900' : 'text-gray-600'}`}>macOS</span>
                </button>
              </div>
            </div>

            {os && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <button 
                  onClick={handleNext}
                  className="w-full bg-blue-700 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-800 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
                >
                  C'est parti ! <ChevronRight className="w-5 h-5" />
                </button>
              </motion.div>
            )}
          </div>
        );

      case 1:
        return (
          <div className="space-y-8">
            <header>
              <h2 className="text-3xl font-bold text-gray-900">Étape 1 : Les Fondations 🏗️</h2>
              <p className="text-gray-600 mt-2">Installons ton terminal et ton éditeur de code.</p>
            </header>

            <div className="grid gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-50 p-3 rounded-xl">
                    <Terminal className="w-6 h-6 text-blue-700" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">Warp Terminal</h3>
                    <p className="text-gray-600 mt-1">Le terminal "du futur" avec IA intégrée et une ergonomie moderne.</p>
                    <a 
                      href="https://www.warp.dev/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-4 text-blue-700 font-semibold hover:underline"
                    >
                      Télécharger Warp <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-50 p-3 rounded-xl">
                    <Code2 className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">VS Code</h3>
                    <p className="text-gray-600 mt-1">L'éditeur de code indispensable pour tout développeur.</p>
                    <a 
                      href="https://code.visualstudio.com/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-4 text-blue-700 font-semibold hover:underline"
                    >
                      Télécharger VS Code <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-blue-600" />
              <p className="text-blue-800 text-sm font-medium">Une fois les deux outils installés, clique sur "Suivant".</p>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-8">
            <header>
              <h2 className="text-3xl font-bold text-gray-900">Étape 2 : L'Environnement Technique 🛠️</h2>
              <p className="text-gray-600 mt-2">Configurons les moteurs de ton développement.</p>
            </header>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm">1</span> Node.js (Version LTS)
                </h3>
                <p className="text-gray-600 mt-2">Requis pour faire tourner Claude Code et de nombreux outils modernes.</p>
                <a 
                  href="https://nodejs.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-3 text-blue-700 font-semibold hover:underline"
                >
                  Installer Node.js LTS <ExternalLink className="w-4 h-4" />
                </a>
                
                <div className="mt-4 bg-slate-900 rounded-xl p-4 relative group">
                  <code className="text-blue-400 font-mono">node -v</code>
                  <button 
                    onClick={() => copyToClipboard('node -v', 'node-v')}
                    className="absolute right-4 top-4 text-gray-400 hover:text-white transition-colors"
                  >
                    {copied === 'node-v' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <p className="text-gray-500 text-xs mt-2">Tape cette commande dans Warp pour vérifier l'installation.</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm">2</span> Git
                </h3>
                <p className="text-gray-600 mt-2">Pour la sauvegarde et le versioning de ton code.</p>
                <a 
                  href="https://git-scm.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-3 text-blue-700 font-semibold hover:underline"
                >
                  Installer Git <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        );

      case 3:
        const installCmd = os === 'windows' 
          ? 'npm install -g @anthropic-ai/claude-code' 
          : 'curl -s https://claude.ai/install | sh';

        return (
          <div className="space-y-8">
            <header>
              <h2 className="text-3xl font-bold text-gray-900">Étape 3 : Configuration Claude Code 🚀</h2>
              <p className="text-gray-600 mt-2">C'est ici que la magie commence. Installons ton agent IA.</p>
            </header>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4">1. Installation</h3>
                <div className="bg-slate-900 rounded-xl p-4 relative group">
                  <code className="text-blue-400 font-mono break-all">{installCmd}</code>
                  <button 
                    onClick={() => copyToClipboard(installCmd, 'install-claude')}
                    className="absolute right-4 top-4 text-gray-400 hover:text-white transition-colors"
                  >
                    {copied === 'install-claude' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-sm text-gray-500 mt-2 italic">Copie et colle cette commande dans ton terminal Warp.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-2">2. Authentification</h3>
                <p className="text-gray-600">
                  Tu auras besoin d'une <strong>Clé API Anthropic</strong> ou d'un compte <strong>Claude Pro</strong>. 
                  L'agent te guidera lors de la première utilisation.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4">3. Vérification</h3>
                <div className="bg-slate-900 rounded-xl p-4 relative group">
                  <code className="text-blue-400 font-mono">claude --help</code>
                  <button 
                    onClick={() => copyToClipboard('claude --help', 'claude-help')}
                    className="absolute right-4 top-4 text-gray-400 hover:text-white transition-colors"
                  >
                    {copied === 'claude-help' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-sm text-gray-500 mt-2">Si tu vois une liste de commandes, c'est gagné ! ✅</p>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-8">
            <header>
              <h2 className="text-3xl font-bold text-gray-900">Étape 4 : Configuration n8n 🤖</h2>
              <p className="text-gray-600 mt-2">L'outil ultime pour automatiser tes tâches chronophages.</p>
            </header>

            <div className="grid gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900">Option Desktop (Recommandée)</h3>
                <p className="text-gray-600 mt-2">Plus simple pour débuter, s'installe comme une application classique.</p>
                <a 
                  href="https://n8n.io/docs/getting-started/installation/desktop/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 text-blue-700 font-semibold hover:underline"
                >
                  Télécharger n8n Desktop <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-100 opacity-75">
                <h3 className="text-xl font-bold text-gray-900">Alternative : Compte Cloud</h3>
                <p className="text-gray-600 mt-2">Si l'installation locale est impossible, tu peux utiliser la version Cloud.</p>
                <a 
                  href="https://n8n.io/cloud/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 text-gray-500 font-semibold hover:underline"
                >
                  Voir n8n Cloud <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-8">
            <header>
              <h2 className="text-3xl font-bold text-gray-900">Félicitations ! 🎉</h2>
              <p className="text-gray-600 mt-2">Tu es prêt pour la formation. Voici ton récapitulatif à montrer au formateur.</p>
            </header>

            <div className="bg-white p-8 rounded-3xl border-2 border-blue-100 shadow-xl space-y-6">
              <h3 className="text-2xl font-black text-blue-900 uppercase tracking-tight border-b pb-4">Checklist de Validation</h3>
              
              <ul className="space-y-4">
                {[
                  "Warp Terminal installé",
                  "VS Code prêt à l'emploi",
                  "Node.js LTS fonctionnel",
                  "Git configuré",
                  "Claude Code installé & authentifié",
                  "n8n Desktop installé"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-lg text-gray-700">
                    <div className="bg-blue-100 p-1 rounded-full">
                      <Check className="w-5 h-5 text-blue-600" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-6">
                <div className="bg-blue-900 text-white p-6 rounded-2xl">
                  <p className="text-blue-200 text-sm uppercase font-bold tracking-widest mb-1">Statut</p>
                  <p className="text-2xl font-bold">PRÊT POUR L'IA & L'AUTOMATISATION 🚀</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setCurrentStep(0)}
              className="text-blue-700 font-semibold hover:underline"
            >
              Recommencer le parcours
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F4F8] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Sidebar / Navigation */}
      <div className="fixed left-0 top-0 h-full w-20 md:w-64 bg-white border-r border-slate-200 hidden sm:flex flex-col">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-[#1a237e] via-[#3949ab] to-[#7986cb] p-2 rounded-lg shadow-md">
              <Workflow className="w-6 h-6 text-white" />
            </div>
            <div className="hidden md:block">
              <span className="font-black text-xl text-[#1a237e] tracking-tighter">DYNIA</span>
              <p className="text-[10px] font-bold text-slate-400 uppercase leading-none">Academy</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {STEPS.map((step) => (
            <button
              key={step.id}
              onClick={() => step.id <= currentStep && setCurrentStep(step.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                currentStep === step.id 
                  ? 'bg-blue-50 text-blue-700 font-bold' 
                  : step.id < currentStep 
                    ? 'text-slate-400 hover:bg-slate-50' 
                    : 'text-slate-300 cursor-not-allowed'
              }`}
            >
              <div className={`p-2 rounded-lg ${currentStep === step.id ? 'bg-blue-100' : 'bg-transparent'}`}>
                {step.icon}
              </div>
              <div className="text-left hidden md:block">
                <p className="text-sm leading-none">{step.title}</p>
                <p className="text-[10px] opacity-60 mt-1 font-normal">{step.description}</p>
              </div>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-100">
          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">Dynia Academy</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="sm:ml-20 md:ml-64 p-4 md:p-12 max-w-5xl mx-auto">
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderStepContent()}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons (Bottom) */}
          {currentStep > 0 && currentStep < STEPS.length - 1 && (
            <div className="mt-12 flex items-center justify-between pt-8 border-t border-slate-200">
              <button 
                onClick={handleBack}
                className="text-slate-500 font-semibold hover:text-slate-900 transition-colors"
              >
                Retour
              </button>
              <button 
                onClick={handleNext}
                className="bg-blue-700 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-800 transition-all shadow-lg shadow-blue-100 flex items-center gap-2"
              >
                Étape suivante <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Error Help Section */}
          {currentStep > 0 && currentStep < 5 && (
            <div className="mt-16">
              <button 
                onClick={() => setShowErrorHelp(!showErrorHelp)}
                className="flex items-center gap-2 text-blue-600 text-sm font-semibold hover:bg-blue-50 px-3 py-2 rounded-lg transition-colors"
              >
                <AlertCircle className="w-4 h-4" /> Un problème ? Une erreur dans le terminal ?
              </button>
              
              <AnimatePresence>
                {showErrorHelp && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 p-6 bg-white border-2 border-blue-50 rounded-2xl space-y-4">
                      <p className="text-slate-700 font-medium">Copie-colle ton erreur ici, je vais t'aider :</p>
                      <textarea 
                        value={errorText}
                        onChange={(e) => setErrorText(e.target.value)}
                        placeholder="Ex: command not found: claude..."
                        className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      />
                      {errorText && (
                        <div className="bg-blue-50 p-4 rounded-xl text-blue-900 text-sm">
                          <p className="font-bold mb-1">Analyse de l'erreur :</p>
                          <p>
                            {errorText.toLowerCase().includes('command not found') 
                              ? "Il semble que l'outil ne soit pas dans ton PATH ou n'est pas encore installé. Vérifie que tu as bien redémarré ton terminal après l'installation."
                              : "Je vois un souci. Vérifie ta connexion internet et assure-toi d'avoir les droits d'administrateur sur ton poste."}
                          </p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
