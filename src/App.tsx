import React, { useState } from 'react';
import { HomePage } from './components/HomePage';
import { VariantCreator } from './components/VariantCreator';
import { GameLobby } from './components/GameLobby';
import { ChessGame } from './components/ChessGame';
import { ChessVariant, AppMode } from './types';
import { Home, Wand2, Users, Play } from 'lucide-react';

function App() {
  const [currentMode, setCurrentMode] = useState<AppMode>('home');
  const [selectedVariant, setSelectedVariant] = useState<ChessVariant | null>(null);

  const handleNavigate = (mode: AppMode) => {
    setCurrentMode(mode);
    if (mode !== 'game') {
      setSelectedVariant(null);
    }
  };

  const handleVariantCreated = (variant: ChessVariant) => {
    // Rediriger vers le lobby après création
    setCurrentMode('lobby');
  };

  const handleStartGame = (variant: ChessVariant) => {
    setSelectedVariant(variant);
    setCurrentMode('game');
  };

  const handleBackFromGame = () => {
    setSelectedVariant(null);
    setCurrentMode('lobby');
  };

  const renderNavigation = () => {
    if (currentMode === 'game') return null;

    return (
      <nav className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                ♔
              </div>
              <span className="text-xl font-bold text-gray-900">Échecs IA</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleNavigate('home')}
                className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center space-x-2 ${
                  currentMode === 'home'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                }`}
              >
                <Home className="w-5 h-5" />
                <span>Accueil</span>
              </button>
              
              <button
                onClick={() => handleNavigate('create')}
                className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center space-x-2 ${
                  currentMode === 'create'
                    ? 'bg-purple-100 text-purple-700'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                }`}
              >
                <Wand2 className="w-5 h-5" />
                <span>Créer</span>
              </button>
              
              <button
                onClick={() => handleNavigate('lobby')}
                className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center space-x-2 ${
                  currentMode === 'lobby'
                    ? 'bg-green-100 text-green-700'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                }`}
              >
                <Users className="w-5 h-5" />
                <span>Lobby</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
    );
  };

  const renderContent = () => {
    switch (currentMode) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'create':
        return <VariantCreator onVariantCreated={handleVariantCreated} />;
      case 'lobby':
        return <GameLobby onStartGame={handleStartGame} />;
      case 'game':
        return selectedVariant ? (
          <ChessGame variant={selectedVariant} onBack={handleBackFromGame} />
        ) : null;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderNavigation()}
      {renderContent()}
    </div>
  );
}

export default App;