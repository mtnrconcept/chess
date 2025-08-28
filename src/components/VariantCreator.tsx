import React, { useState } from 'react';
import { Wand2, Zap, Send, Loader2, Sparkles, Code, Tag, Wifi, WifiOff, AlertCircle } from 'lucide-react';
import { AIService } from '../services/aiService';
import { StorageService } from '../services/storage';
import { ChessVariant } from '../types';

interface VariantCreatorProps {
  onVariantCreated: (variant: ChessVariant) => void;
}

export function VariantCreator({ onVariantCreated }: VariantCreatorProps) {
  const [prompt, setPrompt] = useState('');
  const [name, setName] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
  const [generatedVariant, setGeneratedVariant] = useState<ChessVariant | null>(null);
  const [connectionError, setConnectionError] = useState<string>('');

  const aiService = AIService.getInstance();
  const storageService = StorageService.getInstance();

  // Test de connexion au démarrage
  React.useEffect(() => {
    testChatbotConnection();
  }, []);

  const testChatbotConnection = async () => {
    try {
      const connected = await aiService.testConnection();
      setIsConnected(connected);
      if (!connected) {
        setConnectionError('Impossible de se connecter au chatbot local (http://192.168.0.18:1234)');
      } else {
        setConnectionError('');
      }
    } catch (error) {
      setIsConnected(false);
      setConnectionError('Erreur de connexion au chatbot local');
    }
  };

  const examplePrompts = [
    "les pions tirent des missiles à 3 cases",
    "les pièces peuvent fusionner pour devenir plus puissantes",
    "système de boucliers avec cooldown de 3 tours",
    "chaque pièce peut se téléporter une fois",
    "bombes à retardement avec explosion en croix",
    "les déplacements sont déterminés par des dés",
    "pièces invisibles pendant 2 tours",
    "boost de vitesse permettant de jouer deux fois",
    "portails magiques entre les coins de l'échiquier"
  ];

  const handleGenerate = async () => {
    if (!prompt.trim() || !name.trim()) return;

    setIsGenerating(true);
    try {
      const variant = await aiService.generateVariant(prompt, name);
      setGeneratedVariant(variant);
    } catch (error) {
      console.error('Erreur lors de la génération:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    if (!generatedVariant) return;
    
    storageService.saveVariant(generatedVariant);
    onVariantCreated(generatedVariant);
    
    // Reset form
    setPrompt('');
    setName('');
    setGeneratedVariant(null);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Facile': return 'bg-green-100 text-green-800';
      case 'Moyen': return 'bg-yellow-100 text-yellow-800';
      case 'Difficile': return 'bg-orange-100 text-orange-800';
      case 'Expert': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white">
          <Wand2 className="w-5 h-5" />
          <span className="font-medium">Générateur de Variantes IA</span>
              className={`w-full px-6 py-4 text-white rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2 ${
                isConnected 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' 
                  : 'bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800'
              }`}
            <div className="flex items-center space-x-1 ml-2 pl-2 border-l border-white/30">
              {isConnected ? (
                <>
                  <Wifi className="w-4 h-4 text-green-300" />
                  <span>{isConnected ? 'IA en cours de génération...' : 'Génération locale...'}</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-4 h-4 text-red-300" />
                  <span>{isConnected ? 'Générer avec IA' : 'Générer (mode local)'}</span>
                </>
              )}
            </div>
          )
        </div>
        <h1 className="text-3xl font-bold text-gray-900">
          Créez votre variante d'échecs révolutionnaire
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Décrivez vos idées en langage naturel et laissez votre chatbot local générer automatiquement 
          les règles de jeu correspondantes avec du code JavaScript fonctionnel.
        </p>
      </div>

      {connectionError && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="text-sm font-medium text-yellow-800">Connexion au chatbot</h3>
            <p className="text-sm text-yellow-700 mt-1">{connectionError}</p>
            <p className="text-xs text-yellow-600 mt-2">
              Mode de secours activé : génération basique disponible
            </p>
            <button
              onClick={testChatbotConnection}
              className="mt-2 text-xs text-yellow-800 underline hover:text-yellow-900"
            >
              Tester à nouveau la connexion
            </button>
          </div>
        </div>
      )}

      {!generatedVariant ? (
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-gray-700 mb-2 block">
                Nom de la variante
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Échecs Explosifs"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700 mb-2 block">
                Décrivez votre idée révolutionnaire
              </span>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={4}
                placeholder="Décrivez les règles spéciales que vous voulez ajouter aux échecs..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
              />
            </label>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-medium text-gray-700 flex items-center space-x-2">
              <Sparkles className="w-4 h-4" />
              <span>Idées d'inspiration</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {examplePrompts.map((example, index) => (
                <button
                  key={index}
                  onClick={() => setPrompt(example)}
                  className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || !name.trim() || isGenerating}
            className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Génération en cours...</span>
              </>
            ) : (
              <>
                <Zap className="w-5 h-5" />
                <span>Générer la variante</span>
              </>
            )}
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-yellow-500" />
              <span>{generatedVariant.name}</span>
            </h2>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(generatedVariant.difficulty)}`}>
              {generatedVariant.difficulty}
            </span>
          </div>

          <p className="text-gray-600 leading-relaxed">{generatedVariant.description}</p>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
              <Code className="w-5 h-5" />
              <span>Règles générées par IA</span>
            </h3>
            <div className="space-y-3">
              {generatedVariant.rules.map((rule) => (
                <div key={rule.id} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{rule.name}</h4>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      rule.type === 'special' ? 'bg-purple-100 text-purple-800' :
                      rule.type === 'movement' ? 'bg-blue-100 text-blue-800' :
                      rule.type === 'piece-behavior' ? 'bg-green-100 text-green-800' :
                      rule.type === 'board-effect' ? 'bg-orange-100 text-orange-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {rule.type}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{rule.description}</p>
                  <code className="block bg-gray-900 text-green-400 p-3 rounded text-xs font-mono leading-relaxed">
                    {rule.code}
                  </code>
                  {rule.parameters && Object.keys(rule.parameters).length > 0 && (
                    <div className="mt-2 text-xs text-gray-500">
                      <strong>Paramètres:</strong> {JSON.stringify(rule.parameters, null, 2)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-medium text-gray-700 flex items-center space-x-2">
              <Tag className="w-4 h-4" />
              <span>Tags</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {generatedVariant.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              onClick={handleSave}
              className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
            >
              <Send className="w-5 h-5" />
              <span>Sauvegarder et Publier</span>
            </button>
            <button
              onClick={() => setGeneratedVariant(null)}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              Modifier
            </button>
          </div>
        </div>
      )}
    </div>
  );
}