import { useId, useState } from 'react';

const restMHz = 1420.4;
const matter = 0.315;
const lambda = 1 - matter;
const hubbleTimeGyr = 9.777922 / 0.674;
const frequency = (z: number) => restMHz / (1 + z);
const age = (z: number) => 2 * hubbleTimeGyr / (3 * Math.sqrt(lambda))
  * Math.asinh(Math.sqrt(lambda / matter) / (1 + z) ** 1.5);
const bands = [
  { name: 'SKA-Low', low: 50, high: 350 },
  { name: 'LOFAR HBA', low: 120, high: 240 },
];
const x = (mhz: number) => 16 + (mhz - 50) * 288 / 300;

export default function Redshift() {
  const [z, setZ] = useState(8);
  const id = useId();
  const mhz = frequency(z);
  return (
    <div className="instrument">
      <div className="instrument-header"><h2>Explore the 21 cm line</h2><span>ν₀ = 1420.4 MHz</span></div>
      <div className="readout">
        <div><small>Observing frequency</small><strong>{mhz.toFixed(1)} <span>MHz</span></strong></div>
        <div><small>Cosmic age</small><strong>{age(z).toFixed(2)} <span>Gyr</span></strong></div>
      </div>
      <svg viewBox="0 0 320 112" className="band-plot" role="img"
        aria-label={bands.map(({ name, low, high }) => `${name}, ${low} to ${high} MHz.`).join(' ')}>
        {[50, 100, 150, 200, 250, 300, 350].map(tick => (
          <g key={tick}>
            <line x1={x(tick)} x2={x(tick)} y1="12" y2="82" className="plot-grid" />
            <text x={x(tick)} y="100" textAnchor="middle">{tick}</text>
          </g>
        ))}
        <rect x={x(50)} width={x(350) - x(50)} y="19" height="22" rx="2" className="plot-band" />
        <rect x={x(120)} width={x(240) - x(120)} y="50" height="22" rx="2" className="plot-band hba" />
        <text x="27" y="34">SKA-Low</text>
        <text x={x(120) + 10} y="65">LOFAR HBA</text>
        <line x1={x(mhz)} x2={x(mhz)} y1="9" y2="82" className="plot-marker" />
        <circle cx={x(mhz)} cy="9" r="3" className="plot-dot" />
      </svg>
      <div className="slider-label"><label htmlFor={id}>Redshift</label><output htmlFor={id}>z = {z.toFixed(1)}</output></div>
      <input id={id} type="range" min="6" max="20" step="0.1" value={z}
        onChange={event => setZ(Number(event.currentTarget.value))} />
      <p className="era">{z <= 10 ? 'Epoch of Reionization' : 'Cosmic Dawn'} <span>· illustrative boundary at z = 10</span></p>
      <details className="model"><summary>Model and band references</summary>
        <p>νₒᵦₛ = ν₀ / (1 + z). Age uses flat matter + Λ expansion, neglecting radiation, with H₀ = 67.4 km/s/Mpc and Ωₘ = 0.315. The era boundary is a teaching convention.</p>
        <p><a href="https://arxiv.org/abs/1807.06209">Planck cosmology</a> · <a href="https://www.skao.int/en/explore/telescopes/ska-low">SKA-Low</a> · <a href="https://science.astron.nl/telescopes/lofar/lofar-system-overview/technical-specification/antennas/">LOFAR antenna specifications</a></p>
      </details>
    </div>
  );
}
