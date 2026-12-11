export type Challenge = {
  id: number
  word: string
  tip: string
}

export const WORDS: Challenge[] = [
  { id: 1, word: "CSS", tip: "Linguagme de estilos" },
  { id: 2, word: "REACT", tip: "Biblioteca para criar interfaces web" },
  { id: 3, word: "HTML", tip: "Linguagem de marcação" },
  {
    id: 4,
    word: "Javascript",
    tip: "Uma das linguagem de programação mais usada nop mundo",
  },
  { id: 5, word: "Typescript", tip: "Para adicionar tipagem no javascript" },
]
