import { ChessVariant, GameSession } from '../types';

export class StorageService {
  private static instance: StorageService;
  private readonly VARIANTS_KEY = 'chess_variants';
  private readonly SESSIONS_KEY = 'chess_sessions';

  static getInstance(): StorageService {
    if (!StorageService.instance) {
      StorageService.instance = new StorageService();
    }
    return StorageService.instance;
  }

  saveVariant(variant: ChessVariant): void {
    const variants = this.getVariants();
    const existingIndex = variants.findIndex(v => v.id === variant.id);
    
    if (existingIndex >= 0) {
      variants[existingIndex] = variant;
    } else {
      variants.push(variant);
    }
    
    localStorage.setItem(this.VARIANTS_KEY, JSON.stringify(variants));
  }

  getVariants(): ChessVariant[] {
    const stored = localStorage.getItem(this.VARIANTS_KEY);
    if (!stored) return this.getDefaultVariants();
    
    try {
      return JSON.parse(stored).map((v: any) => ({
        ...v,
        createdAt: new Date(v.createdAt)
      }));
    } catch {
      return this.getDefaultVariants();
    }
  }

  private getDefaultVariants(): ChessVariant[] {
    return [
      {
        id: 'explosive-chess',
        name: 'Échecs Explosifs',
        description: 'Les pièces capturées explosent et affectent les cases adjacentes',
        prompt: 'quand une pièce est capturée elle explose et détruit les pièces adjacentes',
        rules: [
          {
            id: 'explosion-rule',
            type: 'special',
            name: 'Explosion à la capture',
            description: 'Explosion 3x3 lors des captures',
            code: 'onCapture.explosion = {range: 1, damage: "destroy"};'
          }
        ],
        tags: ['Combat', 'Explosif'],
        difficulty: 'Difficile',
        popularity: 85,
        createdAt: new Date('2024-01-15'),
        createdBy: 'IA Master'
      },
      {
        id: 'random-movement',
        name: 'Échecs du Hasard',
        description: 'Chaque mouvement est déterminé par un lancer de dés',
        prompt: 'les déplacements sont déterminés par des dés à 6 faces',
        rules: [
          {
            id: 'dice-rule',
            type: 'movement',
            name: 'Mouvement aux dés',
            description: 'Portée = résultat du dé',
            code: 'movement.steps = rollDice(6);'
          }
        ],
        tags: ['Hasard', 'Imprévisible'],
        difficulty: 'Moyen',
        popularity: 72,
        createdAt: new Date('2024-01-12'),
        createdBy: 'Chaos Player'
      }
    ];
  }

  saveSession(session: GameSession): void {
    const sessions = this.getSessions();
    const existingIndex = sessions.findIndex(s => s.id === session.id);
    
    if (existingIndex >= 0) {
      sessions[existingIndex] = session;
    } else {
      sessions.push(session);
    }
    
    localStorage.setItem(this.SESSIONS_KEY, JSON.stringify(sessions));
  }

  getSessions(): GameSession[] {
    const stored = localStorage.getItem(this.SESSIONS_KEY);
    if (!stored) return [];
    
    try {
      return JSON.parse(stored).map((s: any) => ({
        ...s,
        createdAt: new Date(s.createdAt)
      }));
    } catch {
      return [];
    }
  }

  deleteVariant(id: string): void {
    const variants = this.getVariants().filter(v => v.id !== id);
    localStorage.setItem(this.VARIANTS_KEY, JSON.stringify(variants));
  }
}