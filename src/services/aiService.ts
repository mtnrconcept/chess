import { ChessVariant, GameRule } from '../types';

export class AIService {
  private static instance: AIService;
  private readonly CHATBOT_URL = 'http://192.168.0.18:1234';

  static getInstance(): AIService {
    if (!AIService.instance) {
      AIService.instance = new AIService();
    }
    return AIService.instance;
  }

  async generateVariant(prompt: string, name: string): Promise<ChessVariant> {
    try {
      // Appel au chatbot local pour générer les règles
      const aiResponse = await this.callLocalChatbot(prompt);
      
      const rules = this.parseAIResponseToRules(aiResponse, prompt);
      const tags = this.generateTags(prompt, aiResponse);
      const difficulty = this.estimateDifficulty(rules);
      
      return {
        id: this.generateId(),
        name,
        description: this.generateDescription(prompt, aiResponse),
        prompt,
        rules,
        tags,
        difficulty,
        popularity: Math.floor(Math.random() * 40) + 60, // 60-100%
        createdAt: new Date(),
        createdBy: 'Joueur'
      };
    } catch (error) {
      console.error('Erreur lors de l\'appel au chatbot:', error);
      // Fallback vers la génération locale en cas d'erreur
      return this.generateVariantFallback(prompt, name);
    }
  }

  private async callLocalChatbot(prompt: string): Promise<string> {
    const systemPrompt = `Tu es un expert en création de variantes d'échecs révolutionnaires. 
    Ton rôle est d'analyser les demandes des joueurs et de créer des règles de jeu innovantes et équilibrées.
    
    Réponds UNIQUEMENT avec un JSON structuré contenant:
    - "rules": array d'objets avec {name, type, description, code, parameters}
    - "description": description engageante de la variante
    - "tags": array de tags pertinents
    - "complexity": niveau de complexité (1-5)
    
    Types de règles possibles:
    - "movement": modification des déplacements
    - "special": capacités spéciales
    - "win-condition": conditions de victoire
    - "piece-behavior": comportement des pièces
    - "board-effect": effets sur l'échiquier
    
    Exemple de code pour une règle:
    "piece.canShootMissile = true; piece.missileRange = 3; piece.missileEffect = 'destroy';"`;

    const userPrompt = `Crée une variante d'échecs basée sur cette idée: "${prompt}"
    
    Sois créatif et innovant tout en gardant les règles équilibrées et amusantes.
    Génère du code JavaScript fonctionnel pour chaque règle.`;

    const requestBody = {
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content: systemPrompt
        },
        {
          role: "user", 
          content: userPrompt
        }
      ],
      temperature: 0.8,
      max_tokens: 1500,
      stream: false
    };

    const response = await fetch(`${this.CHATBOT_URL}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || '';
  }

  private parseAIResponseToRules(aiResponse: string, originalPrompt: string): GameRule[] {
    try {
      // Nettoyer la réponse pour extraire le JSON
      let cleanResponse = aiResponse.trim();
      
      // Chercher le JSON dans la réponse
      const jsonMatch = cleanResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        cleanResponse = jsonMatch[0];
      }

      const parsedResponse = JSON.parse(cleanResponse);
      
      if (parsedResponse.rules && Array.isArray(parsedResponse.rules)) {
        return parsedResponse.rules.map(
          (
            rule: {
              type?: string;
              name?: string;
              description?: string;
              code?: string;
              parameters?: Record<string, unknown>;
            },
            index: number
          ) => ({
            id: `ai-rule-${index}`,
            type: rule.type || 'special',
            name: rule.name || `Règle ${index + 1}`,
            description: rule.description || 'Règle générée par IA',
            code: rule.code || `// Règle: ${rule.name}`,
            parameters: rule.parameters || {}
          })
        );
      }
    } catch (error) {
      console.error('Erreur lors du parsing de la réponse IA:', error);
    }

    // Fallback: génération basique basée sur le prompt
    return this.parsePromptToRules(originalPrompt);
  }

  private parsePromptToRules(prompt: string): GameRule[] {
    const rules: GameRule[] = [];
    const lowerPrompt = prompt.toLowerCase();

    // Détection avancée de règles basées sur des mots-clés
    if (lowerPrompt.includes('missile') || lowerPrompt.includes('tire') || lowerPrompt.includes('projectile')) {
      rules.push({
        id: 'missile-rule',
        type: 'special',
        name: 'Attaque à distance',
        description: 'Les pions peuvent tirer des missiles sur 2-3 cases',
        code: 'piece.canShootMissile = true; piece.missileRange = 3; piece.cooldown = 2;',
        parameters: { range: 3, cooldown: 2 }
      });
    }

    if (lowerPrompt.includes('dé') || lowerPrompt.includes('aléatoire') || lowerPrompt.includes('hasard')) {
      rules.push({
        id: 'dice-movement',
        type: 'movement',
        name: 'Déplacement aux dés',
        description: 'Les déplacements sont déterminés par un lancer de dé (1-6)',
        code: 'movement.diceRoll = true; movement.maxSteps = rollDice(6);',
        parameters: { diceType: 6, minRoll: 1 }
      });
    }

    if (lowerPrompt.includes('bombe') || lowerPrompt.includes('explose') || lowerPrompt.includes('explosion')) {
      rules.push({
        id: 'bomb-placement',
        type: 'special',
        name: 'Bombes posables',
        description: 'Placer des bombes qui explosent après 3 tours (rayon 2x2)',
        code: 'piece.canPlaceBomb = true; bomb.timer = 3; bomb.radius = 1;',
        parameters: { timer: 3, radius: 1 }
      });
    }

    if (lowerPrompt.includes('téléport') || lowerPrompt.includes('téléportation') || lowerPrompt.includes('portail')) {
      rules.push({
        id: 'teleportation',
        type: 'movement',
        name: 'Téléportation magique',
        description: 'Les pièces peuvent se téléporter une fois par partie',
        code: 'piece.teleportUses = 1; piece.canTeleport = true; piece.teleportRange = "unlimited";',
        parameters: { uses: 1, range: 'unlimited' }
      });
    }

    if (lowerPrompt.includes('fusion') || lowerPrompt.includes('combine') || lowerPrompt.includes('merge')) {
      rules.push({
        id: 'piece-fusion',
        type: 'piece-behavior',
        name: 'Fusion de pièces',
        description: 'Deux pièces adjacentes peuvent fusionner pour créer une super-pièce',
        code: 'piece.canFuse = true; fusedPiece.power = piece1.power + piece2.power;',
        parameters: { adjacentOnly: true, maxFusions: 2 }
      });
    }

    if (lowerPrompt.includes('bouclier') || lowerPrompt.includes('protection') || lowerPrompt.includes('défense')) {
      rules.push({
        id: 'shield-system',
        type: 'piece-behavior',
        name: 'Système de boucliers',
        description: 'Les pièces peuvent activer un bouclier pour bloquer une attaque',
        code: 'piece.hasShield = true; piece.shieldUses = 2; piece.shieldCooldown = 3;',
        parameters: { uses: 2, cooldown: 3 }
      });
    }

    if (lowerPrompt.includes('vitesse') || lowerPrompt.includes('rapide') || lowerPrompt.includes('speed')) {
      rules.push({
        id: 'speed-boost',
        type: 'movement',
        name: 'Boost de vitesse',
        description: 'Certaines pièces peuvent se déplacer deux fois par tour',
        code: 'piece.canDoubleMove = true; piece.speedBoostCooldown = 4;',
        parameters: { cooldown: 4, duration: 1 }
      });
    }

    if (lowerPrompt.includes('invisible') || lowerPrompt.includes('caché') || lowerPrompt.includes('stealth')) {
      rules.push({
        id: 'invisibility',
        type: 'piece-behavior',
        name: 'Invisibilité tactique',
        description: 'Les pièces peuvent devenir invisibles pendant 2 tours',
        code: 'piece.canTurnInvisible = true; piece.invisibilityDuration = 2;',
        parameters: { duration: 2, cooldown: 5 }
      });
    }

    // Règle par défaut si aucune règle spécifique détectée
    if (rules.length === 0) {
      rules.push({
        id: 'custom-rule',
        type: 'special',
        name: 'Règle personnalisée',
        description: `Règle innovante basée sur: "${prompt}"`,
        code: `// Règle générée par IA\n// Concept: ${prompt}\npiece.customBehavior = true;`,
        parameters: { concept: prompt }
      });
    }

    return rules;
  }

  private generateTags(prompt: string, aiResponse?: string): string[] {
    const tags: string[] = [];
    const lowerPrompt = prompt.toLowerCase();
    const lowerResponse = aiResponse?.toLowerCase() || '';
    const combinedText = `${lowerPrompt} ${lowerResponse}`;

    // Tags basés sur le type de gameplay
    if (combinedText.includes('missile') || combinedText.includes('tire') || combinedText.includes('combat')) tags.push('Combat');
    if (combinedText.includes('dé') || combinedText.includes('hasard') || combinedText.includes('aléatoire')) tags.push('Hasard');
    if (combinedText.includes('bombe') || combinedText.includes('explosion')) tags.push('Explosif');
    if (combinedText.includes('téléport') || combinedText.includes('magie')) tags.push('Magie');
    if (combinedText.includes('rapide') || combinedText.includes('speed') || combinedText.includes('vitesse')) tags.push('Vitesse');
    if (combinedText.includes('défense') || combinedText.includes('bouclier') || combinedText.includes('protection')) tags.push('Défense');
    if (combinedText.includes('fusion') || combinedText.includes('combine')) tags.push('Évolution');
    if (combinedText.includes('invisible') || combinedText.includes('stealth')) tags.push('Furtivité');
    if (combinedText.includes('stratégie') || combinedText.includes('tactique')) tags.push('Stratégique');
    if (combinedText.includes('chaos') || combinedText.includes('imprévisible')) tags.push('Chaotique');

    return tags.length > 0 ? tags : ['Personnalisé', 'Innovant'];
  }

  private generateDescription(prompt: string, aiResponse?: string): string {
    try {
      const parsedResponse = JSON.parse(aiResponse || '{}');
      if (parsedResponse.description) {
        return parsedResponse.description;
      }
    } catch {
      // Ignore parsing errors
    }

    return `Une variante d'échecs révolutionnaire générée par IA basée sur l'idée : "${prompt}". Cette version transforme le jeu classique avec des mécaniques innovantes qui redéfinissent la stratégie traditionnelle.`;
  }

  private estimateDifficulty(rules: GameRule[]): 'Facile' | 'Moyen' | 'Difficile' | 'Expert' {
    let complexityScore = 0;
    
    rules.forEach(rule => {
      switch (rule.type) {
        case 'movement':
          complexityScore += 1;
          break;
        case 'special':
          complexityScore += 2;
          break;
        case 'piece-behavior':
          complexityScore += 2;
          break;
        case 'board-effect':
          complexityScore += 3;
          break;
        case 'win-condition':
          complexityScore += 3;
          break;
        default:
          complexityScore += 1;
      }
      
      // Bonus de complexité pour certains paramètres
      if (rule.parameters) {
        complexityScore += Object.keys(rule.parameters).length * 0.5;
      }
    });

    if (complexityScore <= 2) return 'Facile';
    if (complexityScore <= 5) return 'Moyen';
    if (complexityScore <= 8) return 'Difficile';
    return 'Expert';
  }

  private async generateVariantFallback(prompt: string, name: string): Promise<ChessVariant> {
    // Fallback en cas d'erreur avec le chatbot
    const rules = this.parsePromptToRules(prompt);
    const tags = this.generateTags(prompt);
    const difficulty = this.estimateDifficulty(rules);
    
    return {
      id: this.generateId(),
      name,
      description: `Variante créée localement basée sur : "${prompt}". Génération de secours utilisée.`,
      prompt,
      rules,
      tags,
      difficulty,
      popularity: Math.floor(Math.random() * 30) + 50,
      createdAt: new Date(),
      createdBy: 'Joueur (Local)'
    };
  }

  private generateId(): string {
    return `variant_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Méthode pour tester la connexion au chatbot
  async testConnection(): Promise<boolean> {
    try {
      const response = await fetch(`${this.CHATBOT_URL}/v1/models`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      return response.ok;
    } catch (error) {
      console.error('Impossible de se connecter au chatbot:', error);
      return false;
    }
  }
}
