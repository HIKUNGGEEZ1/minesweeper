import { Cell } from '../types';

export function revealEmptyCells(board: Cell[][], startRow: number, startCol: number, rows: number, cols: number): Cell[][] {
  const newBoard = board.map(row => row.map(cell => ({ ...cell })));
  const queue: [number, number][] = [[startRow, startCol]];
  
  newBoard[startRow][startCol].isRevealed = true;

  while (queue.length > 0) {
    const [r, c] = queue.shift()!;
    
    // ถ้าช่องนั้นๆ ไม่มีระเบิดรอบๆ (neighborCount = 0) ให้ทำการเปิดช่องรอบๆ
    if (newBoard[r][c].neighborCount === 0) {
      for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
          if (i === 0 && j === 0) continue;
          const nr = r + i;
          const nc = c + j;
          
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
            const neighbor = newBoard[nr][nc];
            if (!neighbor.isRevealed && !neighbor.isFlagged && !neighbor.isMine) {
              neighbor.isRevealed = true;
              // ถ้าช่องที่เพิ่งเปิดเป็น 0 เหมือนกัน ให้เอาเข้าคิวไปเปิดรอบๆ ต่อ
              if (neighbor.neighborCount === 0) {
                queue.push([nr, nc]);
              }
            }
          }
        }
      }
    }
  }

  return newBoard;
}
