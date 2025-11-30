import { useMemo, useState } from "react";

type SequenceType =
  | "arithmetic"
  | "geometric"
  | "powers2"
  | "triangular"
  | "square"
  | "cubic"
  | "quartic"
  | "factorial"
  | "fibonacci"
  | "lucas"
  | "pell"
  | "prime"
  | "pentagonal"
  | "hexagonal"
  | "catalan"
  | "harmonic";

type SequenceConfig = {
  id: SequenceType;
  label: string;
  description: string;
  formula: string;
};

const SEQUENCES: SequenceConfig[] = [
  {
    id: "arithmetic",
    label: "Arithmetic",
    description: "Each term increases by adding a constant difference d.",
    formula: "aₙ = a₁ + (n − 1)d",
  },
  {
    id: "geometric",
    label: "Geometric",
    description: "Each term is multiplied by a constant ratio r.",
    formula: "aₙ = a₁ · rⁿ⁻¹",
  },
  {
    id: "powers2",
    label: "Powers of 2",
    description: "Doubles every step: 2, 4, 8, 16, …",
    formula: "aₙ = 2ⁿ",
  },
  {
    id: "triangular",
    label: "Triangular numbers",
    description: "Number of dots forming an equilateral triangle.",
    formula: "Tₙ = n(n + 1) / 2",
  },
  {
    id: "square",
    label: "Square numbers",
    description: "Number of dots in an n × n square.",
    formula: "Sₙ = n²",
  },
  {
    id: "cubic",
    label: "Cubic numbers",
    description: "Number of unit cubes in an n × n × n cube.",
    formula: "Cₙ = n³",
  },
  {
    id: "quartic",
    label: "Quartic numbers",
    description: "Fourth powers; grow very quickly.",
    formula: "Qₙ = n⁴",
  },
  {
    id: "factorial",
    label: "Factorial",
    description: "Counts arrangements of n distinct objects.",
    formula: "aₙ = n! = 1 · 2 · 3 · … · n",
  },
  {
    id: "fibonacci",
    label: "Fibonacci",
    description: "Each term is the sum of the previous two terms.",
    formula: "a₁ = 0, a₂ = 1, aₙ = aₙ₋₁ + aₙ₋₂",
  },
  {
    id: "lucas",
    label: "Lucas numbers",
    description: "Similar to Fibonacci but starts from 2 and 1.",
    formula: "L₁ = 2, L₂ = 1, Lₙ = Lₙ₋₁ + Lₙ₋₂",
  },
  {
    id: "pell",
    label: "Pell numbers",
    description: "Defined by Pₙ = 2Pₙ₋₁ + Pₙ₋₂.",
    formula: "P₁ = 0, P₂ = 1, Pₙ = 2Pₙ₋₁ + Pₙ₋₂",
  },
  {
    id: "prime",
    label: "Prime numbers",
    description: "Positive integers divisible only by 1 and itself.",
    formula: "2, 3, 5, 7, 11, … (no closed form)",
  },
  {
    id: "pentagonal",
    label: "Pentagonal numbers",
    description: "Dots arranged in growing pentagons.",
    formula: "Pₙ = n(3n − 1) / 2",
  },
  {
    id: "hexagonal",
    label: "Hexagonal numbers",
    description: "Dots arranged in growing hexagons.",
    formula: "Hₙ = n(2n − 1)",
  },
  {
    id: "catalan",
    label: "Catalan numbers",
    description: "Counts trees, paths, bracketings and more.",
    formula: "C₀ = 1,  Cₙ₊₁ = 2(2n + 1)/(n + 2) · Cₙ",
  },
  {
    id: "harmonic",
    label: "Harmonic numbers",
    description: "Partial sums of the harmonic series.",
    formula: "Hₙ = 1 + 1/2 + 1/3 + … + 1/n",
  },
];

// --- generation functions ---
function generateFibonacci(n: number) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  const seq = [0, 1];
  for (let i = 2; i < n; i++) seq.push(seq[i - 1] + seq[i - 2]);
  return seq;
}
function generateLucas(n: number) {
  if (n <= 0) return [];
  if (n === 1) return [2];
  const seq = [2, 1];
  for (let i = 2; i < n; i++) seq.push(seq[i - 1] + seq[i - 2]);
  return seq;
}
function generatePell(n: number) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];
  const seq = [0, 1];
  for (let i = 2; i < n; i++) seq.push(2 * seq[i - 1] + seq[i - 2]);
  return seq;
}

function generateArithmetic(n: number, a1: number, d: number) {
  return Array.from({ length: n }, (_, i) => a1 + i * d);
}
function generateGeometric(n: number, a1: number, r: number) {
  return Array.from({ length: n }, (_, i) => a1 * Math.pow(r, i));
}
function generateTriangular(n: number) {
  return Array.from({ length: n }, (_, k) => (k + 1) * (k + 2) / 2);
}
function generateSquare(n: number) {
  return Array.from({ length: n }, (_, k) => (k + 1) ** 2);
}
function generateCubic(n: number) {
  return Array.from({ length: n }, (_, k) => (k + 1) ** 3);
}
function generateQuartic(n: number) {
  return Array.from({ length: n }, (_, k) => (k + 1) ** 4);
}
function generatePentagonal(n: number) {
  return Array.from({ length: n }, (_, k) => ((k + 1) * (3 * (k + 1) - 1)) / 2);
}
function generateHexagonal(n: number) {
  return Array.from({ length: n }, (_, k) => (k + 1) * (2 * (k + 1) - 1));
}
function generateFactorial(n: number) {
  const seq = [];
  let f = 1;
  for (let i = 1; i <= n; i++) {
    f *= i;
    seq.push(f);
  }
  return seq;
}
function generatePowersOfTwo(n: number) {
  return Array.from({ length: n }, (_, k) => 2 ** (k + 1));
}
function isPrime(x: number) {
  if (x < 2) return false;
  if (x === 2) return true;
  if (x % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(x); i += 2)
    if (x % i === 0) return false;
  return true;
}
function generatePrimes(n: number) {
  const seq = [];
  let c = 2;
  while (seq.length < n) {
    if (isPrime(c)) seq.push(c);
    c++;
  }
  return seq;
}
function generateCatalan(n: number) {
  const seq = [];
  let C = 1;
  for (let k = 0; k < n; k++) {
    seq.push(C);
    C = (C * 2 * (2 * k + 1)) / (k + 2);
  }
  return seq;
}
function generateHarmonic(n: number) {
  const seq = [];
  let sum = 0;
  for (let k = 1; k <= n; k++) {
    sum += 1 / k;
    seq.push(sum);
  }
  return seq;
}

export default function Sequences() {
  const [type, setType] = useState<SequenceType>("arithmetic");
  const [terms, setTerms] = useState(10);

  const [a1, setA1] = useState(1);
  const [d, setD] = useState(2);
  const [r, setR] = useState(2);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [guess, setGuess] = useState("");
  const [guessResult, setGuessResult] = useState<null | "correct" | "wrong">(null);

  const seq = useMemo(() => {
    switch (type) {
      case "fibonacci":
        return generateFibonacci(terms);
      case "lucas":
        return generateLucas(terms);
      case "pell":
        return generatePell(terms);
      case "arithmetic":
        return generateArithmetic(terms, a1, d);
      case "geometric":
        return generateGeometric(terms, a1, r);
      case "triangular":
        return generateTriangular(terms);
      case "square":
        return generateSquare(terms);
      case "cubic":
        return generateCubic(terms);
      case "quartic":
        return generateQuartic(terms);
      case "pentagonal":
        return generatePentagonal(terms);
      case "hexagonal":
        return generateHexagonal(terms);
      case "factorial":
        return generateFactorial(terms);
      case "powers2":
        return generatePowersOfTwo(terms);
      case "prime":
        return generatePrimes(terms);
      case "catalan":
        return generateCatalan(terms);
      case "harmonic":
        return generateHarmonic(terms);
      default:
        return [];
    }
  }, [type, terms, a1, d, r]);

  const maxVal =
    seq.length && type !== "harmonic"
      ? Math.max(...seq.map((v) => Math.abs(v)))
      : seq.length
      ? Math.max(...seq.map((v) => v))
      : 1;

  const sum =
    type === "harmonic"
      ? seq[seq.length - 1] ?? 0
      : seq.reduce((acc, v) => acc + v, 0);

  const nextTerm = useMemo(() => {
    if (!seq.length) return null;
    const n = terms + 1;
    switch (type) {
      case "fibonacci":
        return generateFibonacci(n).at(-1);
      case "lucas":
        return generateLucas(n).at(-1);
      case "pell":
        return generatePell(n).at(-1);
      case "arithmetic":
        return generateArithmetic(n, a1, d).at(-1);
      case "geometric":
        return generateGeometric(n, a1, r).at(-1);
      case "triangular":
        return generateTriangular(n).at(-1);
      case "square":
        return generateSquare(n).at(-1);
      case "cubic":
        return generateCubic(n).at(-1);
      case "quartic":
        return generateQuartic(n).at(-1);
      case "pentagonal":
        return generatePentagonal(n).at(-1);
      case "hexagonal":
        return generateHexagonal(n).at(-1);
      case "factorial":
        return generateFactorial(n).at(-1);
      case "powers2":
        return generatePowersOfTwo(n).at(-1);
      case "prime":
        return generatePrimes(n).at(-1);
      case "catalan":
        return generateCatalan(n).at(-1);
      case "harmonic":
        return generateHarmonic(n).at(-1);
      default:
        return null;
    }
  }, [type, terms, a1, d, r]);

  const handleCheckGuess = () => {
    if (nextTerm == null) return;
    const numericGuess = Number(guess);
    if (!Number.isFinite(numericGuess)) return;
    if (type === "harmonic") {
      setGuessResult(Math.abs(numericGuess - nextTerm) < 1e-3 ? "correct" : "wrong");
    } else {
      setGuessResult(numericGuess === nextTerm ? "correct" : "wrong");
    }
  };

  const config = SEQUENCES.find((s) => s.id === type)!;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Sequences Lab</h1>
        <p className="text-slate-700 text-sm">
          Start with basic patterns like arithmetic and geometric progressions,
          then move on to polygonal, factorial and famous sequences like Fibonacci,
          primes, Catalan and harmonic numbers.
        </p>
      </header>

      <section className="grid md:grid-cols-3 gap-6 items-start">
        {/* LEFT PANEL */}
        <div className="bg-white rounded-2xl shadow p-4 space-y-4 md:col-span-1">
          <div className="space-y-2">
            <label className="block text-sm font-medium">Sequence type</label>
            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value as SequenceType);
                setSelectedIndex(null);
                setGuess("");
                setGuessResult(null);
              }}
              className="w-full border rounded px-2 py-1 text-sm"
            >
              {SEQUENCES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-slate-600">{config.description}</p>
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium">Number of terms</label>
            <input
              type="range"
              min={4}
              max={15}
              value={terms}
              onChange={(e) => {
                setTerms(Number(e.target.value));
                setSelectedIndex(null);
              }}
              className="w-full"
            />
            <div className="text-xs text-slate-600">n = {terms}</div>
          </div>

          {(type === "arithmetic" || type === "geometric") && (
            <div className="space-y-2 pt-2 border-t">
              {/* First term */}
              <div className="space-y-1">
                <label className="block text-sm font-medium">First term (a₁)</label>
                <input
                  type="number"
                  value={a1}
                  onChange={(e) => setA1(Number(e.target.value))}
                  className="w-full border rounded px-2 py-1 text-sm"
                />
              </div>

              {type === "arithmetic" && (
                <div className="space-y-1">
                  <label className="block text-sm font-medium">Common difference (d)</label>
                  <input
                    type="number"
                    value={d}
                    onChange={(e) => setD(Number(e.target.value))}
                    className="w-full border rounded px-2 py-1 text-sm"
                  />
                </div>
              )}

              {type === "geometric" && (
                <div className="space-y-1">
                  <label className="block text-sm font-medium">Common ratio (r)</label>
                  <input
                    type="number"
                    step={0.1}
                    value={r}
                    onChange={(e) => setR(Number(e.target.value))}
                    className="w-full border rounded px-2 py-1 text-sm"
                  />
                </div>
              )}
            </div>
          )}

          <div className="text-xs text-slate-600 border-t pt-3 space-y-1">
            <p className="font-semibold">Formula</p>
            <p>{config.formula}</p>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="space-y-4 md:col-span-2">
          {/* Sequence bars */}
          <div className="bg-white rounded-2xl shadow p-4">
            <h2 className="font-semibold mb-2 text-sm">Sequence terms (click a bar)</h2>
            <div className="flex overflow-x-auto gap-3 pb-2 pt-1">
              {seq.map((v, idx) => {
                const height = maxVal ? (Math.abs(v) / maxVal) * 130 + 12 : 10;
                const isSelected = selectedIndex === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedIndex(idx)}
                    className="flex flex-col items-center gap-1"
                  >
                    <div
                      className={
                        "w-8 rounded-t transition-all " +
                        (isSelected
                          ? "bg-indigo-600 shadow-lg shadow-indigo-300"
                          : "bg-indigo-400/80 hover:bg-indigo-500")
                      }
                      style={{ height }}
                    />
                    <span className="text-[10px] text-slate-600">n={idx + 1}</span>
                    <span className="text-[10px] text-slate-800">
                      {type === "harmonic" ? v.toFixed(3) : v}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lower panel */}
          <div className="grid md:grid-cols-2 gap-4 text-xs md:text-sm">
            {/* TERM DETAILS */}
            <div className="bg-white rounded-2xl shadow p-4 space-y-2">
              <h3 className="font-semibold text-sm">Selected term details</h3>

              {selectedIndex == null ? (
                <p className="text-slate-600">Click any bar above to inspect values here.</p>
              ) : (
                <>
                  <p>
                    Index n = <span className="font-semibold">{selectedIndex + 1}</span>
                  </p>
                  <p>
                    aₙ ={" "}
                    <span className="font-semibold">
                      {type === "harmonic"
                        ? seq[selectedIndex].toFixed(5)
                        : seq[selectedIndex]}
                    </span>
                  </p>

                  {selectedIndex > 0 && (
                    <p>
                      Difference aₙ − aₙ₋₁ ={" "}
                      <span className="font-semibold">
                        {type === "harmonic"
                          ? (seq[selectedIndex] - seq[selectedIndex - 1]).toFixed(5)
                          : seq[selectedIndex] - seq[selectedIndex - 1]}
                      </span>
                    </p>
                  )}

                  {selectedIndex > 0 &&
                    type !== "harmonic" &&
                    seq[selectedIndex - 1] !== 0 && (
                      <p>
                        Ratio aₙ / aₙ₋₁ ≈{" "}
                        <span className="font-semibold">
                          {(seq[selectedIndex] / seq[selectedIndex - 1]).toFixed(3)}
                        </span>
                      </p>
                    )}
                </>
              )}

              <p className="pt-2 border-t text-slate-600">
                {type === "harmonic" ? (
                  <>
                    Hₙ ≈{" "}
                    <span className="font-semibold">
                      {seq[seq.length - 1]?.toFixed(5)}
                    </span>
                  </>
                ) : (
                  <>
                    Sum of first {terms} terms:{" "}
                    <span className="font-semibold">{sum}</span>
                  </>
                )}
              </p>
            </div>

            {/* GUESS NEXT TERM */}
            <div className="bg-white rounded-2xl shadow p-4 space-y-2">
              <h3 className="font-semibold text-sm">Predict the next term</h3>
              <p className="text-slate-600">
                Look at the pattern and guess what the next term aₙ₊₁ will be.
              </p>

              <div className="flex items-center gap-2 mt-2">
                <input
                  type="number"
                  value={guess}
                  onChange={(e) => {
                    setGuess(e.target.value);
                    setGuessResult(null);
                  }}
                  className="border rounded px-2 py-1 text-sm w-28"
                  placeholder="Your guess"
                />

                <button
                  onClick={handleCheckGuess}
                  disabled={nextTerm == null}
                  className="px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700"
                >
                  Check
                </button>
              </div>

              {guessResult && nextTerm != null && (
                <p
                  className={
                    "mt-2 font-semibold " +
                    (guessResult === "correct" ? "text-emerald-600" : "text-rose-600")
                  }
                >
                  {guessResult === "correct"
                    ? "✅ Correct!"
                    : `❌ Not quite. The next term is ${
                        type === "harmonic" ? nextTerm.toFixed(5) : nextTerm
                      }.`}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
