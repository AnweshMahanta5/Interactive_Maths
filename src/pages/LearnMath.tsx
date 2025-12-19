import React, { useMemo, useState } from "react";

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
  a = Math.abs(a);
  b = Math.abs(b);
  if (!a && !b) return 1;
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}

function formatExponentValue(v: number): string {
  if (!Number.isFinite(v)) return "Too large";
  const abs = Math.abs(v);
  if (abs === 0) return "0";
  if (abs >= 0.0001 && abs <= 1_000_000) {
    return v.toFixed(4);
  }
  return v.toExponential(2);
}

const LearnMath: React.FC = () => {
  // Polygon Explorer
  const [sides, setSides] = useState<number>(5);

  const polygonAngleSum = (sides - 2) * 180;
  const polygonInteriorAngle = polygonAngleSum / sides;

  // Fraction Visualiser
  const [num, setNum] = useState<number>(1);
  const [den, setDen] = useState<number>(2);

  const fractionValue = den === 0 ? 0 : num / den;
  const clippedFraction = Math.max(0, Math.min(1, fractionValue));

  // Algebra Playground
  const [xVal, setXVal] = useState<number>(0);
  const yLinear = 2 * xVal + 3; // y = 2x + 3
  const yQuad = xVal * xVal; // y = x^2

  // Number Line Explorer
  const [intVal, setIntVal] = useState<number>(0);
  const opposite = -intVal;
  const absolute = Math.abs(intVal);
  const numberLineMin = -10;
  const numberLineMax = 10;
  const numberLinePercent =
    ((intVal - numberLineMin) / (numberLineMax - numberLineMin)) * 100;

  // Ratio Mixer
  const [redCount, setRedCount] = useState<number>(3);
  const [blueCount, setBlueCount] = useState<number>(2);
  const totalTiles = redCount + blueCount;
  const ratioGcd = gcd(redCount, blueCount);
  const simpleRed = ratioGcd ? redCount / ratioGcd : 0;
  const simpleBlue = ratioGcd ? blueCount / ratioGcd : 0;
  const redFraction = totalTiles === 0 ? 0 : redCount / totalTiles;

  // Probability Lab
  const [diceCount, setDiceCount] = useState<1 | 2>(1);
  const [targetSum, setTargetSum] = useState<number>(1);

  const { sampleSpace, favourable, probability } = useMemo(() => {
    if (diceCount === 1) {
      const total = 6;
      const fav = targetSum >= 1 && targetSum <= 6 ? 1 : 0;
      return {
        sampleSpace: total,
        favourable: fav,
        probability: fav / total,
      };
    } else {
      const total = 36;
      let fav = 0;
      for (let i = 1; i <= 6; i++) {
        const j = targetSum - i;
        if (j >= 1 && j <= 6) fav++;
      }
      return {
        sampleSpace: total,
        favourable: fav,
        probability: fav / total,
      };
    }
  }, [diceCount, targetSum]);

  // Exponent Explorer
  const [expBase, setExpBase] = useState<number>(2);
  const [expPower, setExpPower] = useState<number>(3);

  const exponentValue = useMemo(() => {
    try {
      return Math.pow(expBase, expPower);
    } catch {
      return NaN;
    }
  }, [expBase, expPower]);

  const multiplicationView =
    expPower > 0 && expPower <= 8
      ? Array(expPower)
          .fill(expBase)
          .join(" × ")
      : "";

  // Percent Discount Lab
  const [price, setPrice] = useState<number>(500);
  const [discount, setDiscount] = useState<number>(10);

  const discountAmount = (price * discount) / 100;
  const finalPrice = price - discountAmount;

  // Stats Snapshot
  const [statsShift, setStatsShift] = useState<number>(0);
  const baseData = [2, 5, 7, 9, 11];
  const shiftedData = baseData.map((v) => v + statsShift);
  const mean =
    shiftedData.reduce((sum, v) => sum + v, 0) / shiftedData.length || 0;
  const sorted = [...shiftedData].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)];
  const range =
    sorted.length > 0 ? sorted[sorted.length - 1] - sorted[0] : 0;

  // NEW: Area & Perimeter Lab (Rectangle)
  const [rectLength, setRectLength] = useState<number>(6);
  const [rectWidth, setRectWidth] = useState<number>(4);
  const rectArea = rectLength * rectWidth;
  const rectPerimeter = 2 * (rectLength + rectWidth);

  // NEW: Simple Interest Lab
  const [principal, setPrincipal] = useState<number>(1000);
  const [rate, setRate] = useState<number>(8);
  const [time, setTime] = useState<number>(2);
  const simpleInterest = (principal * rate * time) / 100;
  const totalAmount = principal + simpleInterest;

  // NEW: Distance – Speed – Time Lab
  const [speed, setSpeed] = useState<number>(40); // km/h
  const [timeHrs, setTimeHrs] = useState<number>(2);
  const distance = speed * timeHrs;

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <div className="max-w-6xl mx-auto px-4 pt-10">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
          Learn &amp; Play Lab
        </h1>
        <p className="text-slate-600 mb-8 max-w-3xl">
          Explore school-level maths concepts with interactive sliders and
          visualisations. Each card shows the{" "}
          <span className="font-semibold">formula</span> and how changing
          values affects the result.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* Polygon Explorer */}
          <section className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-slate-900">
              Polygon Explorer
            </h2>
            <p className="text-sm text-slate-600">
              Change the number of sides and see how the interior angle sum
              changes.
            </p>

            <label className="text-sm font-medium text-slate-800">
              Number of sides:{" "}
              <span className="font-semibold">{sides}</span>
            </label>
            <input
              type="range"
              min={3}
              max={12}
              value={sides}
              onChange={(e) => setSides(Number(e.target.value))}
              className="w-full"
            />

            <div className="text-sm text-slate-800 space-y-1">
              <p>
                Name:{" "}
                <span className="font-semibold">
                  {POLYGON_NAMES[sides] ?? `${sides}-gon`}
                </span>
              </p>
              <p>
                <span className="font-semibold">Formula:</span>{" "}
                Sum of interior angles S = (n − 2) × 180°
              </p>
              <p>
                S = 180° × (n − 2) = 180° × ({sides} − 2) ={" "}
                <span className="font-semibold">{polygonAngleSum}°</span>
              </p>
              <p>
                Each interior angle (regular) = S / n ={" "}
                {polygonAngleSum}° / {sides} ≈{" "}
                <span className="font-semibold">
                  {polygonInteriorAngle.toFixed(1)}°
                </span>
              </p>
            </div>

            <p className="text-xs text-slate-500">
              Every time you add one side, the angle sum increases by 180°.
            </p>
          </section>

          {/* Fraction Visualiser */}
          <section className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-slate-900">
              Fraction Visualiser
            </h2>
            <p className="text-sm text-slate-600">
              Experiment with numerator and denominator. See fraction, decimal,
              and percentage, plus a bar model.
            </p>

            <div className="flex items-center gap-3 text-lg">
              <input
                type="number"
                className="w-20 border rounded-lg px-2 py-1 text-right"
                value={num}
                onChange={(e) => setNum(Number(e.target.value))}
              />
              <span className="font-semibold">/</span>
              <input
                type="number"
                className="w-20 border rounded-lg px-2 py-1 text-right"
                value={den}
                onChange={(e) => setDen(Number(e.target.value))}
              />
            </div>

            <div className="text-sm text-slate-800 space-y-1">
              <p>
                <span className="font-semibold">Formula:</span>{" "}
                Fraction value = numerator ÷ denominator = n / d
              </p>
              <p>
                n = {num}, d = {den || "?"} ⇒ value ≈{" "}
                <span className="font-semibold">
                  {den === 0 ? "undefined" : fractionValue.toFixed(3)}
                </span>
              </p>
              <p>
                Percentage = (n / d) × 100 ≈{" "}
                <span className="font-semibold">
                  {den === 0
                    ? "undefined"
                    : (fractionValue * 100).toFixed(1) + "%"}
                </span>
              </p>
            </div>

            <div className="h-3 w-full rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-indigo-500 transition-all"
                style={{ width: `${clippedFraction * 100}%` }}
              />
            </div>
            <p className="text-xs text-slate-500">
              The coloured part shows the fraction value clipped between 0 and
              1.
            </p>
          </section>

          {/* Algebra Playground */}
          <section className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-slate-900">
              Algebra Playground
            </h2>
            <p className="text-sm text-slate-600">
              Move the slider to change x and compare a linear expression and a
              quadratic expression.
            </p>

            <label className="text-sm font-medium text-slate-800">
              Value of x: <span className="font-semibold">{xVal}</span>
            </label>
            <input
              type="range"
              min={-10}
              max={10}
              value={xVal}
              onChange={(e) => setXVal(Number(e.target.value))}
              className="w-full"
            />

            <div className="text-sm text-slate-800 space-y-1">
              <p>
                <span className="font-semibold">Formulas:</span>
              </p>
              <p>Linear: y₁ = 2x + 3</p>
              <p>Quadratic: y₂ = x²</p>
              <p>
                For x = {xVal}: y₁ = 2·{xVal} + 3 ={" "}
                <span className="font-semibold">{yLinear}</span>
              </p>
              <p>
                y₂ = ({xVal})² ={" "}
                <span className="font-semibold">{yQuad}</span>
              </p>
            </div>

            <p className="text-xs text-slate-500">
              Linear functions change at a constant rate. Quadratics grow
              faster as |x| becomes large.
            </p>
          </section>

          {/* Number Line Explorer */}
          <section className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-slate-900">
              Number Line Explorer
            </h2>
            <p className="text-sm text-slate-600">
              Explore integers, their opposites, and absolute value on a
              horizontal number line.
            </p>

            <label className="text-sm font-medium text-slate-800">
              Integer value: <span className="font-semibold">{intVal}</span>
            </label>
            <input
              type="range"
              min={numberLineMin}
              max={numberLineMax}
              value={intVal}
              onChange={(e) => setIntVal(Number(e.target.value))}
              className="w-full"
            />

            <div className="mt-2">
              <div className="relative h-10 flex items-center">
                <div className="w-full h-px bg-slate-300" />
                <div
                  className="absolute top-0 h-10 border-l-2 border-indigo-500"
                  style={{ left: `${numberLinePercent}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>{numberLineMin}</span>
                <span>0</span>
                <span>{numberLineMax}</span>
              </div>
            </div>

            <div className="text-sm text-slate-800 space-y-1">
              <p>
                <span className="font-semibold">Formulas:</span>
              </p>
              <p>Opposite of x: −x</p>
              <p>Absolute value: |x|</p>
              <p>
                For x = {intVal}: opposite = −x ={" "}
                <span className="font-semibold">{opposite}</span>
              </p>
              <p>
                |x| ={" "}
                <span className="font-semibold">
                  {absolute}
                </span>
              </p>
            </div>
          </section>

          {/* Ratio Mixer */}
          <section className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-slate-900">
              Ratio Mixer
            </h2>
            <p className="text-sm text-slate-600">
              Mix red and blue tiles. See the raw ratio, simplified ratio, and
              fraction / percentage of red.
            </p>

            <label className="text-sm font-medium text-slate-800">
              Red tiles: <span className="font-semibold">{redCount}</span>
            </label>
            <input
              type="range"
              min={0}
              max={10}
              value={redCount}
              onChange={(e) => setRedCount(Number(e.target.value))}
              className="w-full"
            />

            <label className="text-sm font-medium text-slate-800">
              Blue tiles: <span className="font-semibold">{blueCount}</span>
            </label>
            <input
              type="range"
              min={0}
              max={10}
              value={blueCount}
              onChange={(e) => setBlueCount(Number(e.target.value))}
              className="w-full"
            />

            <div className="h-3 w-full rounded-full bg-slate-200 overflow-hidden flex">
              <div
                className="h-full bg-red-500 transition-all"
                style={{
                  width:
                    totalTiles === 0
                      ? "0%"
                      : `${(redCount / totalTiles) * 100}%`,
                }}
              />
              <div className="h-full bg-blue-500 flex-1" />
            </div>

            <div className="text-sm text-slate-800 space-y-1">
              <p>
                <span className="font-semibold">Formulas:</span>
              </p>
              <p>
                Raw ratio = red : blue = {redCount} : {blueCount}
              </p>
              <p>
                Simplified ratio = (red ÷ gcd) : (blue ÷ gcd) ={" "}
                <span className="font-semibold">
                  {simpleRed} : {simpleBlue}
                </span>
              </p>
              <p>
                Fraction of tiles that are red = red / (red + blue) ={" "}
                {redCount} / {totalTiles || 1} ≈{" "}
                <span className="font-semibold">
                  {(redFraction * 100).toFixed(1)}%
                </span>
              </p>
            </div>
          </section>

          {/* Probability Lab */}
          <section className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-slate-900">
              Probability Lab
            </h2>
            <p className="text-sm text-slate-600">
              Roll one or two fair six-sided dice. Choose a target sum and see
              how likely it is.
            </p>

            <div className="flex items-center gap-3">
              <label className="text-sm font-medium text-slate-800">
                Number of dice:
              </label>
              <select
                className="border rounded-lg px-2 py-1 text-sm"
                value={diceCount}
                onChange={(e) =>
                  setDiceCount(e.target.value === "1" ? 1 : 2)
                }
              >
                <option value={1}>1 die</option>
                <option value={2}>2 dice</option>
              </select>
            </div>

            <label className="text-sm font-medium text-slate-800">
              Target sum: <span className="font-semibold">{targetSum}</span>
            </label>
            <input
              type="range"
              min={diceCount === 1 ? 1 : 2}
              max={diceCount === 1 ? 6 : 12}
              value={targetSum}
              onChange={(e) => setTargetSum(Number(e.target.value))}
              className="w-full"
            />

            <div className="text-sm text-slate-800 space-y-1">
              <p>
                <span className="font-semibold">Formula:</span> P(E) =
                favourable outcomes / total outcomes
              </p>
              <p>
                Total outcomes ={" "}
                <span className="font-semibold">
                  {sampleSpace}
                </span>
              </p>
              <p>
                Favourable outcomes (sum = {targetSum}) ={" "}
                <span className="font-semibold">
                  {favourable}
                </span>
              </p>
              <p>
                P(E) = {favourable} / {sampleSpace} ≈{" "}
                <span className="font-semibold">
                  {probability.toFixed(3)} ≈{" "}
                  {(probability * 100).toFixed(1)}%
                </span>
              </p>
            </div>

            <p className="text-xs text-slate-500">
              With 2 dice, middle sums like 6, 7, 8 have more combinations and
              are more likely than extreme sums.
            </p>
          </section>

          {/* Exponent Explorer */}
          <section className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-slate-900">
              Exponent Explorer
            </h2>
            <p className="text-sm text-slate-600">
              Change the base and exponent. See powers grow and view repeated
              multiplication.
            </p>

            <label className="text-sm font-medium text-slate-800">
              Base (b): <span className="font-semibold">{expBase}</span>
            </label>
            <input
              type="range"
              min={-5}
              max={10}
              value={expBase}
              onChange={(e) => setExpBase(Number(e.target.value))}
              className="w-full"
            />

            <label className="text-sm font-medium text-slate-800">
              Exponent (n):{" "}
              <span className="font-semibold">{expPower}</span>
            </label>
            <input
              type="range"
              min={-5}
              max={8}
              value={expPower}
              onChange={(e) => setExpPower(Number(e.target.value))}
              className="w-full"
            />

            <div className="text-sm text-slate-800 space-y-1">
              <p>
                <span className="font-semibold">Formula:</span> bⁿ = b × b × …
                (n times)
              </p>
              <p>
                {expBase}
                <sup>{expPower}</sup> ≈{" "}
                <span className="font-semibold">
                  {formatExponentValue(exponentValue)}
                </span>
              </p>
              {multiplicationView && expPower > 0 && (
                <p className="text-xs text-slate-600 break-words">
                  Repeated multiplication: {multiplicationView}
                </p>
              )}
            </div>
          </section>

          {/* Percent Discount Lab */}
          <section className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-slate-900">
              Percent Discount Lab
            </h2>
            <p className="text-sm text-slate-600">
              Model sale prices with percentage discounts.
            </p>

            <label className="text-sm font-medium text-slate-800">
              Original price (₹):{" "}
              <span className="font-semibold">{price}</span>
            </label>
            <input
              type="range"
              min={100}
              max={5000}
              step={50}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full"
            />

            <label className="text-sm font-medium text-slate-800">
              Discount (%):{" "}
              <span className="font-semibold">{discount}</span>
            </label>
            <input
              type="range"
              min={0}
              max={80}
              value={discount}
              onChange={(e) => setDiscount(Number(e.target.value))}
              className="w-full"
            />

            <div className="text-sm text-slate-800 space-y-1">
              <p>
                <span className="font-semibold">Formulas:</span>
              </p>
              <p>Discount amount = (discount% ÷ 100) × price</p>
              <p>Final price = price − discount amount</p>
              <p>
                Discount amount = ({discount} ÷ 100) × {price} ={" "}
                <span className="font-semibold">
                  ₹{discountAmount.toFixed(2)}
                </span>
              </p>
              <p>
                Final price = {price} − {discountAmount.toFixed(2)} ={" "}
                <span className="font-semibold">
                  ₹{finalPrice.toFixed(2)}
                </span>
              </p>
            </div>
          </section>

          {/* Stats Snapshot */}
          <section className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-slate-900">
              Stats Snapshot
            </h2>
            <p className="text-sm text-slate-600">
              Start with a small data set and shift all values up or down. See
              how mean, median, and range behave.
            </p>

            <label className="text-sm font-medium text-slate-800">
              Add this number to every data value:{" "}
              <span className="font-semibold">{statsShift}</span>
            </label>
            <input
              type="range"
              min={-10}
              max={10}
              value={statsShift}
              onChange={(e) => setStatsShift(Number(e.target.value))}
              className="w-full"
            />

            <div className="text-sm text-slate-800 space-y-1">
              <p>
                Base data: [{baseData.join(", ")}]
              </p>
              <p>
                New data:{" "}
                <span className="font-semibold">
                  [{shiftedData.join(", ")}]
                </span>
              </p>
              <p>
                <span className="font-semibold">Formulas:</span>
              </p>
              <p>
                Mean = (sum of values) ÷ (number of values)
              </p>
              <p>Median = middle value when data is ordered</p>
              <p>Range = max − min</p>
              <p>
                Mean ≈{" "}
                <span className="font-semibold">
                  {mean.toFixed(2)}
                </span>
                , Median ={" "}
                <span className="font-semibold">
                  {median}
                </span>
                , Range ={" "}
                <span className="font-semibold">
                  {range}
                </span>
              </p>
            </div>
          </section>

          {/* NEW: Area & Perimeter Lab */}
          <section className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-slate-900">
              Area &amp; Perimeter Lab
            </h2>
            <p className="text-sm text-slate-600">
              Explore how the area and perimeter of a rectangle change with
              length and width.
            </p>

            <label className="text-sm font-medium text-slate-800">
              Length (l):{" "}
              <span className="font-semibold">{rectLength} units</span>
            </label>
            <input
              type="range"
              min={1}
              max={20}
              value={rectLength}
              onChange={(e) => setRectLength(Number(e.target.value))}
              className="w-full"
            />

            <label className="text-sm font-medium text-slate-800">
              Width (w):{" "}
              <span className="font-semibold">{rectWidth} units</span>
            </label>
            <input
              type="range"
              min={1}
              max={20}
              value={rectWidth}
              onChange={(e) => setRectWidth(Number(e.target.value))}
              className="w-full"
            />

            <div className="text-sm text-slate-800 space-y-1">
              <p>
                <span className="font-semibold">Formulas:</span>
              </p>
              <p>Area A = l × w</p>
              <p>Perimeter P = 2(l + w)</p>
              <p>
                A = {rectLength} × {rectWidth} ={" "}
                <span className="font-semibold">
                  {rectArea} square units
                </span>
              </p>
              <p>
                P = 2({rectLength} + {rectWidth}) ={" "}
                <span className="font-semibold">
                  {rectPerimeter} units
                </span>
              </p>
            </div>
          </section>

          {/* NEW: Simple Interest Lab */}
          <section className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-slate-900">
              Simple Interest Lab
            </h2>
            <p className="text-sm text-slate-600">
              See how interest grows with principal, rate, and time using the
              simple interest formula.
            </p>

            <label className="text-sm font-medium text-slate-800">
              Principal (P, ₹):{" "}
              <span className="font-semibold">{principal}</span>
            </label>
            <input
              type="range"
              min={500}
              max={10000}
              step={500}
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full"
            />

            <label className="text-sm font-medium text-slate-800">
              Rate (R, % per year):{" "}
              <span className="font-semibold">{rate}</span>
            </label>
            <input
              type="range"
              min={1}
              max={20}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full"
            />

            <label className="text-sm font-medium text-slate-800">
              Time (T, years):{" "}
              <span className="font-semibold">{time}</span>
            </label>
            <input
              type="range"
              min={1}
              max={10}
              value={time}
              onChange={(e) => setTime(Number(e.target.value))}
              className="w-full"
            />

            <div className="text-sm text-slate-800 space-y-1">
              <p>
                <span className="font-semibold">Formulas:</span>
              </p>
              <p>Simple interest: SI = (P × R × T) / 100</p>
              <p>Total amount: A = P + SI</p>
              <p>
                SI = ({principal} × {rate} × {time}) / 100 ={" "}
                <span className="font-semibold">
                  ₹{simpleInterest.toFixed(2)}
                </span>
              </p>
              <p>
                A = {principal} + {simpleInterest.toFixed(2)} ={" "}
                <span className="font-semibold">
                  ₹{totalAmount.toFixed(2)}
                </span>
              </p>
            </div>
          </section>

          {/* NEW: Distance – Speed – Time Lab */}
          <section className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-slate-900">
              Distance–Speed–Time Lab
            </h2>
            <p className="text-sm text-slate-600">
              Change speed and time for a journey and see the distance travelled
              using d = s × t.
            </p>

            <label className="text-sm font-medium text-slate-800">
              Speed (s, km/h):{" "}
              <span className="font-semibold">{speed}</span>
            </label>
            <input
              type="range"
              min={10}
              max={120}
              step={5}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-full"
            />

            <label className="text-sm font-medium text-slate-800">
              Time (t, hours):{" "}
              <span className="font-semibold">{timeHrs}</span>
            </label>
            <input
              type="range"
              min={0.5}
              max={10}
              step={0.5}
              value={timeHrs}
              onChange={(e) => setTimeHrs(Number(e.target.value))}
              className="w-full"
            />

            <div className="text-sm text-slate-800 space-y-1">
              <p>
                <span className="font-semibold">Formulas:</span>
              </p>
              <p>Distance: d = s × t</p>
              <p>Speed: s = d ÷ t</p>
              <p>Time: t = d ÷ s</p>
              <p>
                For s = {speed} km/h and t = {timeHrs} h, distance d ={" "}
                {speed} × {timeHrs} ={" "}
                <span className="font-semibold">
                  {distance.toFixed(1)} km
                </span>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default LearnMath;
