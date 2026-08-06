export function difficultyClass(difficulty: string) {
  return difficulty === "Beginner"
    ? "bg-emerald-50 text-emerald-700"
    : difficulty === "Advanced"
      ? "bg-violet-50 text-violet-700"
      : "bg-amber-50 text-amber-700";
}
