import React from 'react';
import { Wand2, Users, Play, Sparkles, Zap, Target, Code, Globe } from 'lucide-react';

interface HomePageProps {
  onNavigate: (mode: 'create' | 'lobby' | 'game') => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      icon: <Wand2 className="w-8 h-8 text-purple-600" />,
      title: "Génération IA Révolutionnaire",
      description: "Créez des variantes d'échecs uniques avec des prompts en langage naturel. Notre IA transforme vos idées en règles de jeu fonctionnelles."
    },
    {
      icon: <Code className="w-8 h-8 text-blue-600" />,
      title: "Moteur de Jeu Modulaire",
      description: "Architecture avancée supportant des règles dynamiques : missiles, bombes, téléportation, déplacements aux dés et bien plus."
    },
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      title: "Multijoueur Temps Réel",
      description: "Affrontez d'autres joueurs dans vos variantes personnalisées avec un système de lobby intelligent et matchmaking avancé."
    },
    {
      icon: <Globe className="w-8 h-8 text-orange-600" />,
      title: "Communauté Créative",
      description: "Partagez vos créations, découvrez les variantes populaires et explorez un catalogue grandissant de règles révolutionnaires."
    }
  ];

  const stats = [
    { value: "1000+", label: "Variantes Créées" },
    { value: "50+", label: "Règles Disponibles" },
    { value: "10k+", label: "Parties Jouées" },
    { value: "95%", label: "Satisfaction" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white">
              <Sparkles className="w-5 h-5" />
              <span className="font-medium">Révolutionnez les Échecs avec l'IA</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
              Échecs
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> IA </span>
              Créatifs
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Créez vos propres variantes d'échecs révolutionnaires grâce à l'intelligence artificielle. 
              Transformez vos idées les plus folles en règles de jeu fonctionnelles et affrontez 
              d'autres joueurs dans des parties uniques.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => onNavigate('create')}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl flex items-center space-x-2"
              >
                <Wand2 className="w-6 h-6" />
                <span>Créer une Variante</span>
              </button>
              
              <button
                onClick={() => onNavigate('lobby')}
                className="px-8 py-4 bg-white text-gray-800 rounded-xl font-semibold hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl flex items-center space-x-2 border border-gray-200"
              >
                <Play className="w-6 h-6" />
                <span>Explorer le Lobby</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Fonctionnalités Révolutionnaires
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez une nouvelle façon de jouer aux échecs avec des outils avancés 
            d'intelligence artificielle et une communauté créative.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gray-50 rounded-xl group-hover:bg-gray-100 transition-colors">
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Examples Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Exemples de Variantes Populaires
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Découvrez quelques-unes des variantes les plus créatives créées par notre communauté
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all">
              <div className="flex items-center space-x-2 mb-4">
                <Zap className="w-6 h-6 text-yellow-300" />
                <h3 className="text-xl font-bold">Échecs Explosifs</h3>
              </div>
              <p className="text-blue-100 mb-4">
                Les pièces capturées explosent et détruisent les pièces adjacentes dans un rayon de 3x3.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-200">Difficulté: Expert</span>
                <span className="text-sm text-blue-200">Popularité: 85%</span>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all">
              <div className="flex items-center space-x-2 mb-4">
                <Target className="w-6 h-6 text-green-300" />
                <h3 className="text-xl font-bold">Échecs du Hasard</h3>
              </div>
              <p className="text-blue-100 mb-4">
                Chaque déplacement est déterminé par un lancer de dés, ajoutant une dimension stratégique unique.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-200">Difficulté: Moyen</span>
                <span className="text-sm text-blue-200">Popularité: 72%</span>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all">
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="w-6 h-6 text-purple-300" />
                <h3 className="text-xl font-bold">Téléportation Magique</h3>
              </div>
              <p className="text-blue-100 mb-4">
                Les pièces peuvent se téléporter à travers l'échiquier, transformant complètement la stratégie.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-200">Difficulté: Difficile</span>
                <span className="text-sm text-blue-200">Popularité: 91%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Prêt à Révolutionner vos Parties d'Échecs ?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Rejoignez des milliers de joueurs qui créent et explorent des variantes d'échecs uniques 
            chaque jour. Votre prochaine partie pourrait redéfinir le jeu !
          </p>
          <button
            onClick={() => onNavigate('create')}
            className="px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl text-lg flex items-center space-x-2 mx-auto"
          >
            <Wand2 className="w-6 h-6" />
            <span>Commencer Maintenant</span>
          </button>
        </div>
      </div>
    </div>
  );
}