
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">
      <section className="grid gap-8 md:grid-cols-2 items-center">
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold">
            Recreational Mathematical Modelling Lab
          </h1>
          <p className="text-slate-700">
            Explore patterns, shapes, and ideas in mathematics through
            interactive models. Play with sequences, spin 3D-style figures,
            and build intuition for polygons, fractions, algebra and more.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/sequences"
              className="px-4 py-2 rounded-full bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700"
            >
              Start with Sequences
            </Link>
            <Link
              to="/3d"
              className="px-4 py-2 rounded-full border border-slate-300 text-sm font-semibold hover:bg-slate-100"
            >
              Explore 3D Figures
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl bg-white shadow p-4">
            <h2 className="font-semibold mb-1">Sequences Lab</h2>
            <p className="text-slate-600">
              Generate Fibonacci, arithmetic, geometric and custom-like patterns.
            </p>
          </div>
          <div className="rounded-2xl bg-white shadow p-4">
            <h2 className="font-semibold mb-1">3D-style Playground</h2>
            <p className="text-slate-600">
              Rotate a cube using CSS 3D transforms and connect it to formulas.
            </p>
          </div>
          <div className="rounded-2xl bg-white shadow p-4">
            <h2 className="font-semibold mb-1">Polygons &amp; Angles</h2>
            <p className="text-slate-600">
              Change the number of sides and see angle sums update in real time.
            </p>
          </div>
          <div className="rounded-2xl bg-white shadow p-4">
            <h2 className="font-semibold mb-1">Fractions &amp; Algebra</h2>
            <p className="text-slate-600">
              Turn fractions into decimals &amp; percents and experiment with
              simple algebraic functions.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
