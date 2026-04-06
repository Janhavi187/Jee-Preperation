export interface Question {
  id: number;
  question: string;
  options: string[];
  answer: string;
}

export const questions: Question[] = [
  {
    id: 1,
    question:
      "A body of mass 2 kg is thrown vertically upward with an initial velocity of 20 m/s. What is the maximum height reached? (g = 10 m/s²)",
    options: ["10 m", "20 m", "30 m", "40 m"],
    answer: "20 m",
  },
  {
    id: 2,
    question:
      "The SI unit of electric current is:",
    options: ["Volt", "Ohm", "Ampere", "Watt"],
    answer: "Ampere",
  },
  {
    id: 3,
    question:
      "What is the pH of a 0.01 M HCl solution?",
    options: ["1", "2", "3", "4"],
    answer: "2",
  },
  {
    id: 4,
    question:
      "The hybridization of carbon in methane (CH₄) is:",
    options: ["sp", "sp²", "sp³", "sp³d"],
    answer: "sp³",
  },
  {
    id: 5,
    question:
      "If f(x) = x² + 3x + 2, then f'(1) equals:",
    options: ["3", "5", "7", "4"],
    answer: "5",
  },
  {
    id: 6,
    question:
      "The value of ∫₀¹ 2x dx is:",
    options: ["0", "1", "2", "½"],
    answer: "1",
  },
  {
    id: 7,
    question:
      "Which of the following is a noble gas?",
    options: ["Nitrogen", "Oxygen", "Argon", "Hydrogen"],
    answer: "Argon",
  },
  {
    id: 8,
    question:
      "A convex lens has a focal length of 20 cm. The power of the lens is:",
    options: ["2 D", "5 D", "10 D", "0.5 D"],
    answer: "5 D",
  },
  {
    id: 9,
    question:
      "The number of electrons in Fe²⁺ (atomic number of Fe = 26) is:",
    options: ["24", "26", "28", "22"],
    answer: "24",
  },
  {
    id: 10,
    question:
      "The determinant of a 2×2 matrix [[3, 2], [1, 4]] is:",
    options: ["10", "14", "8", "12"],
    answer: "10",
  },
];
