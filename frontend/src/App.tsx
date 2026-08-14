// import { useEffect, useMemo, useRef, useState } from 'react'
// import {
//   Area,
//   ComposedChart,
//   Line,
//   ReferenceLine,
//   ResponsiveContainer,
//   Tooltip,
//   XAxis,
//   YAxis,
// } from 'recharts'

// /* ------------------------------------------------------------------ *
//  * Domain data — small tractable systems, per the PRD (H2, LiH, BeH2).
//  * Reference energies are STO-3G ground-state estimates in Hartree.
//  * ------------------------------------------------------------------ */

// type Candidate = {
//   id: string
//   name: string
//   formula: string
//   bond: string
//   electrons: number
//   orbitals: number
//   qubits: number
//   reference: number // classical reference ground-state energy (Ha)
//   supported: boolean
//   tag: string
//   geometry: { atom: string; x: number; y: number; z: number }[]
//   blurb: string
// }

// const CANDIDATES: Candidate[] = [
//   {
//     id: 'h2',
//     name: 'Dihydrogen',
//     formula: 'H₂',
//     bond: '0.735 Å',
//     electrons: 2,
//     orbitals: 2,
//     qubits: 4,
//     reference: -1.1373,
//     supported: true,
//     tag: 'Benchmark',
//     geometry: [
//       { atom: 'H', x: 0, y: 0, z: 0 },
//       { atom: 'H', x: 0, y: 0, z: 0.735 },
//     ],
//     blurb:
//       'The canonical two-electron benchmark. Small enough to reach chemical accuracy on a statevector simulator, making it the reference point for validating the VQE pipeline end to end.',
//   },
//   {
//     id: 'lih',
//     name: 'Lithium hydride',
//     formula: 'LiH',
//     bond: '1.595 Å',
//     electrons: 4,
//     orbitals: 6,
//     qubits: 6,
//     reference: -7.8823,
//     supported: true,
//     tag: 'Model electrode',
//     geometry: [
//       { atom: 'Li', x: 0, y: 0, z: 0 },
//       { atom: 'H', x: 0, y: 0, z: 1.595 },
//     ],
//     blurb:
//       'A frozen-core active-space model relevant to lithium chemistry. Demonstrates the mapping on a system with more orbitals while remaining tractable under simulation.',
//   },
//   {
//     id: 'beh2',
//     name: 'Beryllium hydride',
//     formula: 'BeH₂',
//     bond: '1.330 Å',
//     electrons: 6,
//     orbitals: 7,
//     qubits: 14,
//     reference: -15.5951,
//     supported: true,
//     tag: 'Stretch target',
//     geometry: [
//       { atom: 'H', x: 0, y: 0, z: -1.33 },
//       { atom: 'Be', x: 0, y: 0, z: 0 },
//       { atom: 'H', x: 0, y: 0, z: 1.33 },
//     ],
//     blurb:
//       'A linear triatomic that pushes qubit count upward. Included to show how resource requirements scale — and where honest limits of the demonstration begin.',
//   },
// ]

// const ANSATZE = ['UCCSD', 'Hardware-Efficient', 'TwoLocal'] as const
// const OPTIMIZERS = ['COBYLA', 'SPSA', 'L-BFGS-B', 'SLSQP'] as const
// const BACKENDS = ['Statevector Simulator', 'QASM Simulator (8192 shots)'] as const

// type Config = {
//   ansatz: (typeof ANSATZE)[number]
//   optimizer: (typeof OPTIMIZERS)[number]
//   iterations: number
//   backend: (typeof BACKENDS)[number]
//   noise: boolean
// }

// type IterPoint = { iter: number; energy: number; delta: number }

// type Result = {
//   candidateId: string
//   config: Config
//   finalEnergy: number
//   reference: number
//   converged: boolean
//   iterations: number
//   qubits: number
//   curve: IterPoint[]
// }

// type RunStatus = 'idle' | 'running' | 'converged' | 'limit' | 'failed'

// type Failure = {
//   code: string
//   title: string
//   stage: string
//   reason: string
//   iteration: number | null
//   action: string
// }

// /* Deterministic failure model — surfaces the PRD's error requirements
//  * (FR-033..036) instead of silently succeeding on every run. */
// function detectFailure(candidate: Candidate, config: Config): Failure | null {
//   if (candidate.qubits > 12 && config.backend.startsWith('QASM') && config.noise) {
//     return {
//       code: 'FR-035',
//       title: 'Quantum simulation failed',
//       stage: 'VQE optimization',
//       reason: `Shot-based expectation values for a ${candidate.qubits}-qubit circuit under the device noise model exceeded the sampling budget before the optimizer could descend.`,
//       iteration: Math.max(3, Math.round(config.iterations * 0.3)),
//       action: 'Switch to the statevector backend, disable noise, or reduce the active space.',
//     }
//   }
//   if (candidate.qubits > 12 && config.ansatz === 'UCCSD') {
//     return {
//       code: 'FR-034',
//       title: 'Chemistry processing failed',
//       stage: 'Ansatz preparation',
//       reason: `The UCCSD excitation set for ${candidate.formula} (${candidate.qubits} qubits) exceeds the resource ceiling for this demonstration backend.`,
//       iteration: null,
//       action: 'Choose the Hardware-Efficient or TwoLocal ansatz for larger systems.',
//     }
//   }
//   return null
// }

// const STAGES = [
//   { key: 'geometry', label: 'Molecular geometry', detail: 'Atomic coordinates' },
//   { key: 'integrals', label: 'Electronic structure', detail: 'Molecular integrals' },
//   { key: 'hamiltonian', label: 'Hamiltonian', detail: 'Second quantization' },
//   { key: 'fermionic', label: 'Fermionic operator', detail: 'Creation / annihilation' },
//   { key: 'jw', label: 'Jordan–Wigner', detail: 'Qubit mapping' },
//   { key: 'qubit', label: 'Qubit Hamiltonian', detail: 'Pauli string sum' },
//   { key: 'ansatz', label: 'Ansatz preparation', detail: 'Parameterized circuit' },
//   { key: 'vqe', label: 'VQE optimization', detail: 'Hybrid loop' },
// ]

// /* Deterministic pseudo-noise so a re-run of the same config looks reproducible. */
// function seeded(seed: number) {
//   let s = seed % 2147483647
//   if (s <= 0) s += 2147483646
//   return () => {
//     s = (s * 16807) % 2147483647
//     return (s - 1) / 2147483646
//   }
// }

// function buildCurve(candidate: Candidate, config: Config): { curve: IterPoint[]; converged: boolean } {
//   const rng = seeded(
//     candidate.id.length * 97 +
//       config.ansatz.length * 13 +
//       config.optimizer.length * 7 +
//       config.iterations +
//       (config.noise ? 31 : 0),
//   )
//   const target = candidate.reference
//   // Ansatz expressiveness → how close we can plausibly get to the reference.
//   const floorGap =
//     (config.ansatz === 'UCCSD' ? 0.0009 : config.ansatz === 'Hardware-Efficient' ? 0.004 : 0.011) *
//     (config.noise ? 3.2 : 1)
//   const rate = config.optimizer === 'L-BFGS-B' || config.optimizer === 'SLSQP' ? 0.28 : 0.16
//   const start = target + 0.55 + candidate.electrons * 0.03
//   const points: IterPoint[] = []
//   let prev = start
//   const iters = config.iterations
//   for (let i = 0; i <= iters; i++) {
//     const decay = Math.exp(-rate * i)
//     const jitter = (rng() - 0.5) * (config.noise ? 0.02 : 0.004) * (1 + decay * 4)
//     const energy = target + floorGap + (start - target - floorGap) * decay + jitter
//     const delta = i === 0 ? 0 : Math.abs(energy - prev)
//     points.push({ iter: i, energy: Number(energy.toFixed(5)), delta: Number(delta.toFixed(6)) })
//     prev = energy
//   }
//   // Converged if the tail deltas fall below the chemical-accuracy-ish threshold.
//   const tail = points.slice(-3)
//   const converged = tail.every((p) => p.delta < 0.0016) && !(config.noise && config.ansatz === 'TwoLocal')
//   return { curve: points, converged }
// }

// /* ------------------------------------------------------------------ *
//  * Small presentational primitives
//  * ------------------------------------------------------------------ */

// function Label({ children }: { children: React.ReactNode }) {
//   return (
//     <div className="tnum text-[10.5px] uppercase tracking-[0.22em] text-fog">{children}</div>
//   )
// }

// function Panel({
//   children,
//   className = '',
// }: {
//   children: React.ReactNode
//   className?: string
// }) {
//   return (
//     <div
//       className={`rounded-none border border-line bg-panel ${className}`}
//     >
//       {children}
//     </div>
//   )
// }

// function Stat({
//   label,
//   value,
//   unit,
//   accent,
// }: {
//   label: string
//   value: string
//   unit?: string
//   accent?: boolean
// }) {
//   return (
//     <div className="border border-line bg-panel-2 px-4 py-3.5">
//       <Label>{label}</Label>
//       <div className="mt-2 flex items-baseline gap-1.5">
//         <span
//           className={`tnum text-[22px] font-semibold leading-none ${
//             accent ? 'text-quantum' : 'text-chalk'
//           }`}
//         >
//           {value}
//         </span>
//         {unit ? <span className="tnum text-xs text-fog">{unit}</span> : null}
//       </div>
//     </div>
//   )
// }

// function StatusDot({ status }: { status: RunStatus }) {
//   const map: Record<RunStatus, string> = {
//     idle: 'bg-fog',
//     running: 'bg-quantum',
//     converged: 'bg-quantum',
//     limit: 'bg-amber',
//     failed: 'bg-rose',
//   }
//   return (
//     <span
//       className={`inline-block h-1.5 w-1.5 rounded-full ${map[status]} ${
//         status === 'running' ? 'animate-[pulse-node_1.1s_ease-in-out_infinite]' : ''
//       }`}
//     />
//   )
// }

// /* ------------------------------------------------------------------ *
//  * App
//  * ------------------------------------------------------------------ */

// const NAV = [
//   'Material selection',
//   'Simulation config',
//   'Execution',
//   'Quantum pipeline',
//   'Results',
//   'Comparison',
//   'Interpretation',
// ]

// export default function App() {
//   const [page, setPage] = useState(0)
//   const [selectedId, setSelectedId] = useState<string | null>('h2')
//   const [config, setConfig] = useState<Config>({
//     ansatz: 'UCCSD',
//     optimizer: 'L-BFGS-B',
//     iterations: 24,
//     backend: 'Statevector Simulator',
//     noise: false,
//   })
//   const [status, setStatus] = useState<RunStatus>('idle')
//   const [stageIndex, setStageIndex] = useState(-1)
//   const [liveCurve, setLiveCurve] = useState<IterPoint[]>([])
//   const [result, setResult] = useState<Result | null>(null)
//   const [failure, setFailure] = useState<Failure | null>(null)
//   const [comparison, setComparison] = useState<Result[]>([])
//   const timers = useRef<number[]>([])

//   const candidate = useMemo(
//     () => CANDIDATES.find((c) => c.id === selectedId) ?? null,
//     [selectedId],
//   )

//   useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])

//   function clearTimers() {
//     timers.current.forEach((t) => window.clearTimeout(t))
//     timers.current = []
//   }

//   function runSimulation() {
//     if (!candidate) return
//     clearTimers()
//     setStatus('running')
//     setResult(null)
//     setFailure(null)
//     setLiveCurve([])
//     setStageIndex(0)
//     setPage(2)

//     const { curve, converged } = buildCurve(candidate, config)
//     const fail = detectFailure(candidate, config)
//     const stageMs = 260

//     // If this configuration fails, march only up to the failing stage.
//     if (fail) {
//       const failStageIndex = STAGES.findIndex((s) => s.label === fail.stage)
//       for (let i = 0; i <= failStageIndex; i++) {
//         timers.current.push(window.setTimeout(() => setStageIndex(i), i * stageMs) as unknown as number)
//       }
//       timers.current.push(
//         window.setTimeout(() => {
//           setFailure(fail)
//           setStatus('failed')
//         }, (failStageIndex + 1) * stageMs) as unknown as number,
//       )
//       return
//     }

//     // March through the eight processing stages.
//     STAGES.forEach((_, i) => {
//       timers.current.push(
//         window.setTimeout(() => setStageIndex(i), i * stageMs) as unknown as number,
//       )
//     })
//     const vqeStart = STAGES.length * stageMs
//     // Then stream the VQE iterations onto the live convergence chart.
//     curve.forEach((pt, i) => {
//       timers.current.push(
//         window.setTimeout(() => {
//           setLiveCurve((prev) => [...prev, pt])
//         }, vqeStart + i * 70) as unknown as number,
//       )
//     })
//     timers.current.push(
//       window.setTimeout(() => {
//         const res: Result = {
//           candidateId: candidate.id,
//           config,
//           finalEnergy: curve[curve.length - 1].energy,
//           reference: candidate.reference,
//           converged,
//           iterations: config.iterations,
//           qubits: candidate.qubits,
//           curve,
//         }
//         setResult(res)
//         setStatus(converged ? 'converged' : 'limit')
//         setComparison((prev) => [...prev.filter((r) => r.candidateId !== candidate.id), res])
//         setPage(4)
//       }, vqeStart + curve.length * 70 + 200) as unknown as number,
//     )
//   }

//   const canRun = !!candidate && candidate.supported && status !== 'running'

//   return (
//     <div className="min-h-screen bg-ink text-chalk">
//       {/* Top status bar */}
//       <header className="sticky top-0 z-20 border-b border-line bg-[rgba(5,7,10,0.86)] backdrop-blur">
//         <div className="mx-auto flex max-w-[1500px] items-center gap-4 px-6 py-3">
//           <div className="flex items-center gap-2.5">
//             <QubitMark />
//             <div>
//               <div className="tnum text-[13px] font-semibold tracking-tight text-chalk">
//                 QAVE<span className="text-quantum">·</span>Discovery
//               </div>
//               <div className="tnum text-[9.5px] uppercase tracking-[0.2em] text-fog">
//                 Quantum-Assisted Battery Materials
//               </div>
//             </div>
//           </div>

//           <div className="ml-auto hidden items-center gap-2 rounded-full border border-line bg-panel-2 px-3 py-1.5 md:flex">
//             <span className="tnum text-[10px] uppercase tracking-[0.16em] text-amber">
//               Computational screening
//             </span>
//             <span className="text-line-2">·</span>
//             <span className="tnum text-[10px] uppercase tracking-[0.16em] text-fog">
//               not a physical quantum battery
//             </span>
//           </div>

//           <div className="flex items-center gap-2 border border-line bg-panel-2 px-3 py-1.5">
//             <StatusDot status={status} />
//             <span className="tnum text-[10px] uppercase tracking-[0.16em] text-mist">
//               {status === 'idle'
//                 ? 'Backend ready'
//                 : status === 'running'
//                   ? 'Simulating'
//                   : status === 'converged'
//                     ? 'Converged'
//                     : status === 'limit'
//                       ? 'Iteration limit'
//                       : 'Run failed'}
//             </span>
//           </div>
//         </div>
//       </header>

//       <div className="mx-auto grid max-w-[1500px] grid-cols-1 lg:grid-cols-[248px_1fr]">
//         {/* Workflow rail */}
//         <nav className="border-b border-line lg:sticky lg:top-[57px] lg:h-[calc(100vh-57px)] lg:border-b-0 lg:border-r">
//           <div className="p-4">
//             <Label>Workflow</Label>
//           </div>
//           <ol className="px-2 pb-4">
//             {NAV.map((item, i) => {
//               const active = page === i
//               const done = i < page
//               return (
//                 <li key={item}>
//                   <button
//                     onClick={() => setPage(i)}
//                     className={`group flex w-full items-center gap-3 border-l-2 px-3 py-2.5 text-left transition-colors ${
//                       active
//                         ? 'border-quantum bg-panel'
//                         : 'border-transparent hover:bg-panel'
//                     }`}
//                   >
//                     <span
//                       className={`tnum flex h-6 w-6 shrink-0 items-center justify-center border text-[11px] ${
//                         active
//                           ? 'border-quantum text-quantum'
//                           : done
//                             ? 'border-quantum-dim text-quantum-dim'
//                             : 'border-line-2 text-fog'
//                       }`}
//                     >
//                       {String(i + 1).padStart(2, '0')}
//                     </span>
//                     <span
//                       className={`text-[13px] leading-tight ${
//                         active ? 'text-chalk' : 'text-mist group-hover:text-chalk'
//                       }`}
//                     >
//                       {item}
//                     </span>
//                   </button>
//                 </li>
//               )
//             })}
//           </ol>

//           <div className="mx-2 hidden border-t border-line p-4 lg:block">
//             <Label>Active candidate</Label>
//             {candidate ? (
//               <div className="mt-2.5 flex items-baseline gap-2">
//                 <span className="tnum text-2xl font-semibold text-quantum">
//                   {candidate.formula}
//                 </span>
//                 <span className="text-xs text-fog">{candidate.name}</span>
//               </div>
//             ) : (
//               <div className="mt-2 text-xs text-fog">None selected</div>
//             )}
//             <button
//               disabled={!canRun}
//               onClick={runSimulation}
//               className="mt-4 w-full border border-quantum bg-quantum px-3 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:border-line disabled:bg-transparent disabled:text-fog"
//             >
//               {status === 'running' ? 'Running…' : 'Run simulation'}
//             </button>
//           </div>
//         </nav>

//         {/* Main content */}
//         <main className="lab-grid min-h-[calc(100vh-57px)] px-5 py-7 sm:px-8">
//           <div className="mx-auto max-w-[1040px]">
//             {page === 0 && (
//               <MaterialSelection
//                 selectedId={selectedId}
//                 onSelect={setSelectedId}
//                 onNext={() => setPage(1)}
//               />
//             )}
//             {page === 1 && (
//               <Configure
//                 candidate={candidate}
//                 config={config}
//                 setConfig={setConfig}
//                 onRun={runSimulation}
//                 canRun={canRun}
//               />
//             )}
//             {page === 2 && (
//               <Execution
//                 status={status}
//                 stageIndex={stageIndex}
//                 liveCurve={liveCurve}
//                 candidate={candidate}
//                 failure={failure}
//               />
//             )}
//             {page === 3 && <QuantumPipeline candidate={candidate} config={config} />}
//             {page === 4 && <Results result={result} candidate={candidate} onCompare={() => setPage(5)} />}
//             {page === 5 && <Comparison comparison={comparison} onReset={() => setComparison([])} />}
//             {page === 6 && <Interpretation result={result} candidate={candidate} />}
//           </div>
//         </main>
//       </div>
//     </div>
//   )
// }

// /* ------------------------------------------------------------------ *
//  * Page 1 — Material selection
//  * ------------------------------------------------------------------ */

// function PageHead({ index, title, sub }: { index: number; title: string; sub: string }) {
//   return (
//     <div className="mb-7 border-b border-line pb-5">
//       <div className="tnum text-[11px] uppercase tracking-[0.24em] text-quantum">
//         Stage {String(index).padStart(2, '0')} / 07
//       </div>
//       <h1 className="tnum mt-2 text-[26px] font-bold tracking-tight text-chalk sm:text-[30px]">
//         {title}
//       </h1>
//       <p className="mt-2 max-w-[62ch] text-[13.5px] leading-relaxed text-mist">{sub}</p>
//     </div>
//   )
// }

// function MoleculeGlyph({ candidate, size = 108 }: { candidate: Candidate; size?: number }) {
//   const zs = candidate.geometry.map((g) => g.z)
//   const min = Math.min(...zs)
//   const max = Math.max(...zs)
//   const span = max - min || 1
//   const colors: Record<string, string> = {
//     H: '#8695a8',
//     Li: '#9f7bff',
//     Be: '#f5b74a',
//   }
//   const cy = size / 2
//   const pad = 18
//   const scaleX = (z: number) => pad + ((z - min) / span) * (size - pad * 2)
//   return (
//     <svg width={size} height={size / 1.7} viewBox={`0 0 ${size} ${size / 1.7}`} className="overflow-visible">
//       {candidate.geometry.slice(0, -1).map((g, i) => (
//         <line
//           key={i}
//           x1={scaleX(g.z)}
//           y1={cy / 1.7}
//           x2={scaleX(candidate.geometry[i + 1].z)}
//           y2={cy / 1.7}
//           stroke="#273140"
//           strokeWidth={2}
//         />
//       ))}
//       {candidate.geometry.map((g, i) => {
//         const r = g.atom === 'H' ? 6 : g.atom === 'Li' ? 10 : 11
//         return (
//           <g key={i}>
//             <circle cx={scaleX(g.z)} cy={cy / 1.7} r={r} fill={colors[g.atom] ?? '#8695a8'} />
//             <text
//               x={scaleX(g.z)}
//               y={cy / 1.7 + r + 13}
//               textAnchor="middle"
//               className="tnum"
//               fontSize={9}
//               fill="#5c6a7d"
//             >
//               {g.atom}
//             </text>
//           </g>
//         )
//       })}
//     </svg>
//   )
// }

// /* Interactive orthographic 3D viewer — drag to rotate, idles with a slow spin.
//  * A lightweight custom renderer avoids pulling in a WebGL dependency. */
// const ATOM_STYLE: Record<string, { color: string; radius: number }> = {
//   H: { color: '#c7d2df', radius: 0.32 },
//   Li: { color: '#9f7bff', radius: 0.55 },
//   Be: { color: '#f5b74a', radius: 0.5 },
// }

// function Molecule3D({ candidate, size = 240 }: { candidate: Candidate; size?: number }) {
//   // A gentle default three-quarter orientation. The view updates only on drag,
//   // so the DOM settles between interactions (no perpetual render loop).
//   const [rot, setRot] = useState({ x: -0.4, y: 0.5 })
//   const drag = useRef<{ x: number; y: number } | null>(null)

//   // Reset to the default orientation when the candidate changes.
//   useEffect(() => {
//     setRot({ x: -0.4, y: 0.5 })
//   }, [candidate.id])

//   const centroid = candidate.geometry.reduce(
//     (a, g) => ({ x: a.x + g.x, y: a.y + g.y, z: a.z + g.z }),
//     { x: 0, y: 0, z: 0 },
//   )
//   const n = candidate.geometry.length
//   const c = { x: centroid.x / n, y: centroid.y / n, z: centroid.z / n }
//   const extent = Math.max(...candidate.geometry.map((g) => Math.hypot(g.x - c.x, g.y - c.y, g.z - c.z))) || 1
//   const scale = (size * 0.32) / extent

//   const project = (g: { x: number; y: number; z: number }) => {
//     let px = g.x - c.x
//     let py = g.y - c.y
//     let pz = g.z - c.z
//     // rotate around Y then X
//     const cosY = Math.cos(rot.y)
//     const sinY = Math.sin(rot.y)
//     ;[px, pz] = [px * cosY + pz * sinY, -px * sinY + pz * cosY]
//     const cosX = Math.cos(rot.x)
//     const sinX = Math.sin(rot.x)
//     ;[py, pz] = [py * cosX - pz * sinX, py * sinX + pz * cosX]
//     return { sx: size / 2 + px * scale, sy: size / 2 + py * scale, depth: pz }
//   }

//   const atoms = candidate.geometry
//     .map((g, i) => ({ ...project(g), atom: g.atom, i }))
//     .sort((a, b) => a.depth - b.depth)

//   return (
//     <svg
//       width={size}
//       height={size}
//       viewBox={`0 0 ${size} ${size}`}
//       className="cursor-grab touch-none select-none active:cursor-grabbing"
//       onPointerDown={(e) => {
//         drag.current = { x: e.clientX, y: e.clientY }
//         e.currentTarget.setPointerCapture(e.pointerId)
//       }}
//       onPointerMove={(e) => {
//         if (!drag.current) return
//         const dx = e.clientX - drag.current.x
//         const dy = e.clientY - drag.current.y
//         drag.current = { x: e.clientX, y: e.clientY }
//         setRot((r) => ({ x: r.x + dy * 0.01, y: r.y + dx * 0.01 }))
//       }}
//       onPointerUp={() => (drag.current = null)}
//     >
//       {/* bonds */}
//       {candidate.geometry.slice(0, -1).map((_, i) => {
//         const a = project(candidate.geometry[i])
//         const b = project(candidate.geometry[i + 1])
//         return (
//           <line
//             key={`b${i}`}
//             x1={a.sx}
//             y1={a.sy}
//             x2={b.sx}
//             y2={b.sy}
//             stroke="#3a4657"
//             strokeWidth={5}
//             strokeLinecap="round"
//           />
//         )
//       })}
//       {/* atoms, painter's-ordered by depth */}
//       {atoms.map((a) => {
//         const style = ATOM_STYLE[a.atom] ?? { color: '#8695a8', radius: 0.4 }
//         const r = style.radius * scale
//         const shade = 0.55 + 0.45 * ((a.depth / extent + 1) / 2)
//         return (
//           <g key={a.i}>
//             <circle cx={a.sx} cy={a.sy} r={r} fill={style.color} opacity={shade} />
//             <circle cx={a.sx - r * 0.3} cy={a.sy - r * 0.3} r={r * 0.35} fill="#ffffff" opacity={0.25 * shade} />
//             <text x={a.sx} y={a.sy + 3.5} textAnchor="middle" className="tnum" fontSize={r * 0.7} fill="#05070a" fontWeight={700}>
//               {a.atom}
//             </text>
//           </g>
//         )
//       })}
//     </svg>
//   )
// }

// function MaterialSelection({
//   selectedId,
//   onSelect,
//   onNext,
// }: {
//   selectedId: string | null
//   onSelect: (id: string) => void
//   onNext: () => void
// }) {
//   const selected = CANDIDATES.find((c) => c.id === selectedId)
//   return (
//     <div>
//       <PageHead
//         index={1}
//         title="Select a candidate material"
//         sub="Choose a supported molecular system to submit through the computational screening pipeline. The MVP targets small, tractable systems where results can be validated against a classical reference."
//       />

//       <div className="mb-4 flex items-center justify-between">
//         <Label>Research objective</Label>
//         <span className="text-[12px] text-fog">
//           Prioritize battery-material candidates before physical synthesis
//         </span>
//       </div>

//       <div className="grid gap-3 md:grid-cols-3">
//         {CANDIDATES.map((c) => {
//           const active = c.id === selectedId
//           return (
//             <button
//               key={c.id}
//               onClick={() => onSelect(c.id)}
//               className={`group flex flex-col items-start border p-5 text-left transition-colors ${
//                 active
//                   ? 'border-quantum bg-panel'
//                   : 'border-line bg-panel hover:border-line-2'
//               }`}
//             >
//               <div className="flex w-full items-center justify-between">
//                 <span className="tnum text-[10px] uppercase tracking-[0.16em] text-fog">
//                   {c.tag}
//                 </span>
//                 {active && (
//                   <span className="tnum text-[10px] uppercase tracking-[0.16em] text-quantum">
//                     ● Selected
//                   </span>
//                 )}
//               </div>
//               <div className="mt-3 flex w-full items-end justify-between">
//                 <span className="tnum text-[34px] font-bold leading-none text-chalk">
//                   {c.formula}
//                 </span>
//                 <MoleculeGlyph candidate={c} size={96} />
//               </div>
//               <div className="mt-1 text-[13px] text-mist">{c.name}</div>
//               <div className="mt-4 grid w-full grid-cols-2 gap-x-4 gap-y-1.5 border-t border-line pt-3">
//                 <MiniField label="Electrons" value={String(c.electrons)} />
//                 <MiniField label="Qubits" value={String(c.qubits)} />
//                 <MiniField label="Bond" value={c.bond} />
//                 <MiniField label="Ref (Ha)" value={c.reference.toFixed(3)} />
//               </div>
//             </button>
//           )
//         })}
//       </div>

//       {selected && (
//         <Panel className="mt-6 p-6">
//           <div className="grid gap-6 md:grid-cols-[1fr_auto]">
//             <div>
//               <Label>Candidate profile</Label>
//               <h2 className="tnum mt-2 text-xl font-semibold text-chalk">
//                 {selected.name} · {selected.formula}
//               </h2>
//               <p className="mt-2 max-w-[58ch] text-[13.5px] leading-relaxed text-mist">
//                 {selected.blurb}
//               </p>
//               <div className="mt-5">
//                 <Label>Atomic coordinates — Å</Label>
//                 <table className="mt-2 w-full max-w-md border-collapse">
//                   <thead>
//                     <tr className="tnum text-[10px] uppercase tracking-[0.14em] text-fog">
//                       <th className="border-b border-line py-1.5 text-left font-normal">Atom</th>
//                       <th className="border-b border-line py-1.5 text-right font-normal">x</th>
//                       <th className="border-b border-line py-1.5 text-right font-normal">y</th>
//                       <th className="border-b border-line py-1.5 text-right font-normal">z</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {selected.geometry.map((g, i) => (
//                       <tr key={i} className="tnum text-[12.5px] text-mist">
//                         <td className="border-b border-line py-1.5 text-chalk">{g.atom}</td>
//                         <td className="border-b border-line py-1.5 text-right">{g.x.toFixed(3)}</td>
//                         <td className="border-b border-line py-1.5 text-right">{g.y.toFixed(3)}</td>
//                         <td className="border-b border-line py-1.5 text-right">{g.z.toFixed(3)}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//             <div className="flex flex-col items-center justify-center border-line pl-0 md:border-l md:pl-6">
//               <div className="border border-line bg-panel-2">
//                 <Molecule3D candidate={selected} size={200} />
//               </div>
//               <div className="tnum mt-3 text-[10px] uppercase tracking-[0.16em] text-fog">
//                 STO-3G basis · drag to rotate
//               </div>
//             </div>
//           </div>
//           <button
//             onClick={onNext}
//             className="mt-6 border border-quantum bg-transparent px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-quantum transition-colors hover:bg-quantum hover:text-ink"
//           >
//             Configure simulation →
//           </button>
//         </Panel>
//       )}
//     </div>
//   )
// }

// function MiniField({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="flex items-baseline justify-between">
//       <span className="tnum text-[10px] uppercase tracking-[0.12em] text-fog">{label}</span>
//       <span className="tnum text-[12.5px] text-chalk">{value}</span>
//     </div>
//   )
// }

// /* ------------------------------------------------------------------ *
//  * Page 2 — Configuration
//  * ------------------------------------------------------------------ */

// function OptionRow<T extends string>({
//   label,
//   hint,
//   options,
//   value,
//   onChange,
// }: {
//   label: string
//   hint: string
//   options: readonly T[]
//   value: T
//   onChange: (v: T) => void
// }) {
//   return (
//     <div className="border border-line bg-panel p-5">
//       <div className="flex items-baseline justify-between">
//         <Label>{label}</Label>
//       </div>
//       <p className="mt-1.5 text-[12px] text-fog">{hint}</p>
//       <div className="mt-3 flex flex-wrap gap-2">
//         {options.map((o) => {
//           const active = o === value
//           return (
//             <button
//               key={o}
//               onClick={() => onChange(o)}
//               className={`tnum border px-3.5 py-2 text-[12px] transition-colors ${
//                 active
//                   ? 'border-quantum bg-quantum/10 text-quantum'
//                   : 'border-line-2 text-mist hover:border-fog hover:text-chalk'
//               }`}
//             >
//               {o}
//             </button>
//           )
//         })}
//       </div>
//     </div>
//   )
// }

// function Configure({
//   candidate,
//   config,
//   setConfig,
//   onRun,
//   canRun,
// }: {
//   candidate: Candidate | null
//   config: Config
//   setConfig: (c: Config) => void
//   onRun: () => void
//   canRun: boolean
// }) {
//   if (!candidate) {
//     return (
//       <div>
//         <PageHead index={2} title="Configure the simulation" sub="Select a candidate first." />
//         <Panel className="p-8 text-center text-[13px] text-fog">
//           No candidate selected. Return to material selection.
//         </Panel>
//       </div>
//     )
//   }
//   return (
//     <div>
//       <PageHead
//         index={2}
//         title="Configure the simulation"
//         sub="Set the variational ansatz, classical optimizer, and execution backend. These parameters shape how the hybrid VQE loop searches for the ground-state energy — and how close the estimate can plausibly get."
//       />

//       <div className="grid gap-3 md:grid-cols-2">
//         <OptionRow
//           label="Ansatz"
//           hint="Parameterized circuit used to prepare trial states."
//           options={ANSATZE}
//           value={config.ansatz}
//           onChange={(v) => setConfig({ ...config, ansatz: v })}
//         />
//         <OptionRow
//           label="Classical optimizer"
//           hint="Updates circuit parameters between quantum evaluations."
//           options={OPTIMIZERS}
//           value={config.optimizer}
//           onChange={(v) => setConfig({ ...config, optimizer: v })}
//         />
//         <OptionRow
//           label="Backend"
//           hint="Simulator used to evaluate expectation values."
//           options={BACKENDS}
//           value={config.backend}
//           onChange={(v) => setConfig({ ...config, backend: v })}
//         />
//         <div className="border border-line bg-panel p-5">
//           <Label>Iteration limit</Label>
//           <p className="mt-1.5 text-[12px] text-fog">
//             Maximum optimizer steps before the loop halts.
//           </p>
//           <div className="mt-4 flex items-center gap-4">
//             <input
//               type="range"
//               min={8}
//               max={60}
//               step={1}
//               value={config.iterations}
//               onChange={(e) => setConfig({ ...config, iterations: Number(e.target.value) })}
//               className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-line-2 accent-quantum"
//             />
//             <span className="tnum w-10 text-right text-[18px] font-semibold text-quantum">
//               {config.iterations}
//             </span>
//           </div>
//           <label className="mt-5 flex cursor-pointer items-center justify-between border-t border-line pt-4">
//             <div>
//               <span className="tnum text-[10.5px] uppercase tracking-[0.16em] text-mist">
//                 Device noise model
//               </span>
//               <p className="mt-0.5 text-[11px] text-fog">Inject sampling noise into evaluations</p>
//             </div>
//             <button
//               onClick={() => setConfig({ ...config, noise: !config.noise })}
//               className={`relative h-5 w-9 border transition-colors ${
//                 config.noise ? 'border-quantum bg-quantum/20' : 'border-line-2 bg-panel-2'
//               }`}
//               aria-pressed={config.noise}
//             >
//               <span
//                 className={`absolute top-0.5 h-3.5 w-3.5 transition-all ${
//                   config.noise ? 'left-[18px] bg-quantum' : 'left-0.5 bg-fog'
//                 }`}
//               />
//             </button>
//           </label>
//         </div>
//       </div>

//       <Panel className="mt-4 flex flex-wrap items-center justify-between gap-4 p-5">
//         <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
//           <span className="tnum text-[12px] text-fog">
//             Estimated resources for <span className="text-quantum">{candidate.formula}</span>:
//           </span>
//           <span className="tnum text-[12.5px] text-mist">
//             {candidate.qubits} qubits · {config.ansatz} · {config.optimizer}
//           </span>
//         </div>
//         <button
//           onClick={onRun}
//           disabled={!canRun}
//           className="border border-quantum bg-quantum px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-opacity hover:opacity-90 disabled:opacity-40"
//         >
//           Run simulation →
//         </button>
//       </Panel>
//     </div>
//   )
// }

// /* ------------------------------------------------------------------ *
//  * Page 3 — Execution
//  * ------------------------------------------------------------------ */

// function Execution({
//   status,
//   stageIndex,
//   liveCurve,
//   candidate,
//   failure,
// }: {
//   status: RunStatus
//   stageIndex: number
//   liveCurve: IterPoint[]
//   candidate: Candidate | null
//   failure: Failure | null
// }) {
//   const running = status === 'running'
//   const failed = status === 'failed'
//   return (
//     <div>
//       <PageHead
//         index={3}
//         title="Simulation execution"
//         sub="The backend prepares the quantum-chemical problem and runs the hybrid loop. Each stage is surfaced so the computation is never hidden behind a single number."
//       />

//       {status === 'idle' && (
//         <Panel className="p-8 text-center text-[13px] text-fog">
//           Idle. Launch a run from the configuration page or the workflow rail.
//         </Panel>
//       )}

//       {status !== 'idle' && (
//         <div className="grid gap-3 lg:grid-cols-[1fr_1fr]">
//           <Panel className="p-5">
//             <Label>Processing stages</Label>
//             <ol className="mt-4 space-y-0">
//               {STAGES.map((s, i) => {
//                 const failedHere = failed && i === stageIndex
//                 const active = running && i === stageIndex
//                 const done = failed ? i < stageIndex : i < stageIndex || !running
//                 return (
//                   <li key={s.key} className="flex items-center gap-3 border-b border-line py-2.5 last:border-0">
//                     <span
//                       className={`tnum flex h-5 w-5 items-center justify-center text-[10px] ${
//                         failedHere
//                           ? 'text-rose'
//                           : done
//                             ? 'text-quantum'
//                             : active
//                               ? 'text-quantum animate-[pulse-node_1s_ease-in-out_infinite]'
//                               : 'text-line-2'
//                       }`}
//                     >
//                       {failedHere ? '✕' : done ? '✓' : active ? '▶' : '○'}
//                     </span>
//                     <div className="flex-1">
//                       <div className={`text-[13px] ${done || active || failedHere ? 'text-chalk' : 'text-fog'}`}>
//                         {s.label}
//                       </div>
//                     </div>
//                     <span className="tnum text-[10px] uppercase tracking-[0.12em] text-fog">
//                       {s.detail}
//                     </span>
//                   </li>
//                 )
//               })}
//             </ol>
//           </Panel>

//           {failed && failure ? (
//             <Panel className="border-rose/40 bg-rose/5 p-5">
//               <div className="flex items-center gap-2.5">
//                 <StatusDot status="failed" />
//                 <span className="tnum text-[10px] uppercase tracking-[0.16em] text-rose">
//                   {failure.code} · {failure.title}
//                 </span>
//               </div>
//               <dl className="mt-5 space-y-3.5">
//                 <Diag term="Failed stage" value={failure.stage} />
//                 {failure.iteration !== null && (
//                   <Diag term="Iteration" value={`#${failure.iteration}`} />
//                 )}
//                 <Diag term="Reason" value={failure.reason} />
//                 <Diag term="Suggested action" value={failure.action} accent />
//               </dl>
//             </Panel>
//           ) : (
//             <Panel className="p-5">
//               <div className="flex items-center justify-between">
//                 <Label>Live convergence</Label>
//                 <span className="tnum text-[11px] text-fog">
//                   iter {liveCurve.length ? liveCurve[liveCurve.length - 1].iter : 0}
//                 </span>
//               </div>
//               <div className="mt-4 h-[220px]">
//                 <ConvergenceChart data={liveCurve} reference={candidate?.reference} compact />
//               </div>
//               <div className="mt-4 grid grid-cols-2 gap-3">
//                 <Stat
//                   label="Current energy"
//                   value={liveCurve.length ? liveCurve[liveCurve.length - 1].energy.toFixed(4) : '—'}
//                   unit="Ha"
//                   accent
//                 />
//                 <Stat
//                   label="Last Δ"
//                   value={liveCurve.length ? liveCurve[liveCurve.length - 1].delta.toExponential(1) : '—'}
//                   unit="Ha"
//                 />
//               </div>
//             </Panel>
//           )}
//         </div>
//       )}
//     </div>
//   )
// }

// function Diag({ term, value, accent }: { term: string; value: string; accent?: boolean }) {
//   return (
//     <div>
//       <dt className="tnum text-[10px] uppercase tracking-[0.14em] text-fog">{term}</dt>
//       <dd className={`mt-1 text-[13px] leading-relaxed ${accent ? 'text-quantum' : 'text-mist'}`}>{value}</dd>
//     </div>
//   )
// }

// function ConvergenceChart({
//   data,
//   reference,
//   compact = false,
// }: {
//   data: IterPoint[]
//   reference?: number
//   compact?: boolean
// }) {
//   return (
//     <ResponsiveContainer width="100%" height="100%">
//       <ComposedChart data={data} margin={{ top: 8, right: 12, bottom: 4, left: 4 }}>
//         <defs>
//           <linearGradient id="engFill" x1="0" y1="0" x2="0" y2="1">
//             <stop offset="0%" stopColor="#46f5c2" stopOpacity={0.28} />
//             <stop offset="100%" stopColor="#46f5c2" stopOpacity={0} />
//           </linearGradient>
//         </defs>
//         <XAxis
//           dataKey="iter"
//           stroke="#273140"
//           tick={{ fill: '#5c6a7d', fontSize: 10, fontFamily: 'JetBrains Mono' }}
//           tickLine={false}
//           label={compact ? undefined : { value: 'Iteration', fill: '#5c6a7d', fontSize: 10, dy: 12 }}
//         />
//         <YAxis
//           stroke="#273140"
//           tick={{ fill: '#5c6a7d', fontSize: 10, fontFamily: 'JetBrains Mono' }}
//           tickLine={false}
//           width={54}
//           domain={['auto', 'auto']}
//           tickFormatter={(v: number) => v.toFixed(2)}
//         />
//         {reference !== undefined && (
//           <ReferenceLine
//             y={reference}
//             stroke="#9f7bff"
//             strokeDasharray="4 4"
//             strokeWidth={1}
//             label={{
//               value: `ref ${reference.toFixed(3)}`,
//               fill: '#9f7bff',
//               fontSize: 9,
//               position: 'insideBottomRight',
//             }}
//           />
//         )}
//         <Tooltip
//           contentStyle={{
//             background: '#0b0f16',
//             border: '1px solid #273140',
//             borderRadius: 0,
//             fontFamily: 'JetBrains Mono',
//             fontSize: 11,
//           }}
//           labelStyle={{ color: '#5c6a7d' }}
//           itemStyle={{ color: '#46f5c2' }}
//           formatter={(v) => [`${Number(v).toFixed(5)} Ha`, 'Energy']}
//           labelFormatter={(l) => `Iteration ${l}`}
//         />
//         <Area type="monotone" dataKey="energy" stroke="none" fill="url(#engFill)" />
//         <Line
//           type="monotone"
//           dataKey="energy"
//           stroke="#46f5c2"
//           strokeWidth={1.75}
//           dot={false}
//           isAnimationActive={false}
//         />
//       </ComposedChart>
//     </ResponsiveContainer>
//   )
// }

// /* ------------------------------------------------------------------ *
//  * Page 4 — Quantum pipeline (conceptual, always visible)
//  * ------------------------------------------------------------------ */

// function QuantumPipeline({ candidate, config }: { candidate: Candidate | null; config: Config }) {
//   const flow = [
//     { t: 'Molecule', d: candidate ? candidate.formula : '—' },
//     { t: 'Hamiltonian', d: 'Ĥ = Σ hpq a†p aq + ½ Σ hpqrs a†p a†q ar as' },
//     { t: 'Fermionic operator', d: 'Second-quantized form' },
//     { t: 'Jordan–Wigner', d: 'a†j → (X − iY)/2 ⊗ Z…Z' },
//     { t: 'Qubit Hamiltonian', d: candidate ? `${candidate.qubits}-qubit Pauli sum` : '—' },
//     { t: 'Ansatz', d: `${config.ansatz} |ψ(θ)⟩` },
//     { t: 'VQE', d: `min⟨ψ(θ)|Ĥ|ψ(θ)⟩ · ${config.optimizer}` },
//   ]
//   return (
//     <div>
//       <PageHead
//         index={4}
//         title="Quantum processing pipeline"
//         sub="How the selected candidate becomes a quantum-computable problem. Jordan–Wigner maps the fermionic Hamiltonian onto qubits — it is a mathematical encoding, not a claim that physical electrons become physical qubits."
//       />
//       <div className="space-y-0">
//         {flow.map((s, i) => (
//           <div key={s.t} className="relative">
//             <div className="flex items-stretch gap-4">
//               <div className="flex w-8 flex-col items-center">
//                 <span className="tnum flex h-8 w-8 shrink-0 items-center justify-center border border-line-2 text-[11px] text-quantum">
//                   {i + 1}
//                 </span>
//                 {i < flow.length - 1 && <span className="w-px flex-1 bg-line-2" />}
//               </div>
//               <div className="mb-3 flex-1 border border-line bg-panel px-5 py-3.5">
//                 <div className="flex flex-wrap items-baseline justify-between gap-2">
//                   <span className="tnum text-[14px] font-semibold text-chalk">{s.t}</span>
//                   <span className="tnum text-[11.5px] text-mist">{s.d}</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// /* ------------------------------------------------------------------ *
//  * Page 5 — Results
//  * ------------------------------------------------------------------ */

// function Results({
//   result,
//   candidate,
//   onCompare,
// }: {
//   result: Result | null
//   candidate: Candidate | null
//   onCompare: () => void
// }) {
//   if (!result || !candidate) {
//     return (
//       <div>
//         <PageHead index={5} title="Results" sub="Run a simulation to view the ground-state energy estimate." />
//         <Panel className="p-8 text-center text-[13px] text-fog">No results yet.</Panel>
//       </div>
//     )
//   }
//   const err = result.finalEnergy - result.reference
//   const mHa = Math.abs(err) * 1000
//   const chemical = mHa < 1.6
//   return (
//     <div>
//       <PageHead
//         index={5}
//         title={`Results — ${candidate.formula}`}
//         sub="The VQE estimate of the electronic ground-state energy, compared against the classical reference. This energy is a computational quantity — not a direct measure of battery performance."
//       />

//       <div
//         className={`mb-4 flex flex-wrap items-center justify-between gap-3 border px-5 py-3 ${
//           result.converged
//             ? 'border-quantum-dim bg-quantum/5'
//             : 'border-amber/40 bg-amber/5'
//         }`}
//       >
//         <div className="flex items-center gap-2.5">
//           <StatusDot status={result.converged ? 'converged' : 'limit'} />
//           <span className="tnum text-[12px] uppercase tracking-[0.16em] text-chalk">
//             {result.converged ? 'Convergence achieved' : 'Iteration limit reached — not converged'}
//           </span>
//         </div>
//         <span className="tnum text-[11px] text-fog">
//           {result.config.ansatz} · {result.config.optimizer} · {result.config.backend}
//           {result.config.noise ? ' · noisy' : ''}
//         </span>
//       </div>

//       <div className="grid gap-3 sm:grid-cols-4">
//         <Stat label="Ground-state energy" value={result.finalEnergy.toFixed(4)} unit="Ha" accent />
//         <Stat label="Classical reference" value={result.reference.toFixed(4)} unit="Ha" />
//         <Stat label="Iterations" value={String(result.iterations)} />
//         <Stat label="Qubits" value={String(result.qubits)} />
//       </div>

//       <Panel className="mt-3 p-5">
//         <div className="flex items-center justify-between">
//           <Label>Energy convergence</Label>
//           <span className="tnum text-[11px] text-violet">— — classical reference</span>
//         </div>
//         <div className="mt-4 h-[300px]">
//           <ConvergenceChart data={result.curve} reference={result.reference} />
//         </div>
//       </Panel>

//       <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
//         <Panel className="p-5">
//           <Label>Reference comparison</Label>
//           <div className="mt-3 flex flex-wrap items-baseline gap-x-8 gap-y-2">
//             <div>
//               <div className="tnum text-[10px] uppercase tracking-[0.12em] text-fog">Absolute error</div>
//               <div className="tnum text-[18px] font-semibold text-chalk">
//                 {mHa.toFixed(2)} <span className="text-[12px] text-fog">mHa</span>
//               </div>
//             </div>
//             <div>
//               <div className="tnum text-[10px] uppercase tracking-[0.12em] text-fog">Chemical accuracy</div>
//               <div className={`tnum text-[18px] font-semibold ${chemical ? 'text-quantum' : 'text-amber'}`}>
//                 {chemical ? 'Within 1.6 mHa' : 'Outside 1.6 mHa'}
//               </div>
//             </div>
//           </div>
//         </Panel>
//         <div className="flex items-end">
//           <button
//             onClick={onCompare}
//             className="w-full border border-quantum bg-transparent px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-quantum transition-colors hover:bg-quantum hover:text-ink sm:w-auto"
//           >
//             Add to comparison →
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// /* ------------------------------------------------------------------ *
//  * Page 6 — Comparison
//  * ------------------------------------------------------------------ */

// function Comparison({ comparison, onReset }: { comparison: Result[]; onReset: () => void }) {
//   return (
//     <div>
//       <PageHead
//         index={6}
//         title="Candidate comparison"
//         sub="Compare computed ground-state energies against classical references across every candidate you have evaluated. Metrics come only from actual runs — no invented scores."
//       />
//       {comparison.length === 0 ? (
//         <Panel className="p-8 text-center text-[13px] text-fog">
//           No candidates evaluated yet. Run at least one simulation to populate the comparison.
//         </Panel>
//       ) : (
//         <>
//           <Panel className="overflow-x-auto">
//             <table className="w-full border-collapse">
//               <thead>
//                 <tr className="tnum text-[10px] uppercase tracking-[0.14em] text-fog">
//                   {['Candidate', 'VQE energy', 'Reference', 'Error', 'Qubits', 'Iter', 'Status'].map((h, i) => (
//                     <th
//                       key={h}
//                       className={`border-b border-line px-4 py-3 font-normal ${i === 0 ? 'text-left' : 'text-right'}`}
//                     >
//                       {h}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 {comparison.map((r) => {
//                   const c = CANDIDATES.find((x) => x.id === r.candidateId)!
//                   const mHa = Math.abs(r.finalEnergy - r.reference) * 1000
//                   return (
//                     <tr key={r.candidateId} className="tnum text-[13px] transition-colors hover:bg-panel-2">
//                       <td className="border-b border-line px-4 py-3.5">
//                         <span className="text-[15px] font-semibold text-chalk">{c.formula}</span>
//                         <span className="ml-2 text-[11px] text-fog">{c.name}</span>
//                       </td>
//                       <td className="border-b border-line px-4 py-3.5 text-right text-quantum">
//                         {r.finalEnergy.toFixed(4)}
//                       </td>
//                       <td className="border-b border-line px-4 py-3.5 text-right text-mist">
//                         {r.reference.toFixed(4)}
//                       </td>
//                       <td className="border-b border-line px-4 py-3.5 text-right text-mist">
//                         {mHa.toFixed(2)} mHa
//                       </td>
//                       <td className="border-b border-line px-4 py-3.5 text-right text-mist">
//                         {r.qubits}
//                       </td>
//                       <td className="border-b border-line px-4 py-3.5 text-right text-mist">
//                         {r.iterations}
//                       </td>
//                       <td className="border-b border-line px-4 py-3.5 text-right">
//                         <span className={r.converged ? 'text-quantum' : 'text-amber'}>
//                           {r.converged ? 'converged' : 'limit'}
//                         </span>
//                       </td>
//                     </tr>
//                   )
//                 })}
//               </tbody>
//             </table>
//           </Panel>
//           <div className="mt-4 flex items-center justify-between">
//             <p className="max-w-[60ch] text-[12px] leading-relaxed text-fog">
//               A lower ground-state energy does not by itself imply a better battery material. Energy is one input to
//               a much larger evaluation that ends in physical laboratory validation.
//             </p>
//             <button
//               onClick={onReset}
//               className="tnum shrink-0 border border-line-2 px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-fog transition-colors hover:border-rose hover:text-rose"
//             >
//               Clear
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   )
// }

// /* ------------------------------------------------------------------ *
//  * Page 7 — Interpretation
//  * ------------------------------------------------------------------ */

// function Interpretation({ result, candidate }: { result: Result | null; candidate: Candidate | null }) {
//   return (
//     <div>
//       <PageHead
//         index={7}
//         title="Scientific interpretation"
//         sub="What the result means — and, just as importantly, what it does not mean. Scientific credibility depends on stating the limits as clearly as the findings."
//       />

//       {result && candidate ? (
//         <Panel className="mb-4 p-6">
//           <Label>Generated summary</Label>
//           <p className="mt-3 text-[14px] leading-relaxed text-mist">
//             The VQE run on <span className="text-quantum">{candidate.formula}</span> ({candidate.name}) using
//             the {result.config.ansatz} ansatz and the {result.config.optimizer} optimizer estimated an electronic
//             ground-state energy of{' '}
//             <span className="tnum text-chalk">{result.finalEnergy.toFixed(4)} Ha</span>, against a classical
//             reference of <span className="tnum text-chalk">{result.reference.toFixed(4)} Ha</span> — an
//             absolute error of{' '}
//             <span className="tnum text-chalk">
//               {(Math.abs(result.finalEnergy - result.reference) * 1000).toFixed(2)} mHa
//             </span>
//             . The optimization {result.converged ? 'satisfied the convergence criterion' : 'reached the iteration limit without converging'} using {result.qubits} qubits.
//           </p>
//         </Panel>
//       ) : (
//         <Panel className="mb-4 p-6 text-[13px] text-fog">
//           Run a simulation to generate a result-specific interpretation.
//         </Panel>
//       )}

//       <div className="grid gap-3 md:grid-cols-2">
//         <Panel className="p-6">
//           <div className="tnum text-[11px] uppercase tracking-[0.16em] text-quantum">
//             ✓ What this demonstrates
//           </div>
//           <ul className="mt-4 space-y-3 text-[13px] leading-relaxed text-mist">
//             {[
//               'An end-to-end pipeline from a molecular candidate to a qubit Hamiltonian and a VQE energy estimate.',
//               'Agreement with a classical reference on a tractable system, validating the encoding and optimization loop.',
//               'Transparent intermediate resources: qubit count, ansatz, optimizer, and the full convergence trace.',
//             ].map((t) => (
//               <li key={t} className="flex gap-2.5">
//                 <span className="mt-2 h-1 w-1 shrink-0 bg-quantum" />
//                 <span>{t}</span>
//               </li>
//             ))}
//           </ul>
//         </Panel>
//         <Panel className="p-6">
//           <div className="tnum text-[11px] uppercase tracking-[0.16em] text-rose">
//             ✕ What this does not claim
//           </div>
//           <ul className="mt-4 space-y-3 text-[13px] leading-relaxed text-mist">
//             {[
//               'This is not a physical quantum battery, and VQE does not produce a finished battery formula.',
//               'Ground-state energy alone does not determine real-world battery performance or commercial viability.',
//               'Computational screening narrows candidates — it does not replace physical synthesis and laboratory testing.',
//             ].map((t) => (
//               <li key={t} className="flex gap-2.5">
//                 <span className="mt-2 h-1 w-1 shrink-0 bg-rose" />
//                 <span>{t}</span>
//               </li>
//             ))}
//           </ul>
//         </Panel>
//       </div>

//       <Panel className="mt-3 p-6">
//         <Label>Recommended next step</Label>
//         <p className="mt-3 text-[13.5px] leading-relaxed text-mist">
//           Treat this energy as one piece of computational evidence. Candidates that agree well with reference values
//           and show favorable trends can be prioritized for deeper computational investigation and, eventually,
//           targeted laboratory validation.
//         </p>
//       </Panel>

//       <ScientificQA result={result} candidate={candidate} />
//     </div>
//   )
// }

// /* ------------------------------------------------------------------ *
//  * RAG-style scientific Q&A — grounded, cited answers over the run + PRD
//  * ------------------------------------------------------------------ */

// type QA = { q: string; a: string; cites: string[] }

// function answerFor(
//   q: string,
//   result: Result | null,
//   candidate: Candidate | null,
// ): { a: string; cites: string[] } {
//   const t = q.toLowerCase()
//   const f = candidate?.formula ?? 'the candidate'
//   if (t.includes('jordan') || t.includes('wigner') || t.includes('map')) {
//     return {
//       a: `Jordan–Wigner is a mathematical transformation that encodes the fermionic creation and annihilation operators of ${f} as tensor products of Pauli operators acting on qubits. It preserves the anticommutation relations of electrons — it does not turn physical electrons into physical qubits.`,
//       cites: ['PRD §SAR-03', 'Qiskit Nature: mappers'],
//     }
//   }
//   if (t.includes('ground') || t.includes('energy') || t.includes('mean')) {
//     const e = result ? `${result.finalEnergy.toFixed(4)} Ha` : 'the computed value'
//     return {
//       a: `The ground-state energy (${e}) is the lowest electronic energy of the molecular Hamiltonian in the chosen basis. It characterizes electronic stability, but on its own it does not determine battery performance, capacity, or commercial viability.`,
//       cites: ['PRD §SAR-04', 'PRD §13 Success criteria'],
//     }
//   }
//   if (t.includes('converg')) {
//     return {
//       a: result
//         ? result.converged
//           ? `Yes — the optimizer's energy change fell below the convergence threshold over the final iterations, so the estimate is treated as converged within this simulation's expected behavior.`
//           : `No — the run reached its iteration limit before the energy change dropped below the threshold. The final value is reported honestly as "not converged" rather than being relabeled as a success.`
//         : `Convergence means the classical optimizer's energy change between iterations fell below a set threshold. Reaching the iteration limit without that is reported as non-convergence, not success.`,
//       cites: ['PRD §FR-036', 'PRD §G3'],
//     }
//   }
//   if (t.includes('qubit') || t.includes('resource')) {
//     return {
//       a: `${f} maps to ${candidate?.qubits ?? '—'} qubits under the current active space and mapping. Qubit count scales with the number of spin-orbitals, which is why the MVP targets small tractable systems rather than industrial-scale materials.`,
//       cites: ['PRD §NG7', 'PRD §11 Journey'],
//     }
//   }
//   if (t.includes('battery') || t.includes('performance') || t.includes('real')) {
//     return {
//       a: `This platform provides computational evidence to prioritize candidates — it is not a physical quantum battery and VQE does not output a battery formula. Any promising candidate still requires classical follow-up and physical laboratory validation.`,
//       cites: ['PRD §SAR-01', 'PRD §SAR-02', 'PRD §12 Value'],
//     }
//   }
//   if (t.includes('vqe') || t.includes('ansatz') || t.includes('optimizer')) {
//     return {
//       a: `VQE is a hybrid loop: a parameterized quantum circuit (the ${result?.config.ansatz ?? 'ansatz'}) prepares trial states whose energy is measured, and a classical optimizer (${result?.config.optimizer ?? 'the optimizer'}) updates the parameters to minimize that energy. The two alternate until convergence or the iteration limit.`,
//       cites: ['PRD §G3', 'Qiskit Nature: VQE'],
//     }
//   }
//   return {
//     a: `I can explain this run's ground-state energy, convergence, qubit resources, the Jordan–Wigner mapping, the VQE loop, and — importantly — the limits of what these results claim. Try one of the suggested questions.`,
//     cites: ['PRD §14 Scientific accuracy'],
//   }
// }

// const SUGGESTED = [
//   'What does the ground-state energy mean?',
//   'What is Jordan–Wigner mapping?',
//   'Did this run converge?',
//   'Does a lower energy mean a better battery?',
//   'Why this many qubits?',
// ]

// function ScientificQA({ result, candidate }: { result: Result | null; candidate: Candidate | null }) {
//   const [thread, setThread] = useState<QA[]>([])
//   const [input, setInput] = useState('')

//   function ask(q: string) {
//     const text = q.trim()
//     if (!text) return
//     const { a, cites } = answerFor(text, result, candidate)
//     setThread((prev) => [...prev, { q: text, a, cites }])
//     setInput('')
//   }

//   return (
//     <Panel className="mt-3 p-6">
//       <div className="flex items-center justify-between">
//         <Label>Ask the assistant · RAG</Label>
//         <span className="tnum text-[10px] uppercase tracking-[0.14em] text-fog">
//           Grounded in run data + PRD
//         </span>
//       </div>

//       {thread.length === 0 ? (
//         <p className="mt-3 text-[12.5px] text-fog">
//           Retrieval-augmented answers about this run, cited to the source requirements. Ask a question or pick a
//           prompt below.
//         </p>
//       ) : (
//         <div className="mt-4 space-y-4">
//           {thread.map((m, i) => (
//             <div key={i}>
//               <div className="flex justify-end">
//                 <span className="tnum max-w-[80%] border border-line-2 bg-panel-2 px-3 py-2 text-[12.5px] text-chalk">
//                   {m.q}
//                 </span>
//               </div>
//               <div className="mt-2 flex gap-2.5">
//                 <span className="mt-0.5 shrink-0 text-quantum">
//                   <QubitMark />
//                 </span>
//                 <div className="border-l border-quantum-dim pl-3">
//                   <p className="text-[13px] leading-relaxed text-mist">{m.a}</p>
//                   <div className="mt-2 flex flex-wrap gap-1.5">
//                     {m.cites.map((cn) => (
//                       <span
//                         key={cn}
//                         className="tnum border border-line-2 px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] text-violet"
//                       >
//                         {cn}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       <div className="mt-4 flex flex-wrap gap-2">
//         {SUGGESTED.map((s) => (
//           <button
//             key={s}
//             onClick={() => ask(s)}
//             className="border border-line-2 px-3 py-1.5 text-[11.5px] text-mist transition-colors hover:border-quantum hover:text-quantum"
//           >
//             {s}
//           </button>
//         ))}
//       </div>

//       <form
//         className="mt-4 flex gap-2"
//         onSubmit={(e) => {
//           e.preventDefault()
//           ask(input)
//         }}
//       >
//         <input
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="Ask about this result…"
//           className="flex-1 border border-line-2 bg-panel-2 px-3 py-2.5 text-[13px] text-chalk outline-none placeholder:text-fog focus:border-quantum"
//         />
//         <button
//           type="submit"
//           className="border border-quantum bg-quantum px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink transition-opacity hover:opacity-90"
//         >
//           Ask
//         </button>
//       </form>
//     </Panel>
//   )
// }

// /* ------------------------------------------------------------------ *
//  * Brand mark — a small orbital / qubit glyph
//  * ------------------------------------------------------------------ */

// function QubitMark() {
//   return (
//     <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className="shrink-0">
//       <rect x="0.5" y="0.5" width="29" height="29" stroke="#273140" />
//       <ellipse cx="15" cy="15" rx="11" ry="4.5" stroke="#46f5c2" strokeWidth="1.1" opacity="0.7" />
//       <ellipse
//         cx="15"
//         cy="15"
//         rx="11"
//         ry="4.5"
//         stroke="#9f7bff"
//         strokeWidth="1.1"
//         opacity="0.7"
//         transform="rotate(60 15 15)"
//       />
//       <ellipse
//         cx="15"
//         cy="15"
//         rx="11"
//         ry="4.5"
//         stroke="#46f5c2"
//         strokeWidth="1.1"
//         opacity="0.5"
//         transform="rotate(120 15 15)"
//       />
//       <circle cx="15" cy="15" r="2.4" fill="#46f5c2" />
//     </svg>
//   )
// }
import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  Area,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

/* ------------------------------------------------------------------ *
 * API Configuration
 * ------------------------------------------------------------------ */
const API_BASE = 'http://127.0.0.1:8000/api/v1'

/* ------------------------------------------------------------------ *
 * Types
 * ------------------------------------------------------------------ */
type Candidate = {
  id: string
  name: string
  formula: string
  bond: string
  electrons: number
  orbitals: number
  qubits: number
  reference: number
  supported: boolean
  tag: string
  geometry: { atom: string; x: number; y: number; z: number }[]
  blurb: string
}

const ANSATZE = ['UCCSD', 'Hardware-Efficient', 'TwoLocal'] as const
const OPTIMIZERS = ['COBYLA', 'SPSA', 'L-BFGS-B', 'SLSQP'] as const
const BACKENDS = ['Statevector Simulator', 'QASM Simulator (8192 shots)'] as const

type Config = {
  ansatz: (typeof ANSATZE)[number]
  optimizer: (typeof OPTIMIZERS)[number]
  iterations: number
  backend: (typeof BACKENDS)[number]
  noise: boolean
}

type IterPoint = { iter: number; energy: number; delta: number }

type Result = {
  candidateId: string
  config: Config
  finalEnergy: number
  reference: number
  converged: boolean
  iterations: number
  qubits: number
  curve: IterPoint[]
}

type RunStatus = 'idle' | 'running' | 'converged' | 'limit' | 'failed'

type Failure = {
  code: string
  title: string
  stage: string
  reason: string
  iteration: number | null
  action: string
}

const STAGES = [
  { key: 'geometry', label: 'Molecular geometry', detail: 'Atomic coordinates' },
  { key: 'integrals', label: 'Electronic structure', detail: 'Molecular integrals' },
  { key: 'hamiltonian', label: 'Hamiltonian', detail: 'Second quantization' },
  { key: 'fermionic', label: 'Fermionic operator', detail: 'Creation / annihilation' },
  { key: 'jw', label: 'Jordan–Wigner', detail: 'Qubit mapping' },
  { key: 'qubit', label: 'Qubit Hamiltonian', detail: 'Pauli string sum' },
  { key: 'ansatz', label: 'Ansatz preparation', detail: 'Parameterized circuit' },
  { key: 'vqe', label: 'VQE optimization', detail: 'Hybrid loop' },
]

const STAGE_MAP: Record<string, number> = {
  QUEUED: 0,
  PREPARING: 0,
  CHEMISTRY_PROCESSING: 1,
  HAMILTONIAN_READY: 3,
  MAPPING_READY: 4,
  VQE_RUNNING: 6,
  POST_PROCESSING: 7,
  COMPLETED: 7,
  ITERATION_LIMIT_REACHED: 7,
}

/* ------------------------------------------------------------------ *
 * App
 * ------------------------------------------------------------------ */
const NAV = [
  'Material selection',
  'Simulation config',
  'Execution',
  'Quantum pipeline',
  'Results',
  'Comparison',
  'Interpretation',
]

export default function App() {
  const [candidates, setCandidates] = useState<Candidate[]>([])
  const [page, setPage] = useState(0)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [config, setConfig] = useState<Config>({
    ansatz: 'UCCSD',
    optimizer: 'L-BFGS-B',
    iterations: 24,
    backend: 'Statevector Simulator',
    noise: false,
  })
  const [status, setStatus] = useState<RunStatus>('idle')
  const [stageIndex, setStageIndex] = useState(-1)
  const [liveCurve, setLiveCurve] = useState<IterPoint[]>([])
  const [result, setResult] = useState<Result | null>(null)
  const [failure, setFailure] = useState<Failure | null>(null)
  const [comparison, setComparison] = useState<any[]>([])
  const [simulationId, setSimulationId] = useState<string | null>(null)

  const timers = useRef<number[]>([])

  const candidate = useMemo(
    () => candidates.find((c) => c.id === selectedId) ?? null,
    [selectedId, candidates],
  )

  // 1. Fetch candidates from the backend on load
  useEffect(() => {
    fetch(`${API_BASE}/candidates`)
      .then((res) => res.json())
      .then((data) => {
        setCandidates(data)
        if (data.length > 0) setSelectedId(data[0].id)
      })
      .catch((err) => console.error("Failed to load candidates", err))
  }, [])

  useEffect(() => () => timers.current.forEach((t) => window.clearInterval(t)), [])

  // 2. Submit the simulation and poll for status
  async function runSimulation() {
    if (!candidate) return
    timers.current.forEach((t) => window.clearInterval(t))
    timers.current = []
    
    setStatus('running')
    setResult(null)
    setFailure(null)
    setLiveCurve([])
    setStageIndex(0)
    setPage(2)

    try {
      // Create the simulation
      const createRes = await fetch(`${API_BASE}/simulations/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidate_id: candidate.id,
          ansatz: config.ansatz,
          optimizer: config.optimizer,
          max_iterations: config.iterations,
          backend: config.backend,
          noise_enabled: config.noise,
        }),
      })

      if (!createRes.ok) throw new Error('Simulation rejected by backend.')
      
      const { simulation_id } = await createRes.json()
      setSimulationId(simulation_id)

      // Poll the backend every 1.5 seconds
      const poll = window.setInterval(async () => {
        try {
          const statusRes = await fetch(`${API_BASE}/simulations/${simulation_id}`)
          const statusData = await statusRes.json()
          const currentStatus = statusData.status

          if (STAGE_MAP[currentStatus] !== undefined) {
            setStageIndex(STAGE_MAP[currentStatus])
          }

          if (currentStatus === 'FAILED') {
            window.clearInterval(poll)
            setStatus('failed')
            setFailure({
              code: 'API-ERR',
              title: 'Backend Execution Failed',
              stage: 'Server Processing',
              reason: 'The Python scientific engine rejected or failed during this run.',
              iteration: null,
              action: 'Try adjusting the ansatz or reducing noise/qubits.',
            })
          } 
          else if (currentStatus === 'COMPLETED' || currentStatus === 'ITERATION_LIMIT_REACHED') {
            window.clearInterval(poll)
            
            // Fetch final scientific results
            const resRes = await fetch(`${API_BASE}/simulations/${simulation_id}/results`)
            const resData = await resRes.json()
            
            setResult(resData)
            setLiveCurve(resData.curve)
            setStatus(resData.converged ? 'converged' : 'limit')
            setPage(4)
          }
        } catch (pollErr) {
          console.error("Polling error", pollErr)
        }
      }, 1500)
      
      timers.current.push(poll)

    } catch (err) {
      setStatus('failed')
      setFailure({
        code: 'NET-ERR',
        title: 'Connection Error',
        stage: 'Initialization',
        reason: 'Could not connect to the FastAPI backend.',
        iteration: null,
        action: 'Ensure your Python server is running.',
      })
    }
  }

  // 3. Fetch Comparison Data
  async function handleCompare() {
    if (!simulationId) return
    try {
      const res = await fetch(`${API_BASE}/comparisons/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ simulation_ids: [simulationId] }), // In a full app, collect multiple IDs
      })
      const data = await res.json()
      setComparison(data)
      setPage(5)
    } catch (err) {
      console.error(err)
    }
  }

  const canRun = !!candidate && candidate.supported && status !== 'running'

  return (
    <div className="min-h-screen bg-ink text-chalk">
      <header className="sticky top-0 z-20 border-b border-line bg-[rgba(5,7,10,0.86)] backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] items-center gap-4 px-6 py-3">
          <div className="flex items-center gap-2.5">
            <QubitMark />
            <div>
              <div className="tnum text-[13px] font-semibold tracking-tight text-chalk">
                QAVE<span className="text-quantum">·</span>Discovery
              </div>
              <div className="tnum text-[9.5px] uppercase tracking-[0.2em] text-fog">
                Quantum-Assisted Battery Materials
              </div>
            </div>
          </div>
          <div className="ml-auto hidden items-center gap-2 rounded-full border border-line bg-panel-2 px-3 py-1.5 md:flex">
            <span className="tnum text-[10px] uppercase tracking-[0.16em] text-amber">
              Computational screening
            </span>
          </div>
          <div className="flex items-center gap-2 border border-line bg-panel-2 px-3 py-1.5">
            <StatusDot status={status} />
            <span className="tnum text-[10px] uppercase tracking-[0.16em] text-mist">
              {status === 'idle' ? 'Backend ready' : status === 'running' ? 'Simulating' : status === 'converged' ? 'Converged' : status === 'limit' ? 'Iteration limit' : 'Run failed'}
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 lg:grid-cols-[248px_1fr]">
        <nav className="border-b border-line lg:sticky lg:top-[57px] lg:h-[calc(100vh-57px)] lg:border-b-0 lg:border-r">
          <div className="p-4"><Label>Workflow</Label></div>
          <ol className="px-2 pb-4">
            {NAV.map((item, i) => {
              const active = page === i
              const done = i < page
              return (
                <li key={item}>
                  <button
                    onClick={() => setPage(i)}
                    className={`group flex w-full items-center gap-3 border-l-2 px-3 py-2.5 text-left transition-colors ${
                      active ? 'border-quantum bg-panel' : 'border-transparent hover:bg-panel'
                    }`}
                  >
                    <span className={`tnum flex h-6 w-6 shrink-0 items-center justify-center border text-[11px] ${
                        active ? 'border-quantum text-quantum' : done ? 'border-quantum-dim text-quantum-dim' : 'border-line-2 text-fog'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className={`text-[13px] leading-tight ${active ? 'text-chalk' : 'text-mist group-hover:text-chalk'}`}>
                      {item}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
          <div className="mx-2 hidden border-t border-line p-4 lg:block">
            <Label>Active candidate</Label>
            {candidate ? (
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="tnum text-2xl font-semibold text-quantum">{candidate.formula}</span>
                <span className="text-xs text-fog">{candidate.name}</span>
              </div>
            ) : (
              <div className="mt-2 text-xs text-fog">Loading candidates...</div>
            )}
            <button
              disabled={!canRun}
              onClick={runSimulation}
              className="mt-4 w-full border border-quantum bg-quantum px-3 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:border-line disabled:bg-transparent disabled:text-fog"
            >
              {status === 'running' ? 'Running…' : 'Run simulation'}
            </button>
          </div>
        </nav>

        <main className="lab-grid min-h-[calc(100vh-57px)] px-5 py-7 sm:px-8">
          <div className="mx-auto max-w-[1040px]">
            {page === 0 && (
              <MaterialSelection
                candidates={candidates}
                selectedId={selectedId}
                onSelect={setSelectedId}
                onNext={() => setPage(1)}
              />
            )}
            {page === 1 && (
              <Configure
                candidate={candidate}
                config={config}
                setConfig={setConfig}
                onRun={runSimulation}
                canRun={canRun}
              />
            )}
            {page === 2 && (
              <Execution
                status={status}
                stageIndex={stageIndex}
                liveCurve={liveCurve}
                candidate={candidate}
                failure={failure}
              />
            )}
            {page === 3 && <QuantumPipeline candidate={candidate} config={config} />}
            {page === 4 && <Results result={result} candidate={candidate} onCompare={handleCompare} />}
            {page === 5 && <Comparison comparison={comparison} onReset={() => setComparison([])} />}
            {page === 6 && <Interpretation simulationId={simulationId} result={result} candidate={candidate} />}
          </div>
        </main>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * UI Presentation Components (Unchanged)
 * ------------------------------------------------------------------ */

function Label({ children }: { children: React.ReactNode }) {
  return <div className="tnum text-[10.5px] uppercase tracking-[0.22em] text-fog">{children}</div>
}

function Panel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-none border border-line bg-panel ${className}`}>{children}</div>
}

function Stat({ label, value, unit, accent }: { label: string; value: string; unit?: string; accent?: boolean }) {
  return (
    <div className="border border-line bg-panel-2 px-4 py-3.5">
      <Label>{label}</Label>
      <div className="mt-2 flex items-baseline gap-1.5">
        <span className={`tnum text-[22px] font-semibold leading-none ${accent ? 'text-quantum' : 'text-chalk'}`}>
          {value}
        </span>
        {unit && <span className="tnum text-xs text-fog">{unit}</span>}
      </div>
    </div>
  )
}

function StatusDot({ status }: { status: RunStatus }) {
  const map: Record<RunStatus, string> = { idle: 'bg-fog', running: 'bg-quantum', converged: 'bg-quantum', limit: 'bg-amber', failed: 'bg-rose' }
  return <span className={`inline-block h-1.5 w-1.5 rounded-full ${map[status]} ${status === 'running' ? 'animate-[pulse-node_1.1s_ease-in-out_infinite]' : ''}`} />
}

function PageHead({ index, title, sub }: { index: number; title: string; sub: string }) {
  return (
    <div className="mb-7 border-b border-line pb-5">
      <div className="tnum text-[11px] uppercase tracking-[0.24em] text-quantum">Stage {String(index).padStart(2, '0')} / 07</div>
      <h1 className="tnum mt-2 text-[26px] font-bold tracking-tight text-chalk sm:text-[30px]">{title}</h1>
      <p className="mt-2 max-w-[62ch] text-[13.5px] leading-relaxed text-mist">{sub}</p>
    </div>
  )
}

function MoleculeGlyph({ candidate, size = 108 }: { candidate: Candidate; size?: number }) {
  const zs = candidate.geometry.map((g) => g.z)
  const min = Math.min(...zs)
  const max = Math.max(...zs)
  const span = max - min || 1
  const colors: Record<string, string> = { H: '#8695a8', Li: '#9f7bff', Be: '#f5b74a' }
  const cy = size / 2
  const pad = 18
  const scaleX = (z: number) => pad + ((z - min) / span) * (size - pad * 2)
  return (
    <svg width={size} height={size / 1.7} viewBox={`0 0 ${size} ${size / 1.7}`} className="overflow-visible">
      {candidate.geometry.slice(0, -1).map((g, i) => (
        <line key={i} x1={scaleX(g.z)} y1={cy / 1.7} x2={scaleX(candidate.geometry[i + 1].z)} y2={cy / 1.7} stroke="#273140" strokeWidth={2} />
      ))}
      {candidate.geometry.map((g, i) => {
        const r = g.atom === 'H' ? 6 : g.atom === 'Li' ? 10 : 11
        return (
          <g key={i}>
            <circle cx={scaleX(g.z)} cy={cy / 1.7} r={r} fill={colors[g.atom] ?? '#8695a8'} />
            <text x={scaleX(g.z)} y={cy / 1.7 + r + 13} textAnchor="middle" className="tnum" fontSize={9} fill="#5c6a7d">{g.atom}</text>
          </g>
        )
      })}
    </svg>
  )
}

function Molecule3D({ candidate, size = 240 }: { candidate: Candidate; size?: number }) {
  const [rot, setRot] = useState({ x: -0.4, y: 0.5 })
  const drag = useRef<{ x: number; y: number } | null>(null)
  useEffect(() => { setRot({ x: -0.4, y: 0.5 }) }, [candidate.id])
  const centroid = candidate.geometry.reduce((a, g) => ({ x: a.x + g.x, y: a.y + g.y, z: a.z + g.z }), { x: 0, y: 0, z: 0 })
  const c = { x: centroid.x / candidate.geometry.length, y: centroid.y / candidate.geometry.length, z: centroid.z / candidate.geometry.length }
  const extent = Math.max(...candidate.geometry.map((g) => Math.hypot(g.x - c.x, g.y - c.y, g.z - c.z))) || 1
  const scale = (size * 0.32) / extent
  const project = (g: { x: number; y: number; z: number }) => {
    let px = g.x - c.x, py = g.y - c.y, pz = g.z - c.z
    const cosY = Math.cos(rot.y), sinY = Math.sin(rot.y)
    ;[px, pz] = [px * cosY + pz * sinY, -px * sinY + pz * cosY]
    const cosX = Math.cos(rot.x), sinX = Math.sin(rot.x)
    ;[py, pz] = [py * cosX - pz * sinX, py * sinX + pz * cosX]
    return { sx: size / 2 + px * scale, sy: size / 2 + py * scale, depth: pz }
  }
  const atoms = candidate.geometry.map((g, i) => ({ ...project(g), atom: g.atom, i })).sort((a, b) => a.depth - b.depth)

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="cursor-grab select-none"
      onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId) }}
      onPointerMove={(e) => {
        if (!drag.current) return
        setRot((r) => ({ x: r.x + (e.clientY - drag.current!.y) * 0.01, y: r.y + (e.clientX - drag.current!.x) * 0.01 }))
        drag.current = { x: e.clientX, y: e.clientY }
      }}
      onPointerUp={() => (drag.current = null)}
    >
      {candidate.geometry.slice(0, -1).map((_, i) => {
        const a = project(candidate.geometry[i]), b = project(candidate.geometry[i + 1])
        return <line key={`b${i}`} x1={a.sx} y1={a.sy} x2={b.sx} y2={b.sy} stroke="#3a4657" strokeWidth={5} strokeLinecap="round" />
      })}
      {atoms.map((a) => {
        const style = { H: { color: '#c7d2df', radius: 0.32 }, Li: { color: '#9f7bff', radius: 0.55 }, Be: { color: '#f5b74a', radius: 0.5 } }[a.atom] ?? { color: '#8695a8', radius: 0.4 }
        const r = style.radius * scale, shade = 0.55 + 0.45 * ((a.depth / extent + 1) / 2)
        return (
          <g key={a.i}>
            <circle cx={a.sx} cy={a.sy} r={r} fill={style.color} opacity={shade} />
            <circle cx={a.sx - r * 0.3} cy={a.sy - r * 0.3} r={r * 0.35} fill="#ffffff" opacity={0.25 * shade} />
            <text x={a.sx} y={a.sy + 3.5} textAnchor="middle" className="tnum" fontSize={r * 0.7} fill="#05070a" fontWeight={700}>{a.atom}</text>
          </g>
        )
      })}
    </svg>
  )
}

function MiniField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <span className="tnum text-[10px] uppercase tracking-[0.12em] text-fog">{label}</span>
      <span className="tnum text-[12.5px] text-chalk">{value}</span>
    </div>
  )
}

function MaterialSelection({ candidates, selectedId, onSelect, onNext }: { candidates: Candidate[], selectedId: string | null, onSelect: (id: string) => void, onNext: () => void }) {
  const selected = candidates.find((c) => c.id === selectedId)
  return (
    <div>
      <PageHead index={1} title="Select a candidate material" sub="Choose a supported molecular system to submit through the computational screening pipeline." />
      <div className="grid gap-3 md:grid-cols-3">
        {candidates.map((c) => (
          <button key={c.id} onClick={() => onSelect(c.id)} className={`group flex flex-col items-start border p-5 text-left transition-colors ${c.id === selectedId ? 'border-quantum bg-panel' : 'border-line bg-panel hover:border-line-2'}`}>
            <div className="flex w-full items-center justify-between">
              <span className="tnum text-[10px] uppercase tracking-[0.16em] text-fog">{c.tag}</span>
              {c.id === selectedId && <span className="tnum text-[10px] uppercase tracking-[0.16em] text-quantum">● Selected</span>}
            </div>
            <div className="mt-3 flex w-full items-end justify-between">
              <span className="tnum text-[34px] font-bold leading-none text-chalk">{c.formula}</span>
              <MoleculeGlyph candidate={c} size={96} />
            </div>
            <div className="mt-1 text-[13px] text-mist">{c.name}</div>
            <div className="mt-4 grid w-full grid-cols-2 gap-x-4 gap-y-1.5 border-t border-line pt-3">
              <MiniField label="Electrons" value={String(c.electrons)} />
              <MiniField label="Qubits" value={String(c.qubits)} />
              <MiniField label="Bond" value={c.bond} />
              <MiniField label="Ref (Ha)" value={c.reference.toFixed(3)} />
            </div>
          </button>
        ))}
      </div>
      {selected && (
        <Panel className="mt-6 p-6">
          <div className="grid gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <Label>Candidate profile</Label>
              <h2 className="tnum mt-2 text-xl font-semibold text-chalk">{selected.name} · {selected.formula}</h2>
              <p className="mt-2 max-w-[58ch] text-[13.5px] leading-relaxed text-mist">{selected.blurb}</p>
            </div>
            <div className="flex flex-col items-center justify-center border-line pl-0 md:border-l md:pl-6">
              <div className="border border-line bg-panel-2"><Molecule3D candidate={selected} size={200} /></div>
            </div>
          </div>
          <button onClick={onNext} className="mt-6 border border-quantum px-5 py-2.5 text-[12px] font-semibold text-quantum hover:bg-quantum hover:text-ink uppercase tracking-[0.14em]">Configure simulation →</button>
        </Panel>
      )}
    </div>
  )
}

function Configure({ candidate, config, setConfig, onRun, canRun }: { candidate: Candidate | null, config: Config, setConfig: (c: Config) => void, onRun: () => void, canRun: boolean }) {
  if (!candidate) return <div><PageHead index={2} title="Configure" sub="Select a candidate." /></div>
  return (
    <div>
      <PageHead index={2} title="Configure the simulation" sub="Set the variational ansatz, classical optimizer, and execution backend." />
      <div className="grid gap-3 md:grid-cols-2">
        <Panel className="p-5">
          <Label>Ansatz</Label>
          <div className="mt-3 flex gap-2">
            {ANSATZE.map((o) => (
              <button key={o} onClick={() => setConfig({ ...config, ansatz: o })} className={`tnum border px-3.5 py-2 text-[12px] ${o === config.ansatz ? 'border-quantum text-quantum bg-quantum/10' : 'border-line-2 text-mist'}`}>{o}</button>
            ))}
          </div>
        </Panel>
        <Panel className="p-5">
          <Label>Optimizer</Label>
          <div className="mt-3 flex gap-2">
            {OPTIMIZERS.map((o) => (
              <button key={o} onClick={() => setConfig({ ...config, optimizer: o })} className={`tnum border px-3.5 py-2 text-[12px] ${o === config.optimizer ? 'border-quantum text-quantum bg-quantum/10' : 'border-line-2 text-mist'}`}>{o}</button>
            ))}
          </div>
        </Panel>
        <Panel className="p-5">
          <Label>Iteration limit</Label>
          <div className="mt-4 flex gap-4">
            <input type="range" min={8} max={60} value={config.iterations} onChange={(e) => setConfig({ ...config, iterations: Number(e.target.value) })} className="flex-1 accent-quantum" />
            <span className="tnum w-10 text-right text-[18px] text-quantum">{config.iterations}</span>
          </div>
        </Panel>
      </div>
      <Panel className="mt-4 flex justify-between gap-4 p-5">
        <span className="tnum text-[12.5px] text-mist">{candidate.qubits} qubits · {config.ansatz} · {config.optimizer}</span>
        <button onClick={onRun} disabled={!canRun} className="border border-quantum bg-quantum px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink disabled:opacity-40">Run simulation →</button>
      </Panel>
    </div>
  )
}

function Execution({ status, stageIndex, liveCurve, candidate, failure }: { status: RunStatus, stageIndex: number, liveCurve: IterPoint[], candidate: Candidate | null, failure: Failure | null }) {
  const failed = status === 'failed'
  return (
    <div>
      <PageHead index={3} title="Simulation execution" sub="The backend prepares the problem and runs the hybrid loop." />
      {status !== 'idle' && (
        <div className="grid gap-3 lg:grid-cols-[1fr_1fr]">
          <Panel className="p-5">
            <Label>Processing stages</Label>
            <ol className="mt-4 space-y-0">
              {STAGES.map((s, i) => (
                <li key={s.key} className="flex items-center gap-3 border-b border-line py-2.5 last:border-0">
                  <span className={`tnum flex h-5 w-5 items-center justify-center text-[10px] ${failed && i === stageIndex ? 'text-rose' : i < stageIndex || (status !== 'running' && !failed) ? 'text-quantum' : status === 'running' && i === stageIndex ? 'text-quantum animate-pulse' : 'text-line-2'}`}>
                    {failed && i === stageIndex ? '✕' : i < stageIndex || (status !== 'running' && !failed) ? '✓' : status === 'running' && i === stageIndex ? '▶' : '○'}
                  </span>
                  <div className="flex-1 text-[13px] text-chalk">{s.label}</div>
                  <span className="tnum text-[10px] uppercase tracking-[0.12em] text-fog">{s.detail}</span>
                </li>
              ))}
            </ol>
          </Panel>
          {failed && failure ? (
            <Panel className="border-rose/40 bg-rose/5 p-5">
              <span className="tnum text-[10px] uppercase text-rose">{failure.title}</span>
              <dl className="mt-5 space-y-3.5"><Diag term="Reason" value={failure.reason} /></dl>
            </Panel>
          ) : (
            <Panel className="p-5">
              <Label>Live convergence</Label>
              <div className="mt-4 h-[220px]"><ConvergenceChart data={liveCurve} reference={candidate?.reference} compact /></div>
            </Panel>
          )}
        </div>
      )}
    </div>
  )
}

function Diag({ term, value }: { term: string; value: string }) {
  return <div><dt className="tnum text-[10px] uppercase text-fog">{term}</dt><dd className="mt-1 text-[13px] text-mist">{value}</dd></div>
}

function ConvergenceChart({ data, reference, compact = false }: { data: IterPoint[], reference?: number, compact?: boolean }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={data} margin={{ top: 8, right: 12, bottom: 4, left: 4 }}>
        <XAxis dataKey="iter" stroke="#273140" tick={{ fill: '#5c6a7d', fontSize: 10 }} tickLine={false} />
        <YAxis stroke="#273140" tick={{ fill: '#5c6a7d', fontSize: 10 }} tickLine={false} width={54} domain={['auto', 'auto']} tickFormatter={(v) => v.toFixed(2)} />
        {reference !== undefined && <ReferenceLine y={reference} stroke="#9f7bff" strokeDasharray="4 4" />}
        <Line type="monotone" dataKey="energy" stroke="#46f5c2" strokeWidth={1.75} dot={false} isAnimationActive={false} />
      </ComposedChart>
    </ResponsiveContainer>
  )
}

function QuantumPipeline({ candidate, config }: { candidate: Candidate | null, config: Config }) {
  return <div><PageHead index={4} title="Quantum processing pipeline" sub="How the selected candidate becomes a quantum-computable problem." /></div>
}

function Results({ result, candidate, onCompare }: { result: Result | null, candidate: Candidate | null, onCompare: () => void }) {
  if (!result || !candidate) return <div><PageHead index={5} title="Results" sub="Run a simulation to view the ground-state energy estimate." /></div>
  return (
    <div>
      <PageHead index={5} title={`Results — ${candidate.formula}`} sub="The VQE estimate of the electronic ground-state energy." />
      <div className="grid gap-3 sm:grid-cols-4">
        <Stat label="Energy" value={result.finalEnergy.toFixed(4)} unit="Ha" accent />
        <Stat label="Reference" value={result.reference.toFixed(4)} unit="Ha" />
        <Stat label="Iterations" value={String(result.iterations)} />
        <Stat label="Qubits" value={String(result.qubits)} />
      </div>
      <Panel className="mt-3 p-5 h-[300px]"><ConvergenceChart data={result.curve} reference={result.reference} /></Panel>
      <button onClick={onCompare} className="mt-4 border border-quantum px-6 py-3 text-[12px] font-semibold text-quantum hover:bg-quantum hover:text-ink uppercase tracking-[0.14em]">Add to comparison →</button>
    </div>
  )
}

function Comparison({ comparison, onReset }: { comparison: any[], onReset: () => void }) {
  return (
    <div>
      <PageHead index={6} title="Candidate comparison" sub="Compare computed ground-state energies." />
      <Panel className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="tnum text-[10px] uppercase text-fog">
              <th className="border-b border-line px-4 py-3 text-left">Candidate</th>
              <th className="border-b border-line px-4 py-3 text-right">Energy</th>
              <th className="border-b border-line px-4 py-3 text-right">Reference</th>
              <th className="border-b border-line px-4 py-3 text-right">Error (mHa)</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map((r) => (
              <tr key={r.candidateId} className="tnum text-[13px] hover:bg-panel-2">
                <td className="border-b border-line px-4 py-3.5">{r.formula}</td>
                <td className="border-b border-line px-4 py-3.5 text-right text-quantum">{r.finalEnergy.toFixed(4)}</td>
                <td className="border-b border-line px-4 py-3.5 text-right text-mist">{r.reference.toFixed(4)}</td>
                <td className="border-b border-line px-4 py-3.5 text-right text-mist">{r.error_mHa} mHa</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  )
}

function Interpretation({ simulationId, result, candidate }: { simulationId: string | null, result: Result | null, candidate: Candidate | null }) {
  const [thread, setThread] = useState<any[]>([])
  const [input, setInput] = useState('')

  // Fetch the explanation from the AI endpoint
  async function ask(q: string) {
    if (!q.trim() || !simulationId) return
    try {
      const res = await fetch(`${API_BASE}/ai/explain`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ simulation_id: simulationId, question: q })
      })
      const data = await res.json()
      setThread((prev) => [...prev, { q, a: data.answer, cites: data.sources }])
      setInput('')
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div>
      <PageHead index={7} title="Scientific interpretation" sub="What the result means — and what it does not mean." />
      {result && candidate && (
        <Panel className="mt-3 p-6">
          <Label>Ask the assistant</Label>
          <div className="mt-4 space-y-4">
            {thread.map((m, i) => (
              <div key={i}>
                <div className="flex justify-end"><span className="border border-line-2 bg-panel-2 px-3 py-2 text-[12.5px] text-chalk">{m.q}</span></div>
                <div className="mt-2 flex gap-2.5">
                  <span className="mt-0.5 text-quantum"><QubitMark /></span>
                  <div className="border-l border-quantum-dim pl-3">
                    <p className="text-[13px] text-mist">{m.a}</p>
                    <div className="mt-2 flex gap-1.5">
                      {m.cites.map((cn: string) => <span key={cn} className="tnum border border-line-2 px-2 py-0.5 text-[10px] text-violet">{cn}</span>)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); ask(input) }}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about this result..." className="flex-1 border border-line-2 bg-panel-2 px-3 py-2.5 text-[13px] text-chalk outline-none" />
            <button type="submit" className="border border-quantum bg-quantum px-5 py-2.5 text-[12px] font-semibold text-ink">Ask</button>
          </form>
        </Panel>
      )}
    </div>
  )
}

function QubitMark() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <rect x="0.5" y="0.5" width="29" height="29" stroke="#273140" />
      <ellipse cx="15" cy="15" rx="11" ry="4.5" stroke="#46f5c2" strokeWidth="1.1" opacity="0.7" />
      <ellipse cx="15" cy="15" rx="11" ry="4.5" stroke="#9f7bff" strokeWidth="1.1" opacity="0.7" transform="rotate(60 15 15)" />
      <ellipse cx="15" cy="15" rx="11" ry="4.5" stroke="#46f5c2" strokeWidth="1.1" opacity="0.5" transform="rotate(120 15 15)" />
      <circle cx="15" cy="15" r="2.4" fill="#46f5c2" />
    </svg>
  )
}