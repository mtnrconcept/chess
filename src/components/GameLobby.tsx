import React, { useState, useEffect } from 'react';
import { Users, Play, Search, Filter, Star, Clock, Zap, Target } from 'lucide-react';
import { StorageService } from '../services/storage';
import { ChessVariant } from '../types';

interface GameLobbyProps {
  onStartGame: (variant: ChessVariant) => void;
}

export function GameLobby({ onStartGame }: GameLobbyProps) {
  const [variants, setVariants] = useState<ChessVariant[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  
  const storageService = StorageService.getInstance();

  useEffect(() => {
    loadVariants();
  }, []);

  const loadVariants = () => {
    const loadedVariants = storageService.getVariants();
    setVariants(loadedVariants);
  };

  const filteredVariants = variants.filter(variant => {
    const matchesSearch = variant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         variant.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = selectedDifficulty === 'all' || variant.difficulty === selectedDifficulty;
    const matchesTag = selectedTag === 'all' || variant.tags.includes(selectedTag);
    
    return matchesSearch && matchesDifficulty && matchesTag;
  });

  const allTags = Array.from(new Set(variants.flatMap(v => v.tags)));

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'Facile': return <Target className="w-4 h-4 text-green-600" />;
      case 'Moyen': return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'Difficile': return <Zap className="w-4 h-4 text-orange-600" />;
      case 'Expert': return <Star className="w-4 h-4 text-red-600" />;
      default: return <Target className="w-4 h-4 text-gray-600" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Facile': return 'bg-green-100 text-green-800 border-green-200';
      case 'Moyen': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Difficile': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Expert': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-600 rounded-full text-white">
          <Users className="w-5 h-5" />
          <span className="font-medium">Lobby Multijoueur</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">
          Choisissez votre variante d'échecs
        </h1>
        <p className="text-lg text-gray-600">
          Explorez les variantes créées par la communauté et lancez une partie
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher une variante..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex space-x-3">
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Toute difficulté</option>
              <option value="Facile">Facile</option>
              <option value="Moyen">Moyen</option>
              <option value="Difficile">Difficile</option>
              <option value="Expert">Expert</option>
            </select>
            
            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Tous les tags</option>
              {allTags.map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVariants.map((variant) => (
            <div key={variant.id} className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 group">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
                    {variant.name}
                  </h3>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium border flex items-center space-x-1 ${getDifficultyColor(variant.difficulty)}`}>
                    {getDifficultyIcon(variant.difficulty)}
                    <span>{variant.difficulty}</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                  {variant.description}
                </p>

                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {variant.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-blue-100 text-blue-800 rounded-md text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                    {variant.tags.length > 3 && (
                      <span className="text-gray-500 text-xs">
                        +{variant.tags.length - 3} autres
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4" />
                      <span>{variant.popularity}% populaire</span>
                    </div>
                    <span>{variant.rules.length} règles</span>
                  </div>
                </div>

                <button
                  onClick={() => onStartGame(variant)}
                  className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all flex items-center justify-center space-x-2 group-hover:shadow-md"
                >
                  <Play className="w-5 h-5" />
                  <span>Jouer maintenant</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredVariants.length === 0 && (
          <div className="text-center py-12">
            <Filter className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-500 mb-2">
              Aucune variante trouvée
            </h3>
            <p className="text-gray-400">
              Essayez de modifier vos critères de recherche ou créez une nouvelle variante
            </p>
          </div>
        )}
      </div>
    </div>
  );
}