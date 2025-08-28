import React, { useState, useEffect } from 'react';
import { ArrowLeft, RotateCcw, Flag, Users, Zap, Info } from 'lucide-react';
import { ChessVariant, ChessBoard, ChessPiece, Move } from '../types';

interface ChessGameProps {
  variant: ChessVariant;
  onBack: () => void;
}

export function ChessGame({ variant, onBack }: ChessGameProps) {
  const [board, setBoard] = useState<ChessBoard>(() => initializeBoard());
  const [selectedSquare, setSelectedSquare] = useState<[number, number] | null>(null);
  const [currentPlayer, setCurrentPlayer] = useState<'white' | 'black'>('white');
  const [moves, setMoves] = useState<Move[]>([]);
  const [gameStatus, setGameStatus] = useState<'playing' | 'check' | 'checkmate' | 'draw'>('playing');

  function initializeBoard(): ChessBoard {
    const squares: (ChessPiece | null)[][] = Array(8).fill(null).map(() => Array(8).fill(null));
    
    // Placement des pièces blanches
    squares[0] = [
      { type: 'rook', color: 'white', position: [0, 0] },
      { type: 'knight', color: 'white', position: [0, 1] },
      { type: 'bishop', color: 'white', position: [0, 2] },
      { type: 'queen', color: 'white', position: [0, 3] },
      { type: 'king', color: 'white', position: [0, 4] },
      { type: 'bishop', color: 'white', position: [0, 5] },
      { type: 'knight', color: 'white', position: [0, 6] },
      { type: 'rook', color: 'white', position: [0, 7] }
    ];
    
    squares[1] = Array(8).fill(null).map((_, col) => ({
      type: 'pawn' as const,
      color: 'white' as const,
      position: [1, col] as [number, number]
    }));

    // Placement des pièces noires
    squares[7] = [
      { type: 'rook', color: 'black', position: [7, 0] },
      { type: 'knight', color: 'black', position: [7, 1] },
      { type: 'bishop', color: 'black', position: [7, 2] },
      { type: 'queen', color: 'black', position: [7, 3] },
      { type: 'king', color: 'black', position: [7, 4] },
      { type: 'bishop', color: 'black', position: [7, 5] },
      { type: 'knight', color: 'black', position: [7, 6] },
      { type: 'rook', color: 'black', position: [7, 7] }
    ];
    
    squares[6] = Array(8).fill(null).map((_, col) => ({
      type: 'pawn' as const,
      color: 'black' as const,
      position: [6, col] as [number, number]
    }));

    return {
      squares,
      specialEffects: []
    };
  }

  const getPieceSymbol = (piece: ChessPiece): string => {
    const symbols = {
      white: {
        king: '♔', queen: '♕', rook: '♖',
        bishop: '♗', knight: '♘', pawn: '♙'
      },
      black: {
        king: '♚', queen: '♛', rook: '♜',
        bishop: '♝', knight: '♞', pawn: '♟'
      }
    };
    return symbols[piece.color][piece.type];
  };

  const handleSquareClick = (row: number, col: number) => {
    const piece = board.squares[row][col];
    
    if (selectedSquare) {
      const [selectedRow, selectedCol] = selectedSquare;
      const selectedPiece = board.squares[selectedRow][selectedCol];
      
      if (selectedPiece && selectedPiece.color === currentPlayer) {
        // Tentative de déplacement
        if (row !== selectedRow || col !== selectedCol) {
          makeMove(selectedRow, selectedCol, row, col);
        }
      }
      setSelectedSquare(null);
    } else if (piece && piece.color === currentPlayer) {
      setSelectedSquare([row, col]);
    }
  };

  const makeMove = (fromRow: number, fromCol: number, toRow: number, toCol: number) => {
    const newBoard = { ...board };
    const piece = newBoard.squares[fromRow][fromCol];
    const capturedPiece = newBoard.squares[toRow][toCol];
    
    if (piece) {
      // Déplacement de base
      newBoard.squares[toRow][toCol] = { ...piece, position: [toRow, toCol] };
      newBoard.squares[fromRow][fromCol] = null;
      
      // Application des règles spéciales de la variante
      applyVariantRules(newBoard, piece, [fromRow, fromCol], [toRow, toCol], capturedPiece);
      
      const move: Move = {
        from: [fromRow, fromCol],
        to: [toRow, toCol],
        piece,
        captured: capturedPiece || undefined,
        timestamp: new Date()
      };
      
      setBoard(newBoard);
      setMoves([...moves, move]);
      setCurrentPlayer(currentPlayer === 'white' ? 'black' : 'white');
    }
  };

  const applyVariantRules = (
    board: ChessBoard,
    piece: ChessPiece,
    from: [number, number],
    to: [number, number],
    capturedPiece: ChessPiece | null
  ) => {
    variant.rules.forEach(rule => {
      switch (rule.id) {
        case 'explosion-rule':
          if (capturedPiece) {
            // Explosion 3x3 autour de la case de capture
            for (let dr = -1; dr <= 1; dr++) {
              for (let dc = -1; dc <= 1; dc++) {
                const explosionRow = to[0] + dr;
                const explosionCol = to[1] + dc;
                if (explosionRow >= 0 && explosionRow < 8 && explosionCol >= 0 && explosionCol < 8) {
                  if (board.squares[explosionRow][explosionCol]) {
                    board.specialEffects.push({
                      id: `explosion-${Date.now()}-${explosionRow}-${explosionCol}`,
                      type: 'explosion',
                      position: [explosionRow, explosionCol],
                      parameters: { duration: 1000 }
                    });
                    board.squares[explosionRow][explosionCol] = null;
                  }
                }
              }
            }
          }
          break;
        case 'missile-rule':
          if (piece.type === 'pawn') {
            board.specialEffects.push({
              id: `missile-${Date.now()}`,
              type: 'missile',
              position: to,
              parameters: { from, to }
            });
          }
          break;
        case 'bomb-placement':
          // Logique pour placement de bombes
          if (Math.random() < 0.3) { // 30% de chance de placer une bombe
            board.specialEffects.push({
              id: `bomb-${Date.now()}`,
              type: 'bomb',
              position: to,
              parameters: { timer: rule.parameters?.timer || 3, radius: rule.parameters?.radius || 1 }
            });
          }
          break;
        case 'teleportation':
          // Marquer la pièce comme ayant utilisé sa téléportation
          if (piece.specialProperties) {
            piece.specialProperties.teleportUsed = true;
          } else {
            piece.specialProperties = { teleportUsed: true };
          }
          board.specialEffects.push({
            id: `teleport-${Date.now()}`,
            type: 'teleport',
            position: to,
            parameters: { from, to }
          });
          break;
        case 'shield-system':
          // Activer le bouclier si la pièce est attaquée
          if (capturedPiece && piece.specialProperties?.shieldUses > 0) {
            board.specialEffects.push({
              id: `shield-${Date.now()}`,
              type: 'shield',
              position: to,
              parameters: { blocked: true }
            });
          }
          break;
      }
    });
  };

  const resetGame = () => {
    setBoard(initializeBoard());
    setSelectedSquare(null);
    setCurrentPlayer('white');
    setMoves([]);
    setGameStatus('playing');
  };

  const getSquareClass = (row: number, col: number) => {
    const isLight = (row + col) % 2 === 0;
    const isSelected = selectedSquare && selectedSquare[0] === row && selectedSquare[1] === col;
    const hasEffect = board.specialEffects.some(effect => 
      effect.position[0] === row && effect.position[1] === col
    );
    
    let classes = `w-16 h-16 flex items-center justify-center text-4xl cursor-pointer transition-all duration-200 border-2 ${
      isLight ? 'bg-amber-100' : 'bg-amber-800'
    }`;
    
    if (isSelected) {
      classes += ' border-blue-500 bg-blue-200';
    } else {
      classes += ' border-transparent hover:border-blue-300';
    }
    
    if (hasEffect) {
      classes += ' animate-pulse bg-red-400';
    }
    
    return classes;
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Retour au lobby</span>
        </button>
        
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">{variant.name}</h1>
          <p className="text-gray-600">Au tour des {currentPlayer === 'white' ? 'Blancs' : 'Noirs'}</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={resetGame}
            className="p-2 text-gray-600 hover:text-gray-800 transition-colors"
            title="Recommencer"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-600 hover:text-gray-800 transition-colors" title="Abandonner">
            <Flag className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 flex justify-center">
          <div className="bg-white rounded-2xl shadow-xl p-6 inline-block">
            <div className="grid grid-cols-8 gap-0 border-4 border-amber-900 rounded-lg overflow-hidden">
              {board.squares.map((row, rowIndex) =>
                row.map((piece, colIndex) => (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    className={getSquareClass(rowIndex, colIndex)}
                    onClick={() => handleSquareClick(rowIndex, colIndex)}
                  >
                    {piece && (
                      <span className="select-none">
                        {getPieceSymbol(piece)}
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-4">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center space-x-2">
              <Info className="w-5 h-5" />
              <span>Règles Spéciales</span>
            </h3>
            <div className="space-y-2">
              {variant.rules.map((rule) => (
                <div key={rule.id} className="p-3 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-sm text-gray-900">{rule.name}</h4>
                  <p className="text-xs text-gray-600 mt-1">{rule.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-4">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>Statut de partie</span>
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Coups joués:</span>
                <span className="font-medium">{moves.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Statut:</span>
                <span className="font-medium capitalize text-green-600">{gameStatus}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-4 max-h-96 overflow-y-auto">
            <h3 className="font-bold text-gray-900 mb-3">Historique</h3>
            <div className="space-y-1">
              {moves.slice(-10).map((move, index) => (
                <div key={index} className="text-sm text-gray-600 flex justify-between">
                  <span>{getPieceSymbol(move.piece)} {String.fromCharCode(97 + move.from[1])}{8 - move.from[0]}</span>
                  <span>→</span>
                  <span>{String.fromCharCode(97 + move.to[1])}{8 - move.to[0]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}