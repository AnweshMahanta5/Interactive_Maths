import { useMemo, useState } from "react";

const POLYGON_NAMES: Record<number, string> = {
  3: "Triangle",
  4: "Quadrilateral",
  5: "Pentagon",
  6: "Hexagon",
  7: "Heptagon",
  8: "Octagon",
  9: "Nonagon",
  10: "Decagon",
  11: "Hendecagon",
  12: "Dodecagon",
};

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}
// Format exponent results nicely (prevents tiny numbers from showing as 0)
function formatExponentValue(v: number) {
  if (v === 0) return "0";

  const abs = Math.abs(v);

  // Normal range: show 4 decimals
  if (abs >= 0.0001 && abs < 1_000_000) {
    return v.toFixed(4);
  }

  // Very small or very large numbers → scientific notation
  return v.toExponential(2);
}

export default function LearnPlay() {
  // polygon explorer
  const [sides, setSides] = useState(5);

  // fraction visualiser
  const [num, setNum] = useState(1);
  const [den, setDen] = useState(2);
  const fractionValue = den === 0 ? 0 : num / den;
  const clippedFraction = Math.max(0, Math.min(1, fractionValue));

  // algebra playground
  const [xVal, setXVal] = useState(2);
  const yLinear = 2 * xVal + 3;
  const yQuad = xVal * xVal;

  // number line explorer
  const [intVal, setIntVal] = useState(0);

  // ratio mixer
  const [redCount, setRedCount] = useState(3);
  const [blueCount, setBlueCount] = useState(2);
  const totalTiles = redCount + blueCount;
  const ratioGcd = gcd(redCount, blueCount);
  const simpleRed = redCount / ratioGcd;
  const simpleBlue = blueCount / ratioGcd;
  const redFrac = totalTiles === 0 ? 0 : redCount / totalTiles;

  // probability lab
  const [diceCount, setDiceCount] = useState<1 | 2>(1);
  const [targetSum, setTargetSum] = useState(1);
  const probabilityInfo = useMemo(() => {
    const faces = 6;
    const sampleSpace = diceCount === 1 ? faces : faces * faces;
    let favourable = 0;

    if (diceCount === 1) {
      if (targetSum >= 1 && targetSum <= 6) favourable = 1;
    } else {
      for (let i = 1; i <= 6; i++) {
        const j = targetSum - i;
        if (j >= 1 && j <= 6) favourable++;
      }
    }

    const prob = sampleSpace === 0 ? 0 : favourable / sampleSpace;
    return { sampleSpace, favourable, prob };
  }, [diceCount, targetSum]);

  // exponent explorer
  const [expBase, setExpBase] = useState(2);
  const [expPower, setExpPower] = useState(3);
  const exponentValue = useMemo(
    () => Math.pow(expBase, expPower),
    [expBase, expPower]
  );

  let exponentExplanation = "";
  if (expPower === 0) {
    exponentExplanation = "Any non-zero number to the power 0 is 1.";
  } else if (expPower > 0) {
    const terms = Array.from({ length: expPower }, () => expBase);
    exponentExplanation = `${expBase}^${expPower} = ${terms.join(" × ")}`;
  } else {
    const abs = Math.abs(expPower);
    exponentExplanation = `${expBase}^${expPower} = 1 / (${expBase}^${abs})`;
  }

  // percent discount lab
  const [price, setPrice] = useState(500);
  const [discount, setDiscount] = useState(10);
  const discountAmount = (price * discount) / 100;
  const finalPrice = price - discountAmount;

  // stats snapshot
  const [statsShift, setStatsShift] = useState(0);
  const baseData = [2, 5, 7, 9, 11];
  const data = baseData.map((v) => v + statsShift);
  const mean =
    data.reduce((acc, v) => acc + v, 0) / (data.length || 1);
  const sorted = [...data].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)];
  const range = sorted[sorted.length - 1] - sorted[0];

  const round = (x: number) => Number(x.toFixed(2));

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Interactive Math Basics</h1>
        <p className="text-slate-700 text-sm">
          Use these mini labs to build intuition about polygons, fractions,
          integers, ratios, probability, powers, percentages, and simple
          algebra. Instead of memorising formulas, see how they behave when you
          change the inputs.
        </p>
      </header>

      {/* Row 1 */}
      <section className="grid lg:grid-cols-3 gap-6">
        {/* Polygon explorer */}
        <div className="bg-white rounded-2xl shadow p-4 space-y-3">
          <h2 className="font-semibold text-base">Polygon Explorer</h2>
          <p className="text-xs text-slate-600">
            Change the number of sides and see how the angle sum changes.
          </p>

          <div className="space-y-1 pt-1">
            <label className="block text-sm font-medium">
              Number of sides: {sides}
            </label>
            <input
              type="range"
              min={3}
              max={12}
              value={sides}
              onChange={(e) => setSides(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="text-sm space-y-1 pt-1">
            <p>
              Name:{" "}
              <span className="font-semibold">
                {POLYGON_NAMES[sides] ?? `${sides}-gon`}
              </span>
            </p>
            <p>
              Sum of interior angles = 180° × (n − 2) ={" "}
              <span className="font-semibold">
                {180 * (sides - 2)}°
              </span>
            </p>
            <p>
              Each interior angle (regular) ≈{" "}
              <span className="font-semibold">
                {((180 * (sides - 2)) / sides).toFixed(1)}°
              </span>
            </p>
          </div>

          <p className="text-xs text-slate-600 pt-1">
            Try moving from triangle (3 sides) to hexagon (6 sides). Notice how
            each new side adds another 180° to the total interior angle sum.
          </p>
        </div>

        {/* Fraction visualiser */}
        <div className="bg-white rounded-2xl shadow p-4 space-y-3">
          <h2 className="font-semibold text-base">Fraction Visualizer</h2>
          <p className="text-xs text-slate-600">
            Experiment with numerator and denominator. Watch how the value
            changes.
          </p>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="number"
              className="border rounded px-2 py-1 text-sm w-20"
              value={num}
              onChange={(e) => setNum(Number(e.target.value))}
            />
            <span className="text-lg font-semibold">/</span>
            <input
              type="number"
              className="border rounded px-2 py-1 text-sm w-20"
              value={den}
              onChange={(e) => setDen(Number(e.target.value) || 0)}
            />
          </div>

          <div className="text-sm space-y-1">
            {den === 0 ? (
              <p className="text-rose-600 font-semibold">
                Denominator cannot be 0 (division by zero is undefined).
              </p>
            ) : (
              <>
                <p>
                  Decimal ≈{" "}
                  <span className="font-semibold">
                    {fractionValue.toFixed(3)}
                  </span>
                </p>
                <p>
                  Percentage ≈{" "}
                  <span className="font-semibold">
                    {(fractionValue * 100).toFixed(1)}%
                  </span>
                </p>
              </>
            )}
          </div>

          <div className="space-y-1 pt-2">
            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full"
                style={{ width: `${clippedFraction * 100}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-600">
              The bar shows the fraction value clipped between 0 and 1.
            </p>
          </div>
        </div>

        {/* Algebra playground */}
        <div className="bg-white rounded-2xl shadow p-4 space-y-3">
          <h2 className="font-semibold text-base">Algebra Playground</h2>
          <p className="text-xs text-slate-600">
            Move the slider to change x. Track how different expressions react.
          </p>

          <div className="space-y-1 pt-1">
            <label className="block text-sm font-medium">
              Value of x: {xVal}
            </label>
            <input
              type="range"
              min={-10}
              max={10}
              value={xVal}
              onChange={(e) => setXVal(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="text-sm space-y-1 pt-1">
            <p>
              x = <span className="font-semibold">{xVal}</span>
            </p>
            <p>
              y = 2x + 3 ⇒ y ={" "}
              <span className="font-semibold">{yLinear}</span>
            </p>
            <p>
              y = x² ⇒ y ={" "}
              <span className="font-semibold">{yQuad}</span>
            </p>
          </div>

          <p className="text-xs text-slate-600 pt-1">
            Linear expressions change at a constant rate. Quadratics grow faster
            as x moves away from 0. Try x = 0, 1, 2, 3 and see how quickly x²
            overtakes 2x + 3.
          </p>
        </div>
      </section>

      {/* Row 2 */}
      <section className="grid lg:grid-cols-3 gap-6">
        {/* Number line explorer */}
        <div className="bg-white rounded-2xl shadow p-4 space-y-3">
          <h2 className="font-semibold text-base">Number Line Explorer</h2>
          <p className="text-xs text-slate-600">
            Explore integers, their opposites, and absolute value on a number
            line.
          </p>

          <div className="space-y-1 pt-1">
            <label className="block text-sm font-medium">
              Integer value: {intVal}
            </label>
            <input
              type="range"
              min={-10}
              max={10}
              value={intVal}
              onChange={(e) => setIntVal(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="mt-2 space-y-1">
            <div className="relative h-8">
              <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-slate-300" />
              {Array.from({ length: 21 }, (_, i) => i - 10).map((n) => {
                const left = ((n + 10) / 20) * 100;
                return (
                  <div
                    key={n}
                    className="absolute top-1/2 -translate-y-1/2 w-px h-3 bg-slate-400"
                    style={{ left: `${left}%` }}
                  />
                );
              })}
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-indigo-600"
                style={{ left: `${((intVal + 10) / 20) * 100}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-600 text-center">
              The dot shows the location of your integer between -10 and 10.
            </p>
          </div>

          <div className="text-sm space-y-1 pt-1">
            <p>
              x = <span className="font-semibold">{intVal}</span>
            </p>
            <p>
              Opposite number ={" "}
              <span className="font-semibold">{-intVal}</span>
            </p>
            <p>
              Absolute value |x| ={" "}
              <span className="font-semibold">
                {Math.abs(intVal)}
              </span>
            </p>
          </div>
        </div>

        {/* Ratio mixer */}
        <div className="bg-white rounded-2xl shadow p-4 space-y-3">
          <h2 className="font-semibold text-base">Ratio Mixer</h2>
          <p className="text-xs text-slate-600">
            Mix red and blue tiles. See the ratio, simplified form, and fraction
            of red tiles.
          </p>

          <div className="space-y-2 pt-1">
            <div className="space-y-1">
              <label className="block text-sm font-medium">
                Red tiles: {redCount}
              </label>
              <input
                type="range"
                min={0}
                max={10}
                value={redCount}
                onChange={(e) => setRedCount(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-sm font-medium">
                Blue tiles: {blueCount}
              </label>
              <input
                type="range"
                min={0}
                max={10}
                value={blueCount}
                onChange={(e) => setBlueCount(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          <div className="space-y-1 pt-1">
            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden flex">
              <div
                className="h-full bg-red-500"
                style={{
                  width:
                    totalTiles === 0
                      ? "0%"
                      : `${(redCount / totalTiles) * 100}%`,
                }}
              />
              <div
                className="h-full bg-sky-500"
                style={{
                  width:
                    totalTiles === 0
                      ? "0%"
                      : `${(blueCount / totalTiles) * 100}%`,
                }}
              />
            </div>
            <p className="text-[11px] text-slate-600">
              The bar shows red vs blue as a single strip.
            </p>
          </div>

          <div className="text-sm space-y-1">
            <p>
              Raw ratio Red : Blue ={" "}
              <span className="font-semibold">
                {redCount} : {blueCount}
              </span>
            </p>
            <p>
              Simplified ratio ={" "}
              <span className="font-semibold">
                {simpleRed} : {simpleBlue}
              </span>
            </p>
            <p>
              Fraction of tiles that are red ={" "}
              <span className="font-semibold">
                {totalTiles === 0
                  ? "0"
                  : `${redCount}/${totalTiles} ≈ ${(redFrac * 100).toFixed(
                      1
                    )}%`}
              </span>
            </p>
          </div>
        </div>

        {/* Probability lab */}
        <div className="bg-white rounded-2xl shadow p-4 space-y-3">
          <h2 className="font-semibold text-base">Probability Lab</h2>
          <p className="text-xs text-slate-600">
            Roll 1 or 2 fair six-sided dice. Choose a target total and see how
            likely it is.
          </p>

          <div className="space-y-2 pt-1">
            <div className="space-y-1">
              <label className="block text-sm font-medium">Number of dice</label>
              <select
                className="border rounded px-2 py-1 text-sm"
                value={diceCount}
                onChange={(e) =>
                  setDiceCount(Number(e.target.value) === 1 ? 1 : 2)
                }
              >
                <option value={1}>1 die</option>
                <option value={2}>2 dice</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium">
                Target sum: {targetSum}
              </label>
              <input
                type="range"
                min={diceCount === 1 ? 1 : 2}
                max={diceCount === 1 ? 6 : 12}
                value={targetSum}
                onChange={(e) => setTargetSum(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          <div className="text-sm space-y-1 pt-1">
            <p>
              Total possible outcomes ={" "}
              <span className="font-semibold">
                {probabilityInfo.sampleSpace}
              </span>
            </p>
            <p>
              Favourable outcomes (sum = {targetSum}) ={" "}
              <span className="font-semibold">
                {probabilityInfo.favourable}
              </span>
            </p>
            <p>
              Probability ≈{" "}
              <span className="font-semibold">
                {probabilityInfo.prob.toFixed(3)} ≈{" "}
                {(probabilityInfo.prob * 100).toFixed(1)}%
              </span>
            </p>
          </div>

          <p className="text-xs text-slate-600 pt-1">
            With 2 dice, the middle sums (like 6, 7, 8) are more likely because
            there are many pairs that make them. Extreme sums (2 or 12) are
            rare.
          </p>
        </div>
      </section>

      {/* Row 3 */}
      <section className="grid lg:grid-cols-3 gap-6">
        {/* Exponent explorer */}
        <div className="bg-white rounded-2xl shadow p-4 space-y-3">
          <h2 className="font-semibold text-base">Exponent Explorer</h2>
          <p className="text-xs text-slate-600">
            See how powers grow when you change the base and exponent.
          </p>

          <div className="space-y-2 pt-1">
            <div className="space-y-1">
              <label className="block text-sm font-medium">
                Base: {expBase}
              </label>
              <input
                type="range"
                min={1}
                max={9}
                value={expBase}
                onChange={(e) => setExpBase(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-sm font-medium">
                Exponent: {expPower}
              </label>
              <input
                type="range"
                min={-3}
                max={6}
                value={expPower}
                onChange={(e) => setExpPower(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          <div className="text-sm space-y-1 pt-1">
            <p>
              {expBase}
              <sup>{expPower}</sup> ≈{" "}
              <span className="font-semibold">
                {formatExponentValue(exponentValue)}
              </span>
            </p>
            <p className="text-xs text-slate-600">{exponentExplanation}</p>
          </div>
        </div>

        {/* Percent discount lab */}
        <div className="bg-white rounded-2xl shadow p-4 space-y-3">
          <h2 className="font-semibold text-base">Percent Discount Lab</h2>
          <p className="text-xs text-slate-600">
            Move the sliders to see how discounts affect the final price.
          </p>

          <div className="space-y-2 pt-1">
            <div className="space-y-1">
              <label className="block text-sm font-medium">
                Original price: ₹{price.toFixed(0)}
              </label>
              <input
                type="range"
                min={50}
                max={2000}
                step={10}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-sm font-medium">
                Discount: {discount}%
              </label>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          <div className="text-sm space-y-1 pt-1">
            <p>
              Amount off ={" "}
              <span className="font-semibold">
                ₹{discountAmount.toFixed(2)}
              </span>
            </p>
            <p>
              Final price ={" "}
              <span className="font-semibold">
                ₹{finalPrice.toFixed(2)}
              </span>
            </p>
          </div>

          <p className="text-xs text-slate-600 pt-1">
            Percent means &quot;per hundred&quot;. A 25% discount is the same as
            subtracting 25 out of every 100 rupees.
          </p>
        </div>

        {/* Stats snapshot */}
        <div className="bg-white rounded-2xl shadow p-4 space-y-3">
          <h2 className="font-semibold text-base">Stats Snapshot</h2>
          <p className="text-xs text-slate-600">
            Shift a small data set up and down and watch the mean, median, and
            range.
          </p>

          <div className="space-y-1 pt-1">
            <label className="block text-sm font-medium">
              Shift all data by: {statsShift}
            </label>
            <input
              type="range"
              min={-5}
              max={5}
              value={statsShift}
              onChange={(e) => setStatsShift(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="text-sm space-y-1 pt-1">
            <p>
              Data set ={" "}
              <span className="font-semibold">
                {data.join(", ")}
              </span>
            </p>
            <p>
              Mean (average) ≈{" "}
              <span className="font-semibold">
                {round(mean)}
              </span>
            </p>
            <p>
              Median (middle value) ={" "}
              <span className="font-semibold">
                {median}
              </span>
            </p>
            <p>
              Range (max − min) ={" "}
              <span className="font-semibold">
                {range}
              </span>
            </p>
          </div>

          <p className="text-xs text-slate-600 pt-1">
            Adding the same number to every data point shifts the mean and
            median, but the range stays the same. Try it!
          </p>
        </div>
      </section>
    </div>
  );
}
