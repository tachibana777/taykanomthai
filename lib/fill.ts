/** "Fill it for me": keeps what is there and fills every empty space with the kinds the box has least of. */
export function fillBox(spaces: (string | null)[], choices: string[]): string[] {
  const used = new Map(choices.map((id) => [id, spaces.filter((piece) => piece === id).length]));
  return spaces.map((piece) => {
    if (piece) return piece;
    const next = choices.reduce((best, id) => (used.get(id)! < used.get(best)! ? id : best));
    used.set(next, used.get(next)! + 1);
    return next;
  });
}
