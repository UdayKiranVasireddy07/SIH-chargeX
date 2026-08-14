Project Design Requirements Document (PRD)
Quantum-Assisted Battery Material Discovery & Evaluation Platform
Document Status: Draft v1.0
Basis: Uploaded pdr_practice.docx and the project direction we have now locked
Classification: Hackathon MVP + extensible research prototype
________________________________________
1. Product Overview
1.1 Product Name
Working Name: Quantum-Assisted Battery Material Discovery & Evaluation Platform
Status: Working title — final branding/name TBD.
________________________________________
1.2 Product Definition
The proposed system is a computational battery-material discovery and evaluation platform that combines:
•	AI/ML-based candidate screening 
•	classical computational chemistry 
•	quantum-chemistry simulation 
•	Variational Quantum Eigensolver (VQE) 
•	candidate comparison 
•	scientific visualization 
•	optional GenAI/RAG-based explanation 
The platform is designed to reduce the number of candidates that require expensive physical experimentation by performing computational investigation first.
The central concept established in the source document is:
AI/ML → candidate selection → classical screening → quantum chemistry → candidate evaluation → laboratory validation. 
The system therefore acts as a decision-support and computational screening platform, not as a physical battery manufacturing system.
________________________________________
2. Vision
2.1 Vision Statement
Enable researchers to investigate promising battery-material candidates computationally before committing resources to physical laboratory synthesis and testing.
The long-term vision is to create a computational pipeline in which increasingly sophisticated AI, classical chemistry, and quantum-computing techniques can work together to reduce the cost and time associated with materials discovery.
________________________________________
3. Problem Statement
3.1 Core Problem
Discovering and validating new battery materials requires exploring a very large chemical/material search space.
Traditionally, promising materials eventually need to undergo physical synthesis and laboratory testing. Exploring large numbers of candidates experimentally can require significant:
•	time 
•	material 
•	laboratory resources 
•	specialized expertise 
•	experimental effort 
The source discussion identifies computational screening as a way to reduce this search space before physical experimentation. 
________________________________________
3.2 Computational Challenge
At the microscopic level, material behavior is governed by quantum-mechanical interactions involving atoms and electrons.
The electronic structure problem can become computationally difficult as system complexity increases.
Classical computational chemistry already provides powerful approaches for these problems. Therefore, this project does not assume that classical computers cannot calculate molecular energies.
Instead, the project's motivation is to investigate how quantum computing can complement classical computational chemistry for selected quantum-chemical problems. 
________________________________________
3.3 Current Discovery Bottleneck
The problem can therefore be represented as:
Large Material Search Space
          ↓
Many Possible Candidates
          ↓
Expensive Computational Analysis
          ↓
Physical Synthesis & Testing
          ↓
Time + Cost + Experimental Effort
The proposed platform introduces computational filtering before laboratory validation:
Large Candidate Space
          ↓
AI / ML Screening
          ↓
Classical Screening
          ↓
Quantum-Chemical Evaluation
          ↓
Candidate Comparison
          ↓
Targeted Laboratory Validation
________________________________________
4. Why This Problem Matters
The project's motivation comes from the broader need for improved battery materials, particularly in applications such as electric vehicles and next-generation energy storage.
The earlier project discussion identified areas including:
•	lithium-ion batteries 
•	sodium-ion alternatives 
•	solid-state batteries 
•	thermal stability 
•	advanced EV battery materials 
However, the exact final battery chemistry is not yet established in the source material.
Therefore:
Battery chemistry/domain specialization: TBD — Requires Project Decision.
The platform architecture will remain chemistry-agnostic enough to support future expansion.
________________________________________
5. Proposed Solution
5.1 Solution Summary
The platform provides an end-to-end computational workflow:
User
 ↓
Research Objective
 ↓
Candidate Materials
 ↓
AI / ML Screening
 ↓
Classical Screening
 ↓
Promising Candidates
 ↓
Quantum Chemistry
 ↓
Hamiltonian Construction
 ↓
Jordan-Wigner Mapping
 ↓
Qubit Hamiltonian
 ↓
Ansatz
 ↓
VQE
 ↓
Ground-State Energy
 ↓
Candidate Comparison
 ↓
Scientific Interpretation
 ↓
Researcher Decision
 ↓
Laboratory Validation
The source explicitly develops this chain from candidate generation through laboratory validation. 
________________________________________
6. Product Objective
The primary objective of the MVP is:
Demonstrate an end-to-end computational workflow in which a selected molecular/material candidate is transformed into a quantum-chemical problem, evaluated using VQE, and presented through an interactive dashboard with scientifically defensible results.
The MVP should demonstrate the complete technical chain rather than attempting industrial-scale battery discovery.
The source explicitly recommends a realistic MVP based on tractable systems rather than arbitrary large battery materials. 
________________________________________
7. Product Goals
G1 — Computational Candidate Evaluation
Allow users to select supported candidate materials/molecular systems and initiate computational evaluation.
________________________________________
G2 — Quantum Chemistry Demonstration
Demonstrate the complete transformation:
Molecular Structure
       ↓
Electronic Structure
       ↓
Hamiltonian
       ↓
Fermionic Representation
       ↓
Jordan-Wigner
       ↓
Qubit Hamiltonian
       ↓
VQE
________________________________________
G3 — VQE Execution
Implement the hybrid VQE loop:
Initial Parameters
       ↓
Ansatz
       ↓
Quantum Evaluation
       ↓
Expectation Value
       ↓
Energy
       ↓
Classical Optimizer
       ↓
Updated Parameters
       ↺
until a convergence criterion or iteration limit is reached. 
________________________________________
G4 — Scientific Transparency
Do not hide the computational process behind a single result.
The platform should allow users to understand:
•	what candidate was selected 
•	how the problem was represented 
•	how many qubits were required 
•	what ansatz was used 
•	what optimizer was used 
•	how the energy evolved 
•	whether convergence was achieved 
•	what the final energy represents 
________________________________________
G5 — Candidate Comparison
Allow multiple supported candidates to be evaluated and compared using actual computational outputs.
The source explicitly requires candidate comparison without inventing artificial scores. 
________________________________________
G6 — Research Decision Support
Provide computational evidence that can help researchers decide which candidates deserve further investigation.
The platform should not claim that its computational output replaces physical validation.
________________________________________
8. Non-Goals
The following are explicitly outside the scope of the core MVP.
NG1 — Physical Battery Manufacturing
The platform will not manufacture batteries.
________________________________________
NG2 — Physical Chemical Synthesis
The system will not mix chemicals or physically synthesize materials.
________________________________________
NG3 — Automatic Discovery of Every Possible Battery
The system will not search the entire chemical universe.
________________________________________
NG4 — Direct Battery Formula Generation by VQE
VQE will not directly output a finished battery formula.
________________________________________
NG5 — Replacing Laboratory Experiments
Computational results will not eliminate the need for experimental validation.
________________________________________
NG6 — Claiming Universal Quantum Advantage
The system will not claim that quantum computing is automatically better than classical computing for every chemistry problem.
________________________________________
NG7 — Industrial-Scale Quantum Battery Simulation
The hackathon MVP will not pretend to simulate arbitrary large-scale commercial battery materials on current quantum hardware.
These boundaries are explicitly established in the source material. 
________________________________________
9. Target Users
Based strictly on the project discussion, the primary intended user is:
Primary User — Researcher / Material Scientist
A user interested in:
•	battery materials 
•	computational chemistry 
•	candidate evaluation 
•	quantum chemistry 
•	materials discovery 
The platform is intended to make complex computational workflows accessible through a visual interface rather than requiring the user to manually construct quantum operators.
The exact target-user/persona specification remains:
TBD — Requires Project Decision
________________________________________
10. Core User Problem
The user should not need to manually understand or construct the entire quantum-computing pipeline.
Instead of requiring the user to provide:
Hamiltonian
Pauli operators
Qubit mapping
Ansatz parameters
Quantum circuit
the system should allow the user to operate at the candidate/material level.
The system internally performs:
Candidate
 ↓
Structure
 ↓
Chemistry preprocessing
 ↓
Hamiltonian
 ↓
Mapping
 ↓
Qubit representation
 ↓
VQE
This separation between user input and backend-generated quantum information is explicitly established in the source. 
________________________________________
11. Core User Journey
Step 1 — Open Platform
The user enters the battery-material computational discovery dashboard.
________________________________________
Step 2 — Select Candidate
The user selects a supported candidate.
For the hackathon proof of concept, the source discusses simple molecular systems such as:
•	H₂ 
•	LiH 
as tractable demonstration candidates. 
________________________________________
Step 3 — Configure Simulation
The user can configure supported simulation parameters such as:
•	ansatz 
•	optimizer 
•	iteration limit 
•	simulator/backend 
•	noise option 
These controls were specifically discussed in the project design. 
________________________________________
Step 4 — Run Simulation
The user clicks:
Run Simulation
The frontend sends the selected configuration to the backend.
________________________________________
Step 5 — Chemistry Processing
The backend prepares the quantum-chemical problem.
Conceptually:
Candidate
 ↓
Molecular Structure
 ↓
Atomic Coordinates
 ↓
Electronic Structure
 ↓
Molecular Integrals
 ↓
Hamiltonian
________________________________________
Step 6 — Quantum Mapping
The Hamiltonian is represented using fermionic operators and mapped into a qubit representation using Jordan-Wigner.
Fermionic Hamiltonian
        ↓
Jordan-Wigner
        ↓
Qubit Hamiltonian
________________________________________
Step 7 — VQE
The system constructs the selected ansatz and begins the hybrid quantum-classical optimization loop.
Ansatz
 ↓
Quantum Evaluation
 ↓
Measurement
 ↓
Expectation Value
 ↓
Energy
 ↓
Classical Optimizer
 ↓
New Parameters
 ↓
Repeat
________________________________________
Step 8 — Convergence
The system stops when the defined convergence condition or iteration limit is reached.
________________________________________
Step 9 — Results
The system returns:
•	ground-state energy estimate 
•	convergence information 
•	iteration count 
•	qubit count 
•	simulation status 
These are the core outputs established in the source. 
________________________________________
Step 10 — Comparison
The user can compare candidates and, where available, compare the VQE result against a classical reference calculation.
________________________________________
Step 11 — Interpretation
The platform explains what the result means scientifically—and importantly, what it does not mean.
________________________________________
Step 12 — Research Decision
The researcher can determine whether the candidate deserves more computational investigation or eventual physical laboratory validation.
________________________________________
12. Core Value Proposition
The platform's value proposition is:
Move computational evidence earlier in the battery-material discovery process so that researchers can prioritize promising candidates before committing to physical experimentation.
The system therefore does not promise:
“We discovered a commercially viable battery.”
Instead, it provides:
“Here is computational evidence about a candidate that can help determine whether further investigation is worthwhile.”
This distinction is fundamental to maintaining scientific credibility.
________________________________________
13. Success Criteria
The MVP will be considered successful if it can demonstrate the following complete chain:
Input
A supported candidate is selected.
Processing
Candidate
 ↓
Chemistry preprocessing
 ↓
Hamiltonian
 ↓
Fermionic representation
 ↓
Jordan-Wigner
 ↓
Qubit Hamiltonian
 ↓
Ansatz
 ↓
VQE
 ↓
Optimization
Output
Ground-State Energy
+
Convergence
+
Iterations
+
Qubit Count
+
Simulation Status
Visualization
The dashboard successfully visualizes the computational process and results.
Comparison
At least two supported candidates can be compared where the implementation supports them.
Scientific Interpretation
The platform correctly explains the meaning and limitations of the calculated energy.
Demonstration
A judge can understand:
Problem → Solution → AI role → Classical role → Quantum role → Result → Impact
without requiring prior quantum-computing expertise.
________________________________________
14. Scientific Accuracy Requirements
These are mandatory product requirements, not optional documentation.
SAR-01
The platform must not describe the system as a physical quantum battery.
SAR-02
The platform must not claim that VQE creates battery formulas.
SAR-03
The platform must not claim that Jordan-Wigner converts physical electrons into physical qubits.
SAR-04
The platform must not claim that ground-state energy alone determines battery performance.
SAR-05
The platform must not claim that quantum computing eliminates laboratory validation.
SAR-06
The platform must clearly distinguish classical computational chemistry from quantum computational chemistry.
SAR-07
Candidate comparison must use actual computational metrics rather than fabricated scores.
These requirements follow the scientific-accuracy constraints explicitly established in the source. 
________________________________________
15. Product Boundary
The system's boundary is therefore:
┌─────────────────────────────────────────────┐
│                 OUR SYSTEM                  │
│                                             │
│ Candidate Selection                         │
│       ↓                                     │
│ AI/ML Screening                             │
│       ↓                                     │
│ Classical Chemistry                        │
│       ↓                                     │
│ Quantum Chemistry                           │
│       ↓                                     │
│ VQE                                         │
│       ↓                                     │
│ Computational Results                      │
│       ↓                                     │
│ Candidate Comparison                        │
│       ↓                                     │
│ Scientific Explanation                     │
└─────────────────────┬───────────────────────┘
                      │
                      ▼
             Researcher Decision
                      │
                      ▼
        ┌──────────────────────────┐
        │ OUTSIDE MVP BOUNDARY     │
        │                          │
        │ Physical Synthesis       │
        │ Laboratory Testing       │
        │ Battery Manufacturing   │
        │ Commercial Validation   │
        └──────────────────────────┘
The source explicitly places physical synthesis and testing after computational evaluation. 
________________________________________
16. Status of Major Product Decisions
Decision	Status
Quantum-assisted material discovery concept	CONFIRMED
AI/ML → screening → quantum → validation architecture	CONFIRMED
VQE as core quantum algorithm	CONFIRMED
Jordan-Wigner mapping	CONFIRMED
Ground-state energy as primary quantum output	CONFIRMED
Convergence visualization	CONFIRMED
Candidate comparison	CONFIRMED
Dashboard	CONFIRMED
Small tractable systems for MVP	CONFIRMED
H₂ / LiH proof-of-concept examples	DISCUSSED / MVP EXAMPLES
AI candidate generation	DISCUSSED / PROPOSED
RAG	OPTIONAL
GenAI explanation	OPTIONAL / PROPOSED
Exact battery chemistry	TBD
Exact final candidate dataset	TBD
Final frontend framework	TBD
Final backend framework	TBD
Final deployment platform	TBD
Physical laboratory integration	FUTURE
This status separation follows the source document's requirement to distinguish what was established from what was merely proposed. 
PRD — Phase 2: Detailed Product & System Requirements
Continuing from the locked Phase 1 baseline. We are not changing the project flow.
The requirements below are derived from the project discussion in the uploaded document. Where the document only discusses an idea rather than finalizing it, I will mark it accordingly. 
________________________________________
17. Functional Requirements
The platform shall provide an end-to-end workflow from candidate selection through quantum evaluation and result interpretation.
FR-001 — Candidate Selection
Priority: P0 — Core MVP
The system shall allow the user to select a supported candidate/material/molecular system for computational evaluation.
User sees
•	Candidate name 
•	Chemical formula 
•	Structure/geometry information where available 
•	Candidate description 
•	Available simulation configuration 
For the MVP, small tractable systems such as H₂ and LiH may be used as proof-of-concept candidates. 
________________________________________
18. Candidate Management Requirements
FR-002 — Candidate Metadata
Each candidate should have associated information such as:
Candidate ID
Candidate Name
Chemical Formula
Structure
Geometry
Candidate Type
Source
Description
Availability Status
Simulation Compatibility
Status: Proposed implementation based on the candidate-management concept.
________________________________________
FR-003 — Candidate Compatibility
The system shall determine whether a selected candidate is supported by the current computational pipeline.
If unsupported, the system must not attempt an invalid simulation.
Example:
Candidate
   ↓
Compatibility Check
   ├── Supported → Continue
   └── Unsupported → Explain limitation
Priority: P0
________________________________________
19. User Input Requirements
FR-004 — High-Level User Input
The system shall keep the user interaction at the candidate/material level.
The user should not manually provide:
•	Hamiltonian 
•	fermionic operators 
•	Pauli operators 
•	Jordan-Wigner mapping 
•	quantum circuit 
•	qubit Hamiltonian 
unless an advanced/debug interface is intentionally added later.
The source explicitly establishes the distinction between user input and backend-generated quantum information. 
________________________________________
FR-005 — Simulation Configuration
The user shall be able to configure supported simulation parameters.
Potential controls discussed in the source include:
•	ansatz 
•	classical optimizer 
•	iteration limit 
•	simulator/backend 
•	noise option 
Priority
P0: Required configuration needed to execute the MVP.
P1: Additional configuration options.
________________________________________
20. Simulation Requirements
FR-006 — Run Simulation
The system shall provide a prominent:
Run Simulation
action.
When activated:
Frontend
   ↓
API Request
   ↓
Backend
   ↓
Simulation Pipeline
The frontend must not directly execute the chemistry/quantum workflow.
________________________________________
21. FR-007 — Simulation Job Lifecycle
Every simulation should have a state.
Minimum states:
QUEUED
   ↓
PREPARING
   ↓
CHEMISTRY_PROCESSING
   ↓
HAMILTONIAN_GENERATION
   ↓
QUBIT_MAPPING
   ↓
VQE_RUNNING
   ↓
CONVERGED
   ↓
COMPLETED
Failure path:
ANY STATE
   ↓
FAILED
Priority: P0
________________________________________
22. FR-008 — Chemistry Preprocessing
The backend shall prepare the selected molecular/chemical problem before quantum execution.
The conceptual workflow is:
Candidate
 ↓
Molecular Structure
 ↓
Atomic Coordinates
 ↓
Electronic Structure
 ↓
Molecular Integrals
The source specifically identifies PySCF/chemistry-driver processing in the proposed architecture. 
Status: Chemistry preprocessing is CONFIRMED conceptually.
Exact implementation library: TBD until technology selection.
________________________________________
23. FR-009 — Hamiltonian Construction
The system shall construct the appropriate electronic Hamiltonian for the defined computational problem.
The Hamiltonian represents the quantum-mechanical problem that will subsequently be mapped into a qubit representation.
The PRD must explicitly account for:
•	one-electron contributions 
•	two-electron contributions 
•	electron-electron interaction 
The source specifically requires electron-electron interactions not to be skipped. 
________________________________________
24. FR-010 — Fermionic Representation
The electronic Hamiltonian shall be represented using the appropriate fermionic operators before qubit mapping.
Conceptually:
Electronic Hamiltonian
        ↓
Fermionic representation
        ↓
Jordan-Wigner
This step is part of the locked scientific pipeline. 
________________________________________
25. FR-011 — Jordan-Wigner Transformation
The system shall support Jordan-Wigner mapping for the supported MVP problem.
Input
Fermionic operators.
Processing
Mathematical transformation.
Output
Qubit/Pauli representation.
Important scientific requirement
The UI/documentation must not describe this as:
“Physical electrons are converted into physical qubits.”
Instead, it should describe Jordan-Wigner as a mathematical mapping from fermionic operators to qubit operators.
This is an explicit scientific-accuracy requirement. 
________________________________________
26. FR-012 — Qubit Hamiltonian
After mapping, the system shall produce the qubit Hamiltonian used by the quantum algorithm.
The system should expose appropriate metadata such as:
•	number of qubits 
•	operator representation 
•	number of terms where useful 
Priority: P0 for qubit count; detailed operator visualization is P1.
________________________________________
27. FR-013 — Ansatz Selection
The system shall support a parameterized quantum circuit/ansatz.
The source discusses options such as:
•	EfficientSU2 
•	UCCSD 
as possible ansatz choices. 
Important
The exact final ansatz selection remains:
TBD — Technology/implementation decision.
For the MVP, we should use the simplest scientifically appropriate ansatz that reliably demonstrates the workflow.
________________________________________
28. FR-014 — Initial Parameterization
The VQE system shall initialize the ansatz parameters.
Conceptually:
Ansatz
+
Initial θ
     ↓
Trial Quantum State
The resulting state is represented conceptually as:
The source explicitly describes this parameterized trial state. 
________________________________________
29. FR-015 — Quantum Evaluation
The quantum simulator/processor shall evaluate the selected parameterized quantum circuit.
The quantum side of the hybrid algorithm is responsible for:
•	preparing the quantum state 
•	evaluating quantum expectation values 
•	providing measurements required for energy estimation 
The classical computer remains responsible for orchestration and optimization. 
________________________________________
30. FR-016 — Expectation Value
The system shall calculate the expectation value associated with the current trial state.
Conceptually:
This provides the current energy estimate used by the VQE optimization loop. 
________________________________________
31. FR-017 — Classical Optimization
The classical optimizer shall update the ansatz parameters based on the calculated energy.
Conceptually:
Energy
  ↓
Optimizer
  ↓
Updated θ
  ↓
Ansatz
  ↓
Quantum Evaluation
The source discusses optimizers such as COBYLA and SPSA as possible choices. 
Exact optimizer:
TBD — Implementation decision.
________________________________________
32. FR-018 — VQE Iterative Loop
The system shall execute:
Initial θ
 ↓
Ansatz
 ↓
Quantum Evaluation
 ↓
Measurement
 ↓
Expectation Value
 ↓
Energy
 ↓
Classical Optimizer
 ↓
New θ
 ↓
Repeat
until either:
1.	convergence is achieved, or 
2.	the configured iteration limit is reached. 
This is the central computational loop of the MVP. 
________________________________________
33. FR-019 — Convergence Detection
The system shall determine whether the VQE process has converged according to the configured criterion.
The result shall indicate:
CONVERGED
or
ITERATION_LIMIT_REACHED
or
FAILED
The source explicitly identifies convergence as a core output. 
________________________________________
34. FR-020 — Ground-State Energy
The system shall return the final estimated minimum energy obtained by VQE.
The result is an estimate of the ground-state energy/minimum eigenvalue for the defined quantum problem. 
Scientific interpretation
The platform shall describe it as:
Estimated ground-state energy of the modeled quantum system.
It must not automatically translate it into:
“Battery quality.”
________________________________________
35. FR-021 — Classical Reference Calculation
Where technically available, the platform should calculate a classical reference value for comparison.
Example:
VQE Result
    vs
Classical Reference
The source specifically discusses comparing the quantum result against an exact classical reference such as NumPyMinimumEigensolver. 
Priority: P1 for the basic MVP; strongly recommended for the hackathon demonstration.
________________________________________
36. FR-022 — Error / Difference Calculation
Where a reference calculation exists, the system should calculate an appropriate difference between:
Quantum/VQE estimate
        and
Reference calculation
This can be displayed as an error/difference metric.
The exact mathematical definition and tolerance:
TBD — Requires implementation decision.
________________________________________
37. FR-023 — Convergence Visualization
The dashboard shall display the energy progression during VQE.
Example:
Energy
  │
  │\
  │ \
  │  \
  │   \__
  │      \___
  │
  └────────────────
       Evaluations
The source specifically proposes a convergence chart with energy on the Y-axis and evaluation count on the X-axis. 
________________________________________
38. FR-024 — Simulation Metrics
The system shall expose at minimum:
Metric	Required
Ground-state energy	P0
Convergence status	P0
Iteration/evaluation count	P0
Qubit count	P0
Convergence graph	P0
Simulation status	P0
Classical reference	P1
Energy difference	P1
These outputs are consistent with the project's defined output model. 
________________________________________
39. Candidate Comparison Requirements
FR-025 — Compare Candidates
The system shall allow users to compare computational results from multiple supported candidates.
Conceptually:
Candidate A
     ↓
Quantum Evaluation
     ↓
Results

Candidate B
     ↓
Quantum Evaluation
     ↓
Results

Candidate C
     ↓
Quantum Evaluation
     ↓
Results

            ↓

      Comparison View
This is explicitly part of the proposed architecture. 
________________________________________
40. FR-026 — No Artificial Ranking
The system shall not create a scientifically unjustified score such as:
Battery Score = 94/100
unless a scientifically defensible methodology is later defined.
Instead, the system should display actual evidence:
Energy
Convergence
Reference Difference
Iterations
Qubits
Other Validated Metrics
The source explicitly prohibits fake scores. 
________________________________________
41. FR-027 — Scientific Interpretation
The platform shall explain:
What the result tells us
Potentially:
•	quantum-system energy 
•	relative energetic information 
•	computational behavior 
•	convergence behavior 
What the result does not tell us
A single ground-state energy does not directly provide:
•	battery capacity 
•	cycle life 
•	charging speed 
•	thermal runaway temperature 
•	complete battery voltage 
•	commercial viability 
These limitations are explicitly required in the source. 
________________________________________
42. AI/ML Requirements
AI/ML is a separate layer from the quantum engine.
The conceptual pipeline is:
Candidate Space
      ↓
AI / ML
      ↓
Candidate Generation / Screening
      ↓
Classical Filtering
      ↓
Quantum Evaluation
The source discusses AI/ML candidate generation and classical screening as mechanisms for reducing a very large candidate space before quantum processing. 
________________________________________
FR-028 — AI Candidate Screening
Status: PROPOSED / EXTENSION
The system may use ML models to filter candidates before expensive quantum evaluation.
________________________________________
FR-029 — Candidate Ranking
Status: PROPOSED
The system may rank candidates using validated computational/material features.
The ranking methodology must be scientifically justified.
________________________________________
FR-030 — Generative AI Candidate Generation
Status: FUTURE / OPTIONAL
Generative models may eventually generate candidate chemical structures.
This is not a requirement for the core quantum MVP.
________________________________________
43. GenAI / RAG Requirements
FR-031 — Scientific Explanation
Status: OPTIONAL
A GenAI component may explain simulation results in natural language.
Example:
“The VQE optimization converged after N evaluations. The final energy represents the estimated ground-state energy of the modeled system.”
________________________________________
FR-032 — RAG
Status: OPTIONAL
RAG may retrieve:
•	scientific papers 
•	material information 
•	relevant computational knowledge 
and provide that information to the language model for grounded explanations.
The source explicitly separates this from the VQE engine. 
________________________________________
44. Dashboard Requirements
The dashboard is a central product component.
The source proposes a seven-page structure. 
Page 1 — Material Selection
Display:
•	research objective 
•	candidate list 
•	candidate information 
•	structure where supported 
•	candidate description 
________________________________________
Page 2 — Simulation Configuration
Display controls for:
•	ansatz 
•	optimizer 
•	iterations 
•	backend/simulator 
•	noise option where implemented 
________________________________________
Page 3 — Simulation Execution
Display:
•	current simulation state 
•	processing stages 
•	progress 
•	errors 
•	execution status 
________________________________________
Page 4 — Quantum Processing
Display the technical pipeline:
Molecule
 ↓
Hamiltonian
 ↓
Fermionic Representation
 ↓
Jordan-Wigner
 ↓
Qubit Hamiltonian
 ↓
Ansatz
 ↓
VQE
________________________________________
Page 5 — Results
Display:
•	ground-state energy 
•	convergence chart 
•	iterations 
•	qubits 
•	status 
•	reference comparison where available 
________________________________________
Page 6 — Candidate Comparison
Display:
•	candidates 
•	calculated metrics 
•	convergence 
•	reference differences 
•	scientifically meaningful comparison information 
________________________________________
Page 7 — AI / Scientific Explanation
Display:
•	result explanation 
•	scientific context 
•	interpretation 
•	limitations 
•	supporting knowledge where RAG is enabled 
________________________________________
45. Error Handling Requirements
The system must not silently fail.
FR-033 — Invalid Candidate
If a candidate cannot be processed:
Candidate Unsupported
Reason
Suggested Action
________________________________________
FR-034 — Chemistry Failure
If preprocessing fails:
Chemistry Processing Failed
Reason
Simulation Not Started
________________________________________
FR-035 — Quantum Execution Failure
If VQE fails:
Quantum Simulation Failed
Stage
Reason
Iteration
Available Diagnostics
________________________________________
FR-036 — Non-Convergence
If the maximum iteration count is reached without convergence:
Status:
Iteration Limit Reached

Final Energy:
XXXX

Convergence:
Not Achieved
The system must not falsely label this as a successful convergence.
________________________________________
46. Non-Functional Requirements
NFR-001 — Scientific Correctness
Results and explanations must not overstate what the simulation proves.
Priority: P0
________________________________________
NFR-002 — Reproducibility
Given identical:
•	candidate 
•	geometry 
•	Hamiltonian configuration 
•	ansatz 
•	optimizer configuration 
•	simulation settings 
the system should be capable of reproducing comparable results within the expected behavior of the selected simulation method.
Priority: P0/P1 depending on implementation.
________________________________________
NFR-003 — Transparency
The system should expose enough intermediate information for users to understand the computational pipeline.
________________________________________
NFR-004 — Usability
A user without deep quantum-computing expertise should be able to:
1.	select candidate 
2.	configure simulation 
3.	run simulation 
4.	understand result 
without manually constructing quantum circuits.
________________________________________
NFR-005 — Performance
The MVP should prioritize:
demonstrable and reliable execution over industrial-scale performance.
We should not optimize prematurely for large-scale quantum workloads.
________________________________________
NFR-006 — Extensibility
The architecture should permit future replacement/extension of:
•	candidate datasets 
•	ML models 
•	chemistry engines 
•	quantum backends 
•	ansatz 
•	optimizers 
•	explanation models 
without rewriting the entire frontend.
________________________________________
47. Security & Reliability
For the hackathon MVP, the security architecture should remain proportionate to the product.
Required
•	API validation 
•	input validation 
•	controlled candidate identifiers 
•	backend exception handling 
•	safe execution of simulation parameters 
•	logging of simulation failures 
Not currently required
•	complex enterprise IAM 
•	multi-tenant authorization 
•	advanced audit infrastructure 
unless later requirements introduce them.
________________________________________
48. Data Requirements
The system will need to maintain at least two conceptual categories of data.
Candidate Data
Candidate
├── ID
├── Name
├── Formula
├── Structure
├── Geometry
├── Metadata
└── Simulation Compatibility
Simulation Data
Simulation
├── Simulation ID
├── Candidate ID
├── Configuration
├── Ansatz
├── Optimizer
├── Iterations
├── Qubit Count
├── Energy
├── Convergence
├── Reference Result
├── Difference
├── Status
└── Timestamp
Exact database technology remains:
TBD.
________________________________________
49. API Requirements
The frontend/backend boundary should remain clean.
Conceptually:
POST /simulation
Starts a simulation.
GET /simulation/{id}
Returns simulation status/results.
GET /candidates
Returns supported candidates.
GET /candidates/{id}
Returns candidate information.
GET /simulation/{id}/convergence
Returns convergence data.
GET /comparison
Returns candidate comparison information.
Note
These endpoint names are proposed API design, not endpoints already implemented in the source.
Status: PROPOSED
________________________________________
50. Core System Requirement Summary
The complete MVP must therefore satisfy this chain:
                 ┌──────────────────┐
                 │     USER         │
                 └────────┬─────────┘
                          ↓
                 Candidate Selection
                          ↓
                 Simulation Config
                          ↓
                    API Request
                          ↓
                 Candidate Validation
                          ↓
                 Chemistry Processing
                          ↓
                Hamiltonian Generation
                          ↓
                Fermionic Representation
                          ↓
                 Jordan-Wigner Mapping
                          ↓
                   Qubit Hamiltonian
                          ↓
                       Ansatz
                          ↓
                  Quantum Evaluation
                          ↓
                     Measurement
                          ↓
                 Expectation Value
                          ↓
                    Energy Estimate
                          ↓
                 Classical Optimizer
                          │
                          └───────┐
                                  ↓
                           Updated Parameters
                                  │
                                  └───────► VQE Loop
                                               ↓
                                          Convergence
                                               ↓
                                      Ground-State Energy
                                               ↓
                                      Reference Comparison
                                               ↓
                                      Candidate Comparison
                                               ↓
                                    Scientific Interpretation
                                               ↓
                                           DASHBOARD
                                               ↓
                                      RESEARCH DECISION
                                               ↓
                                      LAB VALIDATION
This is the functional backbone of the PRD and will remain unchanged as we move into the architecture and implementation sections.
________________________________________
51. Requirement Priority Model
We'll use this consistently throughout the rest of the PRD:
Priority	Meaning
P0	Mandatory for working MVP
P1	Important enhancement
P2	Advanced/future
FUTURE	Outside hackathon MVP
TBD	Requires a project decision
P0 Core
•	Candidate selection 
•	Simulation configuration 
•	Chemistry preprocessing 
•	Hamiltonian 
•	Fermionic representation 
•	Jordan-Wigner 
•	Qubit Hamiltonian 
•	Ansatz 
•	VQE 
•	Optimizer 
•	Convergence 
•	Ground-state energy 
•	Dashboard 
•	Results 
•	Error handling 
P1
•	Classical reference 
•	Energy difference 
•	Advanced candidate comparison 
•	AI/ML screening 
•	Noise simulation 
•	richer scientific visualization 
P2 / Optional
•	GenAI 
•	RAG 
•	generative candidate creation 
•	advanced candidate ranking 
Future
•	large material systems 
•	advanced quantum hardware 
•	large-scale materials discovery 
•	experimental/laboratory integration 
The source itself places advanced material simulation and experimental validation later in the roadmap. 
PRD — Phase 3: Detailed Scientific & Quantum Architecture
We now move into the scientific engine of the platform.
I am keeping the exact pipeline we locked earlier. The purpose of this section is to define what each stage does, why it exists, what enters it, what comes out, and how it connects to the next stage.
One important source-grounding rule: some explanations in the original document were intentionally simplified during the earlier discussion. Where the source itself later corrected those explanations, the corrected interpretation is what we will use in the PRD. For example, classical computational chemistry is explicitly recognized as an existing and important approach; quantum computing is positioned as a complementary tool, not a universal replacement. 
________________________________________
52. Scientific Pipeline Overview
The complete scientific pipeline is:
Candidate Material
       ↓
Molecular / Material Structure
       ↓
Atomic Coordinates
       ↓
Electronic Structure
       ↓
Molecular Integrals
       ↓
Electronic Hamiltonian
       ↓
Fermionic Representation
       ↓
Jordan-Wigner Transformation
       ↓
Qubit Hamiltonian
       ↓
Parameterized Ansatz
       ↓
Quantum Circuit
       ↓
Measurement
       ↓
Expectation Value
       ↓
Energy Estimate
       ↓
Classical Optimizer
       ↓
Updated Parameters
       ↺
     VQE Loop
       ↓
Convergence
       ↓
Ground-State Energy Estimate
       ↓
Post-Processing
       ↓
Candidate Comparison
       ↓
Scientific Interpretation
This is the core scientific workflow established throughout the source document. 
________________________________________
53. Stage 1 — Candidate Material
What is it?
A candidate is the molecular/material system that we want to computationally investigate.
Why do we need it?
Quantum simulation does not generate an arbitrary chemical formula by itself. A defined candidate/problem must be supplied to the computational pipeline. The source explicitly clarified this point during the project discussion. 
Input
For the user-facing MVP:
Candidate ID
Candidate name
Chemical formula
Supported structure/geometry
For example:
H₂
LiH
Processing
The system retrieves the candidate's stored structural information.
Output
A computational representation of the selected candidate.
Next
Molecular structure / geometry preparation.
________________________________________
54. Stage 2 — Molecular / Material Structure
What is it?
A chemical formula alone is not sufficient for a quantum-chemical calculation.
The system needs information about how the atoms are arranged.
The source explicitly describes the molecular geometry as atomic coordinates defining where the atoms are located in space. 
Example
Instead of only:
H₂
the computational system needs something conceptually like:
Atom 1: H → coordinate
Atom 2: H → coordinate
Why do we need it?
Because the electronic problem depends on the physical configuration of the atoms.
Output
Atomic coordinates
+
Molecular geometry
Next
Electronic-structure calculation.
________________________________________
55. Stage 3 — Electronic Structure
What is it?
The system now establishes the electronic problem associated with the defined molecular geometry.
Conceptually:
Atoms
 ↓
Geometry
 ↓
Electrons
 ↓
Orbitals
 ↓
Electronic structure
The source explicitly describes this conceptual progression:
Atoms → Structure → Coordinates → Electrons → Orbitals. 
Why do we need it?
The quantum algorithm ultimately evaluates an electronic-structure problem, not merely a chemical formula.
Output
Information required to construct the electronic Hamiltonian.
________________________________________
56. Stage 4 — Molecular Integrals
What are they?
The chemistry preprocessing stage produces quantities required to construct the electronic Hamiltonian.
The source's architecture explicitly places:
Chemistry preprocessing
       ↓
Molecular integrals
       ↓
Fermionic Hamiltonian
Role
These quantities encode the electronic interactions required by the quantum-chemical model.
Implementation
The source discusses PySCF / chemistry driver as the chemistry-preprocessing layer. 
Status: PySCF is a discussed/proposed implementation, while the chemistry-processing function itself is part of the architecture.
________________________________________
57. Stage 5 — Electronic Hamiltonian
What is the Hamiltonian?
The Hamiltonian is the mathematical representation of the energy of the defined quantum system.
For the electronic problem, it describes the relevant contributions to the system's energy.
Why do we need it?
VQE needs a Hamiltonian whose expectation value can be evaluated.
The overall transformation is:
Physical / chemical problem
        ↓
Mathematical Hamiltonian
        ↓
Quantum-computing representation
________________________________________
58. Hamiltonian Components
The PRD must explicitly recognize the two major electronic contributions discussed in the source:
One-electron terms
These represent contributions associated with individual electrons, including their interactions with the molecular environment/nuclei.
Two-electron terms
These represent electron-electron interactions.
The source specifically requires that electron-electron interaction must not be skipped in the technical explanation. 
Conceptually:
Electronic Hamiltonian
        │
        ├── One-electron contributions
        │
        └── Two-electron / electron-electron contributions
________________________________________
59. Stage 6 — Fermionic Representation
What is it?
Electrons are fermions, so the electronic problem is naturally represented using fermionic operators.
The source identifies:
•	creation operators 
•	annihilation operators 
•	occupation representation 
as part of this stage. 
Conceptually:
Electronic Hamiltonian
        ↓
Fermionic operators
        ↓
Fermionic Hamiltonian
________________________________________
60. Why Fermionic Representation Is Necessary
Quantum hardware and quantum simulators operate using qubit-based representations.
The electronic Hamiltonian, however, naturally comes from fermionic physics.
Therefore we need an intermediate mathematical transformation:
Chemistry
   ↓
Fermionic description
   ↓
Qubit description
This is where the Jordan-Wigner transformation enters.
________________________________________
61. Stage 7 — Jordan-Wigner Transformation
What is it?
Jordan-Wigner is a mathematical mapping that transforms fermionic operators into qubit/Pauli operators.
Fermionic operators
        ↓
Jordan-Wigner
        ↓
Pauli / qubit operators
The source explicitly identifies this transformation. 
________________________________________
62. What Jordan-Wigner Does NOT Mean
The PRD must explicitly prevent this misconception:
❌ Physical electrons are not literally converted into physical qubits.
Instead:
The mathematical representation of the fermionic electronic problem is transformed into a representation that can be expressed using qubit operators.
This is one of the explicit scientific corrections in the source. 
________________________________________
63. Stage 8 — Qubit Hamiltonian
After Jordan-Wigner mapping:
Fermionic Hamiltonian
        ↓
Jordan-Wigner
        ↓
Qubit Hamiltonian
The resulting Hamiltonian is expressed using qubit/Pauli operators.
This is the representation that the quantum algorithm can work with.
________________________________________
System Output
At minimum:
Qubit Hamiltonian
Number of qubits
The qubit count is one of the required dashboard outputs. 
________________________________________
64. Stage 9 — Ansatz
What is an Ansatz?
An ansatz is a parameterized quantum circuit used to prepare a trial quantum state.
Conceptually:
Qubit Hamiltonian
       +
Parameters θ
       ↓
Parameterized Circuit
       ↓
Trial State |ψ(θ)⟩
The source discusses ansatz choices such as EfficientSU2 and UCCSD. 
________________________________________
65. Why Do We Need an Ansatz?
VQE does not simply ask a quantum computer:
“Give me the ground state.”
Instead, it constructs a family of possible states parameterized by θ.
The algorithm then searches for parameters that minimize the energy.
So:
Ansatz
   ↓
Possible trial states
   ↓
VQE searches for
best parameters
________________________________________
66. Stage 10 — State Preparation
The ansatz prepares:
where:
•	= trial quantum state 
•	= adjustable circuit parameters 
The source explicitly describes the parameterized state and its role in VQE. 
________________________________________
67. Stage 11 — Quantum Execution
The parameterized circuit is executed using:
•	a quantum simulator, or 
•	an available quantum processor/backend 
depending on the selected configuration.
For the hackathon MVP, simulation is the practical baseline.
The source discusses noise simulation through Qiskit Aer as an option for mimicking real hardware behavior. 
________________________________________
68. Stage 12 — Measurement
The quantum system does not simply return the complete internal quantum state as a convenient classical number.
Measurements are performed to estimate the quantities required to evaluate the Hamiltonian expectation value.
Conceptually:
Quantum State
     ↓
Measurement
     ↓
Expectation information
________________________________________
69. Stage 13 — Expectation Value
The energy associated with the current trial state is evaluated as:
This is the central quantity used by VQE. 
Interpretation
It answers:
“Given the current parameterized quantum state, what is the estimated energy of the system?”
________________________________________
70. Stage 14 — Classical Optimizer
The calculated energy is passed to a classical optimization algorithm.
The optimizer determines how the parameters should change.
Current θ
   ↓
Quantum evaluation
   ↓
Energy
   ↓
Classical optimizer
   ↓
New θ
The source discusses COBYLA and SPSA as candidate optimizers. 
________________________________________
71. Stage 15 — VQE Loop
Now the central hybrid algorithm begins.
Initial Parameters
        ↓
      Ansatz
        ↓
Quantum Execution
        ↓
    Measurement
        ↓
Expectation Value
        ↓
      Energy
        ↓
Classical Optimizer
        ↓
 Updated Parameters
        │
        └───────────────┐
                        ↓
                      Ansatz
                        ↓
                    Repeat
This is why VQE is called a hybrid quantum-classical algorithm.
Classical computer
Handles:
•	problem preparation 
•	chemistry preprocessing 
•	optimizer 
•	parameter updates 
•	workflow control 
•	result processing 
Quantum processor/simulator
Handles:
•	quantum-state preparation 
•	quantum evaluation 
•	measurements required for expectation values 
This separation is explicitly defined in the source. 
________________________________________
72. Stage 16 — Convergence
The VQE loop continues until an appropriate stopping condition is reached.
Possible conditions:
Energy change sufficiently small
OR
Maximum iterations reached
The source explicitly says the process stops according to a convergence criterion or iteration limit. 
________________________________________
73. Stage 17 — Ground-State Energy
What is it?
The ground state is the lowest-energy state of the defined quantum system.
A useful conceptual analogy from the source is:
The bottom of a valley. 
VQE attempts to find an approximation to that minimum energy.
Therefore:
VQE
 ↓
Minimum estimated energy
 ↓
Ground-state energy estimate
________________________________________
74. Critical Interpretation Rule
The PRD must never say:
“The ground-state energy tells us whether the battery is good.”
Instead:
Ground-state energy is an important quantum-chemical quantity of the modeled system. Its usefulness for battery-material evaluation depends on the specific computational setup and additional properties/calculations.
The source explicitly states that additional calculations are required to connect computational energy results to practical battery properties. 
________________________________________
75. What Ground-State Energy Can Contribute To
Depending on the actual model and calculations, energy calculations may contribute to analysis of:
•	molecular stability 
•	relative energies 
•	reaction energetics 
•	binding energies 
•	reaction pathways 
•	material energetics 
These are the scientifically defensible interpretations identified in the source. 
________________________________________
76. What Ground-State Energy Does NOT Directly Provide
A single ground-state energy does not directly provide:
Property	Directly obtained?
Battery capacity	❌
Cycle life	❌
Charging speed	❌
Thermal runaway temperature	❌
Complete battery voltage	❌
Commercial viability	❌
Ground-state energy	✅
This distinction is mandatory for the project. 
________________________________________
77. Stage 18 — Post-Processing
After VQE completes, the backend converts the raw computational output into structured application data.
Conceptually:
VQE
 ↓
Raw results
 ↓
Post-processing
 ↓
Structured simulation result
The post-processing layer prepares information such as:
Simulation ID
Candidate
Energy
Iterations
Qubits
Convergence
Reference result
Energy difference
Status
________________________________________
78. Stage 19 — Candidate Comparison
Multiple candidates can now be evaluated:
Candidate A
     ↓
Quantum Evaluation
     ↓
Results

Candidate B
     ↓
Quantum Evaluation
     ↓
Results

Candidate C
     ↓
Quantum Evaluation
     ↓
Results
Then:
             ↓

       Comparison Layer
The comparison must use actual scientific metrics, not arbitrary scores. 
________________________________________
79. Candidate Ranking
Candidate ranking is a more advanced stage.
The system may eventually combine:
•	quantum-chemical results 
•	classical calculations 
•	ML predictions 
•	material properties 
•	other validated metrics 
into a candidate-prioritization framework.
However:
The exact ranking methodology is not finalized in the source.
Therefore:
Status: TBD — Requires scientifically justified methodology.
For the first MVP, comparison is safer than claiming an absolute ranking.
________________________________________
80. Classical Computing vs Quantum Computing
This section is critical because it defines the project's justification.
Classical computing can:
•	calculate molecular energies 
•	perform computational chemistry 
•	perform DFT 
•	screen large numbers of candidates 
•	preprocess chemistry 
•	optimize parameters 
The source explicitly acknowledges that classical computational chemistry is already widely used. 
________________________________________
Why investigate quantum computing?
The motivation is the difficulty of accurately representing increasingly complex quantum systems.
The source discusses:
•	electron interactions 
•	increasing system complexity 
•	limitations of approximate methods 
•	computational scaling 
and identifies quantum computing as a potential complementary approach. 
Important PRD wording
We should say:
Quantum computing is being investigated as a complementary computational approach for selected quantum-chemical problems.
Not:
“Classical computers cannot calculate molecular energy.”
And not:
“Quantum computers are already universally faster.”
________________________________________
81. The Correct AI + Classical + Quantum Relationship
The final relationship is:
                 CANDIDATE SPACE
                       │
                       ▼
                  AI / ML
                       │
                       ▼
             CLASSICAL SCREENING
                       │
                       ▼
               SHORTLIST
                       │
                       ▼
             QUANTUM CHEMISTRY
                       │
                       ▼
                    VQE
                       │
                       ▼
              ENERGY / RESULTS
                       │
                       ▼
              CANDIDATE COMPARISON
                       │
                       ▼
             RESEARCHER DECISION
                       │
                       ▼
             LABORATORY VALIDATION
The source describes this broader computational discovery pipeline explicitly. 
________________________________________
82. Where the AI Layer Actually Fits
There are two different AI concepts in the project.
AI/ML Screening
Purpose:
Reduce the candidate space.
Example:
100,000 candidates
       ↓
ML screening
       ↓
1,000 candidates
       ↓
Classical filtering
       ↓
100 candidates
       ↓
Quantum evaluation
This is the candidate intelligence layer.
________________________________________
GenAI
Purpose:
Help generate or explain candidates/results.
Potential future role:
Scientific knowledge
       ↓
RAG
       ↓
LLM
       ↓
Explanation
It is not part of the quantum calculation itself. 
________________________________________
83. Where Laboratory Validation Fits
The computational pipeline ends with:
Computational Evidence
       ↓
Researcher Decision
       ↓
Physical Synthesis
       ↓
Laboratory Testing
       ↓
Real-World Validation
The computer does not establish commercial viability by itself.
The source explicitly places physical synthesis and measurement after computational selection. 
________________________________________
84. Complete Scientific Data Flow
This is the canonical scientific flow we will use in the remaining PRD:
┌──────────────────────────┐
│ Candidate Material       │
└────────────┬─────────────┘
             ↓
┌──────────────────────────┐
│ Molecular Structure      │
└────────────┬─────────────┘
             ↓
┌──────────────────────────┐
│ Atomic Coordinates       │
└────────────┬─────────────┘
             ↓
┌──────────────────────────┐
│ Electronic Structure     │
└────────────┬─────────────┘
             ↓
┌──────────────────────────┐
│ Molecular Integrals      │
└────────────┬─────────────┘
             ↓
┌──────────────────────────┐
│ Electronic Hamiltonian   │
│ • 1-electron terms       │
│ • 2-electron terms       │
└────────────┬─────────────┘
             ↓
┌──────────────────────────┐
│ Fermionic Representation │
└────────────┬─────────────┘
             ↓
┌──────────────────────────┐
│ Jordan-Wigner Mapping    │
└────────────┬─────────────┘
             ↓
┌──────────────────────────┐
│ Qubit Hamiltonian        │
└────────────┬─────────────┘
             ↓
┌──────────────────────────┐
│ Parameterized Ansatz     │
└────────────┬─────────────┘
             ↓
┌──────────────────────────┐
│ Quantum Circuit          │
└────────────┬─────────────┘
             ↓
┌──────────────────────────┐
│ Measurement              │
└────────────┬─────────────┘
             ↓
┌──────────────────────────┐
│ Expectation Value        │
└────────────┬─────────────┘
             ↓
┌──────────────────────────┐
│ Energy Estimate          │
└────────────┬─────────────┘
             ↓
┌──────────────────────────┐
│ Classical Optimizer      │
└────────────┬─────────────┘
             │
             └───────────────┐
                             ↓
                      Updated Parameters
                             │
                             └───────► VQE LOOP
                                         │
                                         ↓
                                   CONVERGENCE
                                         │
                                         ↓
                                GROUND-STATE ENERGY
                                         │
                                         ↓
                                  POST-PROCESSING
                                         │
                                         ↓
                                  COMPARISON
                                         │
                                         ↓
                                  DASHBOARD
This is now the canonical scientific architecture for the project.
________________________________________
85. Important Scientific Boundary
There is one important nuance from the original document that we should preserve.
Some earlier explanations in the source use strong language such as the quantum system "proving" that a formula is viable or describing quantum simulation as an "ultra-precise validation tool." 
For our final PRD, we should use more technically responsible wording:
The simulation provides computational evidence about the modeled system. It does not by itself prove practical battery viability.
That is consistent with the later explicit limitations in the source concerning ground-state energy and laboratory validation. 
________________________________________
86. Scientific Architecture — Component Status
Component	Status
Candidate selection	CONFIRMED
Molecular structure/geometry	CONFIRMED
Electronic-structure preprocessing	CONFIRMED
Molecular integrals	CONFIRMED
Electronic Hamiltonian	CONFIRMED
Electron-electron interaction	CONFIRMED
Fermionic representation	CONFIRMED
Jordan-Wigner	CONFIRMED
Qubit Hamiltonian	CONFIRMED
Ansatz	CONFIRMED
VQE	CONFIRMED
Expectation value	CONFIRMED
Classical optimizer	CONFIRMED
Convergence	CONFIRMED
Ground-state energy	CONFIRMED
Candidate comparison	CONFIRMED
PySCF	DISCUSSED / PROPOSED IMPLEMENTATION
Qiskit	DISCUSSED / PROPOSED IMPLEMENTATION
AI/ML screening	PROPOSED / EXTENSION
GenAI	OPTIONAL
RAG	OPTIONAL
Real quantum hardware	FUTURE / TBD
Large-scale battery-material simulation	FUTURE
Laboratory integration	FUTURE
PRD — Phase 4: System Architecture & Technical Architecture
We continue from the locked scientific architecture. Nothing in the scientific flow is being changed.
This section converts that scientific pipeline into an actual software system.
The source document describes the intended architecture as a frontend communicating with a Python backend, which handles chemistry/quantum processing and returns structured results to the dashboard. 
________________________________________
87. System Architecture Overview
The platform will be organized into the following major layers:
┌─────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                    │
│                                                         │
│  Research Dashboard                                     │
│  Candidate Selection                                    │
│  Simulation Configuration                               │
│  Processing Monitor                                     │
│  Results                                                │
│  Candidate Comparison                                   │
│  Scientific / AI Explanation                            │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                     API / SERVICE LAYER                  │
│                                                         │
│  Candidate API                                          │
│  Simulation API                                         │
│  Results API                                            │
│  Comparison API                                         │
│  Explanation API                                        │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                  APPLICATION ORCHESTRATOR                │
│                                                         │
│  Request Validation                                     │
│  Simulation Lifecycle                                   │
│  Pipeline Coordination                                  │
│  Error Handling                                         │
│  Result Management                                      │
└──────────────┬──────────────────┬───────────────────────┘
               │                  │
               ▼                  ▼
┌──────────────────────┐   ┌──────────────────────────────┐
│ CANDIDATE / DATA     │   │ AI / ML LAYER               │
│ LAYER                │   │                              │
│                      │   │ Candidate Screening          │
│ Candidates           │   │ Property Prediction         │
│ Structures           │   │ Candidate Ranking           │
│ Metadata             │   │                              │
└──────────┬───────────┘   └──────────────┬───────────────┘
           │                              │
           └──────────────┬───────────────┘
                          ▼
┌─────────────────────────────────────────────────────────┐
│                  CLASSICAL CHEMISTRY LAYER              │
│                                                         │
│  Structure Preparation                                  │
│  Geometry                                              │
│  Electronic Structure                                  │
│  Molecular Integrals                                  │
│  Hamiltonian Construction                              │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                    QUANTUM ENGINE                       │
│                                                         │
│  Fermionic Representation                               │
│  Jordan-Wigner Mapping                                  │
│  Qubit Hamiltonian                                      │
│  Ansatz                                                │
│  VQE                                                   │
│  Measurement                                           │
│  Classical Optimization                                │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                    RESULT ENGINE                        │
│                                                         │
│  Ground-State Energy                                   │
│  Convergence                                           │
│  Iterations                                            │
│  Qubit Count                                           │
│  Reference Comparison                                  │
│  Candidate Comparison                                  │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                 EXPLANATION / KNOWLEDGE                 │
│                                                         │
│  Scientific Interpretation                             │
│  Optional RAG                                          │
│  Optional GenAI                                        │
└─────────────────────────────────────────────────────────┘
This separation follows the source's broader architecture: frontend → API → material/candidate information → chemistry → Hamiltonian → quantum processing → results → dashboard. 
________________________________________
88. Architectural Principle
The most important architectural principle is:
The frontend should never contain the scientific computation logic.
The frontend is responsible for:
•	collecting user input 
•	displaying status 
•	visualizing results 
•	presenting explanations 
The backend is responsible for:
•	validating requests 
•	retrieving candidates 
•	executing chemistry calculations 
•	constructing the quantum problem 
•	executing VQE 
•	processing results 
•	returning structured data 
The source's execution flow explicitly describes this separation. 
________________________________________
89. Frontend Architecture
89.1 Frontend Responsibilities
The frontend is the researcher's primary interface.
It should handle:
Input
•	candidate selection 
•	simulation configuration 
•	optional research constraints 
Visualization
•	molecular information 
•	simulation pipeline 
•	convergence 
•	energy 
•	candidate comparison 
Communication
•	API requests 
•	simulation status polling/updates 
•	result retrieval 
Explanation
•	scientific interpretation 
•	optional AI-generated explanations 
________________________________________
90. Frontend Page Architecture
The dashboard will contain the seven pages already defined.
                    APPLICATION
                         │
          ┌──────────────┼──────────────┐
          ▼              ▼              ▼
      Selection     Configuration    Execution
          │              │              │
          └──────────────┼──────────────┘
                         ▼
                     Processing
                         │
                         ▼
                      Results
                         │
                         ▼
                     Comparison
                         │
                         ▼
                    Explanation
Routes
Proposed:
/
 /materials
 /simulation/configure
 /simulation/:id
 /simulation/:id/quantum
 /simulation/:id/results
 /comparison
 /explanation
Status: Proposed implementation.
The seven conceptual dashboard stages themselves are supported by the source. 
________________________________________
91. Frontend Component Structure
A clean frontend structure should be:
src/
│
├── pages/
│   ├── MaterialSelection
│   ├── SimulationConfiguration
│   ├── SimulationExecution
│   ├── QuantumProcessing
│   ├── Results
│   ├── Comparison
│   └── Explanation
│
├── components/
│   ├── CandidateCard
│   ├── CandidateSelector
│   ├── SimulationControls
│   ├── SimulationStatus
│   ├── PipelineVisualizer
│   ├── EnergyCard
│   ├── ConvergenceChart
│   ├── MetricCard
│   ├── ComparisonTable
│   └── ScientificExplanation
│
├── services/
│   └── api
│
├── hooks/
│
├── utils/
│
└── types/
Status: Recommended architecture — not previously finalized.
________________________________________
92. Frontend State Model
The application should maintain a central simulation state.
Conceptually:
{
  "simulationId": "...",
  "candidateId": "...",
  "status": "VQE_RUNNING",
  "progress": 72,
  "currentIteration": 34,
  "energy": -1.12,
  "qubits": 4,
  "converged": false
}
The exact state-management library is:
TBD.
For the MVP, a lightweight state-management approach is preferable.
________________________________________
93. Backend Architecture
The backend is the central orchestration layer.
It receives:
Frontend
   ↓
HTTP Request
   ↓
Backend
and executes:
Validate
 ↓
Retrieve Candidate
 ↓
Prepare Chemistry
 ↓
Construct Hamiltonian
 ↓
Map to Qubits
 ↓
Run VQE
 ↓
Process Results
 ↓
Return JSON
The source specifically describes a Python backend such as Flask/FastAPI for this role. 
________________________________________
94. Backend Module Architecture
I recommend dividing the backend into modules rather than creating one giant API file.
backend/
│
├── api/
│   ├── candidates.py
│   ├── simulations.py
│   ├── results.py
│   ├── comparison.py
│   └── explanations.py
│
├── services/
│   ├── candidate_service.py
│   ├── simulation_service.py
│   ├── chemistry_service.py
│   ├── quantum_service.py
│   ├── result_service.py
│   ├── comparison_service.py
│   └── explanation_service.py
│
├── chemistry/
│   ├── structure.py
│   ├── geometry.py
│   ├── integrals.py
│   └── hamiltonian.py
│
├── quantum/
│   ├── mapping.py
│   ├── ansatz.py
│   ├── vqe.py
│   ├── optimizer.py
│   └── backend.py
│
├── ai/
│   ├── screening.py
│   ├── prediction.py
│   └── ranking.py
│
├── models/
│
├── database/
│
├── schemas/
│
├── config/
│
└── main.py
This is a recommended implementation structure, not a structure explicitly finalized in the source.
________________________________________
95. API Layer
The API creates a clean contract between frontend and backend.
Candidate APIs
GET /api/candidates
Returns available candidates.
GET /api/candidates/{candidate_id}
Returns detailed candidate information.
________________________________________
96. Simulation API
POST /api/simulations
Starts a simulation.
Conceptual request:
{
  "candidate_id": "lih",
  "ansatz": "EfficientSU2",
  "optimizer": "COBYLA",
  "max_iterations": 100,
  "backend": "simulator",
  "noise": false
}
________________________________________
Response
{
  "simulation_id": "sim_123",
  "status": "QUEUED"
}
________________________________________
97. Simulation Status API
GET /api/simulations/{simulation_id}
Returns:
{
  "simulation_id": "sim_123",
  "status": "VQE_RUNNING",
  "current_iteration": 37,
  "progress": 74
}
________________________________________
98. Simulation Results API
GET /api/simulations/{simulation_id}/results
Returns:
{
  "candidate": "LiH",
  "energy": -7.88,
  "qubits": 4,
  "iterations": 52,
  "converged": true,
  "reference_energy": -7.88,
  "energy_difference": 0.001
}
The exact fields will be finalized during API design.
________________________________________
99. Convergence API
GET /api/simulations/{simulation_id}/convergence
Returns the energy history:
{
  "iterations": [1,2,3,4,5],
  "energies": [
    -1.1,
    -1.12,
    -1.125,
    -1.126,
    -1.1261
  ]
}
This directly supports the convergence chart described in the source. 
________________________________________
100. Comparison API
POST /api/comparison
Conceptually:
{
  "simulation_ids": [
    "sim_123",
    "sim_124"
  ]
}
Response:
{
  "candidates": [
    {
      "candidate": "A",
      "energy": "...",
      "qubits": "...",
      "iterations": "...",
      "converged": true
    },
    {
      "candidate": "B",
      "energy": "...",
      "qubits": "...",
      "iterations": "..."
    }
  ]
}
________________________________________
101. Chemistry Service
The chemistry service is responsible for transforming the candidate into a computational quantum-chemistry problem.
Candidate
   ↓
Structure
   ↓
Geometry
   ↓
Electronic Structure
   ↓
Molecular Integrals
   ↓
Hamiltonian
The source places chemistry preprocessing before fermionic Hamiltonian generation. 
________________________________________
102. Quantum Service
The quantum service receives the chemistry output.
Fermionic Hamiltonian
        ↓
Jordan-Wigner
        ↓
Qubit Hamiltonian
        ↓
Ansatz
        ↓
VQE
This service should not know about frontend components.
Its job is purely computational.
________________________________________
103. VQE Service
The VQE module should encapsulate:
initialize parameters
        ↓
construct ansatz
        ↓
evaluate circuit
        ↓
measure
        ↓
calculate expectation
        ↓
calculate energy
        ↓
optimizer update
        ↓
convergence check
        ↺
The VQE module should produce a structured result rather than UI-specific output.
________________________________________
104. Result Service
The result service converts computational output into application-level information.
Quantum Output
      ↓
Validation
      ↓
Post-processing
      ↓
Result Object
It should produce:
•	final energy 
•	energy history 
•	convergence status 
•	iteration count 
•	qubit count 
•	reference value 
•	error/difference 
•	execution metadata 
________________________________________
105. Candidate Intelligence Layer
This layer is intentionally separate from the quantum engine.
Candidate Database
       ↓
Feature Extraction
       ↓
ML Screening
       ↓
Candidate Filtering
       ↓
Quantum Pipeline
The source explicitly separates AI/ML candidate selection from quantum evaluation. 
________________________________________
106. AI/ML Architecture
For the first version:
Candidate
   ↓
Feature Extraction
   ↓
ML Model
   ↓
Prediction
   ↓
Filter
Potential features could eventually include validated material/chemical descriptors.
However:
The exact ML model and feature set are not finalized in the source.
Therefore they remain TBD.
________________________________________
107. Candidate Database
The candidate database should store:
Candidate
│
├── Candidate ID
├── Name
├── Formula
├── Structure
├── Geometry
├── Metadata
├── Source
├── Candidate Type
└── Simulation Compatibility
Future fields can include:
Predicted Properties
Classical Screening Results
ML Score
Quantum Results
Validation Status
But these future fields must not be implemented as fake data.
________________________________________
108. Simulation Database
A separate simulation record should store:
Simulation
│
├── Simulation ID
├── Candidate ID
├── Created At
├── Status
├── Backend
├── Ansatz
├── Optimizer
├── Max Iterations
├── Noise Configuration
├── Qubit Count
├── Final Energy
├── Convergence Status
├── Reference Energy
├── Error/Difference
└── Runtime Metadata
________________________________________
109. Simulation Result Storage
Energy history should be stored separately or in a structured result object:
Simulation
    │
    └── Iterations
           │
           ├── Iteration 1 → Energy
           ├── Iteration 2 → Energy
           ├── Iteration 3 → Energy
           ├── ...
           └── Iteration N → Energy
This allows the dashboard to reproduce the convergence graph.
________________________________________
110. Database Relationship
Conceptually:
CANDIDATE
   │
   │ 1:N
   ▼
SIMULATION
   │
   │ 1:N
   ▼
ENERGY_ITERATION
And:
CANDIDATE
   │
   ├──── AI SCREENING
   │
   └──── QUANTUM SIMULATIONS
________________________________________
111. Simulation Lifecycle Architecture
The complete lifecycle is:
CREATED
   ↓
QUEUED
   ↓
PREPARING
   ↓
CHEMISTRY_PROCESSING
   ↓
HAMILTONIAN_READY
   ↓
MAPPING_READY
   ↓
VQE_RUNNING
   ↓
CONVERGED
   ↓
POST_PROCESSING
   ↓
COMPLETED
Possible failure:
ANY STATE
   ↓
FAILED
This lifecycle will allow the frontend to display exactly what the backend is doing.
________________________________________
112. Frontend ↔ Backend Execution
The complete application flow is:
USER
 │
 ▼
Dashboard
 │
 │ Select Candidate
 │
 ▼
Configuration
 │
 │ Run
 ▼
POST /simulations
 │
 ▼
Backend
 │
 ├── Validate
 │
 ├── Retrieve Candidate
 │
 ├── Chemistry
 │
 ├── Hamiltonian
 │
 ├── Jordan-Wigner
 │
 ├── Ansatz
 │
 └── VQE
       │
       ▼
    Results
       │
       ▼
   Post-processing
       │
       ▼
     Database
       │
       ▼
      API
       │
       ▼
    Dashboard
This corresponds closely to the execution flow established in the source. 
________________________________________
113. Why We Need an Orchestrator
The backend should have a central simulation orchestrator rather than letting the API directly call every scientific module.
Conceptually:
Simulation API
      ↓
Simulation Orchestrator
      │
      ├── Candidate Service
      │
      ├── Chemistry Service
      │
      ├── Quantum Service
      │
      ├── Result Service
      │
      └── Database
This makes the system easier to extend later.
For example, replacing:
Qiskit simulator
with:
another backend
should not require rewriting the frontend.
________________________________________
114. Quantum Backend Abstraction
The architecture should treat the quantum execution backend as replaceable.
                Quantum Service
                      │
          ┌───────────┴───────────┐
          ▼                       ▼
      Simulator              Real Backend
          │                       │
          ▼                       ▼
       Qiskit Aer           Future Quantum Hardware
For MVP:
Simulator = primary execution environment.
Real hardware:
Future / TBD.
This is consistent with the source's distinction between simulator/noisy simulation and potential physical quantum hardware. 
________________________________________
115. Noise Simulation
A noise toggle may be included:
Noise:
[ OFF ]
[ ON ]
OFF
Ideal/noiseless simulation.
ON
Simulated noise approximating hardware imperfections.
The source explicitly discusses this functionality. 
Status: P1 enhancement unless needed for the MVP demonstration.
________________________________________
116. Explanation Architecture
The explanation layer receives validated application results, not raw quantum internals alone.
Simulation Result
      +
Scientific Context
      +
Candidate Information
      ↓
Explanation Engine
      ↓
User-Friendly Interpretation
If RAG is enabled:
User Question
      ↓
Retriever
      ↓
Scientific Sources
      ↓
Relevant Context
      ↓
LLM
      ↓
Grounded Answer
RAG remains separate from VQE. 
________________________________________
117. Deployment Architecture
The source discusses a lightweight deployment approach:
                INTERNET
                    │
          ┌─────────┴─────────┐
          ▼                   ▼
      Frontend              Backend
      Hosting               Hosting
          │                   │
          │                   ├── Chemistry
          │                   ├── Quantum
          │                   ├── AI
          │                   └── Database
          │
          └────── API ────────┘
The original discussion specifically considered Vercel for the frontend and Render/Railway for the Python backend. 
Status: Discussed deployment approach; exact deployment platform remains TBD.
________________________________________
118. Recommended Technology Direction
Here is the most coherent technology stack based on what the project actually needs.
Layer	Recommended	Status
Frontend	React	Recommended
UI	Tailwind CSS	Recommended
Charts	Recharts / Plotly	Recommended
API	FastAPI	Recommended
Language	Python	Confirmed direction
Chemistry	PySCF	Discussed
Quantum	Qiskit	Discussed
Quantum simulation	Qiskit Aer	Discussed
ML	Scikit-learn	Recommended
Database	PostgreSQL	TBD
ORM	SQLAlchemy	Recommended
RAG	Optional	Optional
LLM	TBD	Optional
Frontend deployment	Vercel	Discussed
Backend deployment	Render/Railway	Discussed
I'm intentionally not marking these all as “confirmed,” because the source explicitly says technologies discussed during the conversation should not automatically be treated as selected. 
________________________________________
119. Why FastAPI + Python Is the Best Backend Direction
For this project, Python needs to directly interact with:
•	PySCF 
•	Qiskit 
•	ML libraries 
•	scientific numerical libraries 
Therefore, a Python backend is the natural architecture.
A lightweight API framework such as FastAPI provides:
•	API validation 
•	JSON serialization 
•	asynchronous endpoints where useful 
•	automatic API documentation 
•	clean service separation 
Recommended — Not Previously Finalized
________________________________________
120. Why React Is the Best Frontend Direction
The dashboard has several interactive views:
•	candidate selection 
•	simulation configuration 
•	live status 
•	charts 
•	comparison 
•	scientific explanations 
A component-based frontend is therefore more maintainable than a large collection of static HTML pages.
The original document discussed vanilla JavaScript as a lightweight option, but that was a hackathon-speed recommendation rather than a final product architecture. 
Recommended — Not Previously Finalized
________________________________________
121. Architecture Decision
For the actual implementation, I recommend we lock this technical architecture:
                    ┌──────────────┐
                    │    React     │
                    │  Frontend    │
                    └──────┬───────┘
                           │
                         REST
                           │
                           ▼
                    ┌──────────────┐
                    │   FastAPI    │
                    │     API      │
                    └──────┬───────┘
                           │
                    ┌──────▼───────┐
                    │ Simulation   │
                    │ Orchestrator │
                    └──────┬───────┘
                           │
          ┌────────────────┼────────────────┐
          ▼                ▼                ▼
   ┌────────────┐   ┌────────────┐   ┌────────────┐
   │ Candidate  │   │ Chemistry  │   │ AI / ML    │
   │ Service    │   │ Service    │   │ Service    │
   └─────┬──────┘   └─────┬──────┘   └────────────┘
         │                │
         │                ▼
         │         ┌──────────────┐
         │         │    PySCF     │
         │         └──────┬───────┘
         │                │
         │                ▼
         │        Hamiltonian
         │                │
         │                ▼
         │         ┌──────────────┐
         │         │   Qiskit     │
         │         │ Quantum      │
         │         └──────┬───────┘
         │                │
         │                ▼
         │              VQE
         │                │
         └────────┬───────┘
                  ▼
           ┌──────────────┐
           │    Result    │
           │    Engine    │
           └──────┬───────┘
                  │
                  ▼
           ┌──────────────┐
           │ PostgreSQL   │
           └──────┬───────┘
                  │
                  ▼
               React
This is the technical architecture I recommend we use going forward.
We do not need to keep reconsidering the basic stack unless an implementation constraint forces us to.
________________________________________
122. Architecture Status
Architecture Component	Status
React frontend	RECOMMENDED / LOCK FOR IMPLEMENTATION
Python backend	CONFIRMED DIRECTION
FastAPI	RECOMMENDED / LOCK FOR IMPLEMENTATION
REST API	RECOMMENDED
Simulation orchestrator	RECOMMENDED
PySCF chemistry engine	RECOMMENDED
Qiskit quantum engine	RECOMMENDED
Qiskit Aer simulator	RECOMMENDED MVP
AI/ML service	EXTENSIBLE
PostgreSQL	RECOMMENDED
RAG/GenAI	OPTIONAL
Real quantum hardware	FUTURE
________________________________________
123. Key Architectural Principle Going Forward
The project now has a clean separation:
USER EXPERIENCE
      ↓
FRONTEND
      ↓
API
      ↓
APPLICATION LOGIC
      ↓
SCIENTIFIC ENGINES
      ↓
RESULTS
      ↓
DATABASE
      ↓
FRONTEND
And inside the scientific engine:
AI/ML
  ↓
Classical Chemistry
  ↓
Quantum Chemistry
  ↓
VQE
This separation will make the project much easier to build, debug, demonstrate, and eventually extend.
PRD — Phase 5: Database & Data Model
We continue from the locked architecture. No changes to the scientific flow or system architecture.
The purpose of this section is to define what data the platform stores, how entities relate to each other, what gets created during a simulation, and what information flows between the scientific engine and the application.
A key rule from the source document is that candidate/material information, simulation configuration, intermediate computational information, and final results need to remain distinguishable. 
________________________________________
124. Data Architecture Overview
The data model will be organized around six major domains:
┌────────────────────────────────────────────┐
│              CANDIDATE DOMAIN              │
│                                            │
│ Candidate                                  │
│ Structure                                  │
│ Geometry                                   │
│ Material Metadata                          │
└──────────────────────┬─────────────────────┘
                       │
                       ▼
┌────────────────────────────────────────────┐
│             SCREENING DOMAIN               │
│                                            │
│ AI/ML Screening                            │
│ Predicted Properties                       │
│ Screening Results                          │
└──────────────────────┬─────────────────────┘
                       │
                       ▼
┌────────────────────────────────────────────┐
│             SIMULATION DOMAIN              │
│                                            │
│ Simulation                                 │
│ Configuration                              │
│ Chemistry Processing                       │
│ Quantum Configuration                      │
└──────────────────────┬─────────────────────┘
                       │
                       ▼
┌────────────────────────────────────────────┐
│             VQE DOMAIN                     │
│                                            │
│ Hamiltonian Metadata                       │
│ Qubit Information                          │
│ Iteration History                          │
│ Convergence                                │
└──────────────────────┬─────────────────────┘
                       │
                       ▼
┌────────────────────────────────────────────┐
│              RESULT DOMAIN                 │
│                                            │
│ Final Results                              │
│ Reference Results                          │
│ Comparison                                │
└──────────────────────┬─────────────────────┘
                       │
                       ▼
┌────────────────────────────────────────────┐
│           EXPLANATION DOMAIN               │
│                                            │
│ Scientific Explanation                     │
│ RAG Context                                │
│ GenAI Response                             │
└────────────────────────────────────────────┘
________________________________________
125. Core Entity Relationship
The most important relationship is:
Candidate
   │
   ├──────────────► AI Screening
   │
   │
   └──────────────► Simulation
                       │
                       ├──── Configuration
                       │
                       ├──── Hamiltonian
                       │
                       ├──── VQE Iterations
                       │
                       └──── Final Result
                                  │
                                  ▼
                              Comparison
This means a candidate exists independently of a simulation.
A candidate may be simulated multiple times with different configurations.
________________________________________
126. Entity 1 — Candidate
Purpose
Represents a material/molecular system available to the platform.
Proposed schema
Candidate
────────────────────────────
id
name
formula
description
candidate_type
source
status
structure_id
created_at
updated_at
Example
{
  "id": "lih",
  "name": "Lithium Hydride",
  "formula": "LiH",
  "candidate_type": "molecular_system",
  "status": "supported"
}
The source discusses H₂ and LiH as tractable proof-of-concept systems. 
________________________________________
127. Candidate Status
The candidate should have a controlled status.
SUPPORTED
UNSUPPORTED
EXPERIMENTAL
DISABLED
For MVP, the important distinction is:
SUPPORTED
    vs
NOT SUPPORTED
This prevents users from accidentally submitting a candidate that the chemistry/quantum pipeline cannot handle.
________________________________________
128. Entity 2 — Structure
A candidate and its structure should be separated.
Structure
Structure
────────────────────────────
id
candidate_id
format
atom_count
coordinate_data
charge
multiplicity
basis_set
created_at
The exact fields will depend on the chemistry implementation.
Why separate it?
A candidate can potentially have:
•	multiple structures 
•	different geometries 
•	different conformations 
•	different computational configurations 
This makes the architecture extensible.
________________________________________
129. Entity 3 — Geometry
The geometry represents the atomic arrangement used for a particular computational calculation.
Conceptually:
Geometry
────────────────────────────
id
structure_id
coordinates
units
geometry_source
created_at
Example:
Atom    X       Y       Z
H       ...
H       ...
The source explicitly establishes atomic coordinates as the information defining molecular geometry. 
________________________________________
130. Why Geometry Should Be Versioned
This is important for reproducibility.
Suppose:
LiH
is simulated at two different geometries.
They should be treated as different computational inputs.
Therefore:
Candidate
    ↓
Structure
    ↓
Geometry Version
    ↓
Simulation
This allows us to reproduce a previous simulation later.
________________________________________
131. Entity 4 — Simulation
The simulation is the central execution entity.
Simulation
────────────────────────────
id
candidate_id
structure_id
status
started_at
completed_at
created_at
error_message
A candidate can have many simulations:
Candidate
   │
   ├── Simulation 1
   ├── Simulation 2
   ├── Simulation 3
   └── Simulation N
________________________________________
132. Simulation Configuration
The configuration should be stored separately.
SimulationConfiguration
────────────────────────────
id
simulation_id
ansatz
optimizer
max_iterations
backend
noise_enabled
convergence_tolerance
shots
created_at
The source explicitly discusses configuration controls such as ansatz, optimizer, iteration limit, backend/simulator, and noise option. 
________________________________________
133. Why Configuration Must Be Stored
Consider:
LiH
Simulation A:
Ansatz = A
Optimizer = X
Iterations = 100
Simulation B:
Ansatz = B
Optimizer = Y
Iterations = 200
The results cannot be meaningfully interpreted without knowing the configuration.
Therefore:
Every simulation result must remain associated with the exact configuration that produced it.
________________________________________
134. Entity 5 — Chemistry Run
We should maintain a logical record of chemistry preprocessing.
ChemistryRun
────────────────────────────
id
simulation_id
method
basis_set
charge
multiplicity
geometry_reference
status
created_at
completed_at
error_message
This represents:
Candidate
 ↓
Geometry
 ↓
Electronic Structure
 ↓
Molecular Integrals
 ↓
Hamiltonian
The source places chemistry preprocessing before quantum execution. 
________________________________________
135. Entity 6 — Hamiltonian
The Hamiltonian is an important scientific artifact.
Hamiltonian
────────────────────────────
id
simulation_id
representation
num_terms
num_qubits
operator_data
created_at
Potential representations:
FERMIONIC
QUBIT
We can therefore track:
Fermionic Hamiltonian
        ↓
Jordan-Wigner
        ↓
Qubit Hamiltonian
________________________________________
136. Hamiltonian Data
We should distinguish:
Metadata
Safe and useful to expose:
•	number of terms 
•	number of qubits 
•	representation 
•	mapping method 
Full operator data
Potentially large.
Therefore, the full Hamiltonian should not necessarily be sent to the frontend by default.
Instead:
Frontend
   ↓
Request Hamiltonian details
   ↓
Backend
   ↓
Return formatted representation
This prevents the UI from becoming overloaded with raw scientific data.
________________________________________
137. Entity 7 — Quantum Execution
The quantum execution configuration can be represented as:
QuantumExecution
────────────────────────────
id
simulation_id
backend
backend_type
shots
noise_enabled
execution_status
started_at
completed_at
Example:
backend_type:
SIMULATOR
Future:
REAL_HARDWARE
The source discusses both simulator-based execution and potential future hardware execution. 
________________________________________
138. Entity 8 — VQE Run
A VQE run represents the optimization process.
VQERun
────────────────────────────
id
simulation_id
ansatz
optimizer
initial_parameters
max_iterations
convergence_tolerance
final_energy
final_iteration
converged
started_at
completed_at
________________________________________
139. Entity 9 — VQE Iteration
This is one of the most important data entities because it powers the convergence chart.
VQEIteration
────────────────────────────
id
vqe_run_id
iteration_number
energy
parameter_data
evaluation_time
created_at
Example:
Iteration  Energy
1          -1.10
2          -1.12
3          -1.124
4          -1.125
...
The source explicitly proposes storing/displaying energy versus evaluation/iteration for convergence visualization. 
________________________________________
140. Why VQE Iterations Must Be Stored
Without iteration history, the dashboard can only display:
Final Energy = X
That doesn't demonstrate the optimization process.
With iteration history:
Energy
 │\
 │ \
 │  \
 │   \____
 │        \___
 └────────────── Iterations
we can demonstrate actual VQE convergence.
This is much more valuable for the hackathon presentation.
________________________________________
141. Entity 10 — Simulation Result
The final result should be represented separately from raw iterations.
SimulationResult
────────────────────────────
id
simulation_id
ground_state_energy
converged
iteration_count
qubit_count
runtime
status
created_at
________________________________________
142. Entity 11 — Reference Result
Where a classical reference calculation is available:
ReferenceResult
────────────────────────────
id
simulation_id
method
reference_energy
difference
relative_error
created_at
The source specifically discusses comparison with a classical reference such as an exact eigensolver for small systems. 
________________________________________
143. Important Rule for Reference Results
The reference result should not be presented as:
“Classical is wrong and quantum is right.”
Instead:
VQE Estimate
     vs
Reference Calculation
is used to assess how closely the variational result approaches the reference for the defined problem.
________________________________________
144. Entity 12 — AI Screening
The AI layer gets its own record.
AIScreening
────────────────────────────
id
candidate_id
model_name
model_version
prediction
score
features
status
created_at
Important
The field score must only represent a real model output, not an invented battery-quality score.
________________________________________
145. AI Screening Status
Possible values:
PENDING
RUNNING
COMPLETED
FAILED
The actual ML methodology remains:
TBD.
The source discusses ML screening conceptually but does not establish one final model. 
________________________________________
146. Entity 13 — Candidate Comparison
Comparison should be generated from existing simulations rather than duplicating all result data.
Comparison
────────────────────────────
id
name
created_at
Then:
ComparisonCandidate
────────────────────────────
comparison_id
candidate_id
simulation_id
This lets the user select:
Candidate A → Simulation A1
Candidate B → Simulation B1
Candidate C → Simulation C1
and compare them.
________________________________________
147. Why Comparison Should Reference Simulations
Suppose Candidate A was simulated five times.
We should not simply say:
Candidate A = Energy X
because different simulation configurations may produce different outputs.
Instead:
Candidate A
   ↓
Simulation A3
   ↓
Specific configuration
   ↓
Specific result
This preserves scientific traceability.
________________________________________
148. Entity 14 — Explanation
The explanation layer can store generated explanations.
Explanation
────────────────────────────
id
simulation_id
type
content
model
created_at
Possible types:
SCIENTIFIC_SUMMARY
RESULT_INTERPRETATION
COMPARISON_EXPLANATION
RAG_RESPONSE
This is optional for the first MVP.
________________________________________
149. Entity 15 — Knowledge Source
If RAG is implemented:
KnowledgeSource
────────────────────────────
id
title
source_type
reference
content_location
created_at
Potential source types:
PAPER
DOCUMENT
DATABASE
REFERENCE
The exact knowledge source system is not defined in the source, so this remains an extensible design.
________________________________________
150. Full Entity Relationship Diagram
The complete conceptual data model is:
                    ┌───────────────┐
                    │   CANDIDATE   │
                    └───────┬───────┘
                            │
                 ┌──────────┴──────────┐
                 │                     │
                 ▼                     ▼
          ┌─────────────┐      ┌──────────────┐
          │  STRUCTURE  │      │ AI SCREENING │
          └──────┬──────┘      └──────────────┘
                 │
                 ▼
          ┌─────────────┐
          │   GEOMETRY  │
          └──────┬──────┘
                 │
                 ▼
          ┌─────────────┐
          │ SIMULATION  │
          └──────┬──────┘
                 │
        ┌────────┼─────────┐
        │        │         │
        ▼        ▼         ▼
   CONFIG    CHEMISTRY   QUANTUM
              RUN         RUN
                 │         │
                 └────┬────┘
                      ▼
                HAMILTONIAN
                      │
                      ▼
                   VQE RUN
                      │
                      ▼
               VQE ITERATIONS
                      │
                      ▼
               SIMULATION RESULT
                      │
              ┌───────┴────────┐
              ▼                ▼
      REFERENCE RESULT    EXPLANATION
              │
              ▼
          COMPARISON
________________________________________
151. Database Relationship Rules
Rule 1
One candidate can have multiple structures.
Candidate 1 → N Structures
________________________________________
Rule 2
One structure can have multiple geometries/versions.
Structure 1 → N Geometries
________________________________________
Rule 3
One candidate can have multiple simulations.
Candidate 1 → N Simulations
________________________________________
Rule 4
One simulation has exactly one primary configuration.
Simulation 1 → 1 Configuration
________________________________________
Rule 5
One simulation has one primary VQE run in the MVP.
Simulation 1 → 1 VQE Run
Future versions may support multiple VQE runs.
________________________________________
Rule 6
One VQE run has many iterations.
VQE Run 1 → N VQE Iterations
________________________________________
Rule 7
One simulation produces one final result.
Simulation 1 → 1 Result
________________________________________
Rule 8
A simulation may optionally have a classical reference result.
Simulation 1 → 0..1 Reference Result
________________________________________
152. Recommended Relational Schema
For the MVP, the database can be simplified to:
candidates
structures
geometries
simulations
simulation_configurations
chemistry_runs
hamiltonians
quantum_executions
vqe_runs
vqe_iterations
simulation_results
reference_results
ai_screenings
comparisons
comparison_candidates
explanations
We don't need dozens of micro-tables beyond this.
________________________________________
153. Candidate Table
candidates
────────────────────────────────
id                  UUID / VARCHAR
name                VARCHAR
formula             VARCHAR
description         TEXT
candidate_type      VARCHAR
source              VARCHAR
status              VARCHAR
created_at          TIMESTAMP
updated_at          TIMESTAMP
________________________________________
154. Simulation Table
simulations
────────────────────────────────
id                  UUID
candidate_id        FK
structure_id        FK
status              VARCHAR
error_message       TEXT
started_at          TIMESTAMP
completed_at        TIMESTAMP
created_at          TIMESTAMP
________________________________________
155. Simulation Configuration
simulation_configurations
────────────────────────────────
id                  UUID
simulation_id       FK
ansatz              VARCHAR
optimizer           VARCHAR
max_iterations      INTEGER
backend             VARCHAR
noise_enabled       BOOLEAN
convergence_tol     FLOAT
shots               INTEGER
created_at          TIMESTAMP
________________________________________
156. VQE Iterations
vqe_iterations
────────────────────────────────
id                  UUID
vqe_run_id          FK
iteration_number    INTEGER
energy              FLOAT
parameters          JSON / JSONB
created_at          TIMESTAMP
The parameters field should remain optional in the first MVP because storing every parameter vector can become unnecessarily large.
________________________________________
157. Simulation Results
simulation_results
────────────────────────────────
id                  UUID
simulation_id       FK
ground_state_energy DOUBLE PRECISION
converged           BOOLEAN
iteration_count     INTEGER
qubit_count         INTEGER
runtime_ms          BIGINT
created_at          TIMESTAMP
________________________________________
158. Why PostgreSQL Is Recommended
The application contains:
•	relational entities 
•	candidate metadata 
•	simulation configurations 
•	execution records 
•	result records 
•	relationships 
•	JSON-like scientific metadata 
PostgreSQL is therefore a good fit.
It also gives us JSON/JSONB support for fields such as:
•	coordinates 
•	parameters 
•	operator metadata 
•	model configuration 
Status: Recommended implementation choice.
The source itself does not finalize PostgreSQL, so this is our architecture recommendation rather than a source-confirmed decision.
________________________________________
159. File / Scientific Artifact Storage
Not everything should be stored directly in database columns.
Large artifacts may include:
•	molecular structures 
•	Hamiltonian files 
•	circuit representations 
•	raw simulation logs 
•	generated reports 
The architecture should therefore support:
Database
   │
   ├── Metadata
   │
   └── Artifact Reference
             │
             ▼
       File/Object Storage
For MVP, we can keep artifacts local/server-side if the deployment is small.
Future production architecture can use object storage.
________________________________________
160. Reproducibility Record
Every simulation should be reproducible from its stored configuration.
The minimum reproducibility information should include:
Candidate
Structure
Geometry
Chemistry method
Basis set
Charge
Multiplicity
Hamiltonian method
Mapping method
Qubit count
Ansatz
Optimizer
Initial parameters
Maximum iterations
Convergence tolerance
Backend
Noise configuration
This is particularly important for a scientific application.
________________________________________
161. Simulation ID as the Traceability Anchor
The simulation_id should become the central identifier connecting:
Simulation
    │
    ├── Configuration
    ├── Chemistry Run
    ├── Hamiltonian
    ├── Quantum Execution
    ├── VQE Run
    ├── Iterations
    ├── Result
    ├── Reference
    └── Explanation
This makes debugging and research traceability much easier.
________________________________________
162. Example: Complete LiH Simulation Record
A user selects:
Candidate:
LiH
The system creates:
simulation_id:
SIM-001
Then:
SIM-001
│
├── Candidate: LiH
│
├── Configuration
│   ├── Ansatz: ...
│   ├── Optimizer: ...
│   ├── Iterations: 100
│   └── Backend: simulator
│
├── Chemistry
│   ├── Geometry
│   ├── Basis
│   └── Hamiltonian
│
├── Quantum
│   ├── Qubits: ...
│   └── Mapping: Jordan-Wigner
│
├── VQE
│   ├── Iteration 1
│   ├── Iteration 2
│   ├── ...
│   └── Iteration N
│
├── Result
│   ├── Energy
│   ├── Converged
│   └── Runtime
│
└── Reference
    ├── Energy
    └── Difference
That one simulation record can then feed every relevant dashboard page.
________________________________________
163. Data Flow Through the Database
The application data flow becomes:
USER
 ↓
Candidate Selection
 ↓
Candidate DB
 ↓
Simulation Created
 ↓
Configuration Stored
 ↓
Chemistry Run
 ↓
Hamiltonian Metadata
 ↓
Quantum Execution
 ↓
VQE Iterations
 ↓
Final Result
 ↓
Reference Result
 ↓
Comparison
 ↓
Explanation
 ↓
Dashboard
________________________________________
164. Data Validation Requirements
Before a simulation begins, the backend must validate:
Candidate
•	exists 
•	is supported 
•	has valid structure 
Geometry
•	valid coordinates 
•	valid units 
•	compatible atom definitions 
Simulation
•	valid ansatz 
•	valid optimizer 
•	valid iteration count 
•	valid backend 
•	valid convergence tolerance 
Quantum
•	compatible qubit count 
•	supported mapping 
•	supported ansatz 
Invalid requests should be rejected before expensive computation starts.
________________________________________
165. Data Integrity Requirements
The system must guarantee:
DI-001
A simulation cannot reference a nonexistent candidate.
DI-002
A result cannot exist without a simulation.
DI-003
VQE iterations cannot exist without a VQE run.
DI-004
A comparison cannot reference nonexistent simulations.
DI-005
A completed simulation must have a final status.
DI-006
A failed simulation must store an error reason where available.
________________________________________
166. Data Lifecycle
The data lifecycle is:
Candidate Created
      ↓
Candidate Available
      ↓
Simulation Requested
      ↓
Simulation Running
      ↓
Simulation Completed
      ↓
Result Stored
      ↓
Comparison
      ↓
Explanation
The candidate remains available after the simulation finishes.
________________________________________
167. MVP vs Future Data Model
We should avoid implementing everything immediately.
MVP database
candidates
structures
simulations
simulation_configurations
vqe_runs
vqe_iterations
simulation_results
reference_results
Phase 2
AI screenings
comparisons
chemistry runs
quantum execution metadata
Future
knowledge sources
RAG
experiments
laboratory validation
material-property datasets
large-scale candidate generation
________________________________________
168. Final Data Architecture
The final data architecture is therefore:
                  CANDIDATE
                      │
              ┌───────┴────────┐
              ▼                ▼
          STRUCTURE         AI/ML
              │                │
              ▼                ▼
           GEOMETRY       SCREENING
              │                │
              └───────┬────────┘
                      ▼
                  SIMULATION
                      │
               ┌──────┴───────┐
               ▼              ▼
        CONFIGURATION      CHEMISTRY
                              │
                              ▼
                         HAMILTONIAN
                              │
                              ▼
                       QUANTUM EXECUTION
                              │
                              ▼
                           VQE RUN
                              │
                              ▼
                       VQE ITERATIONS
                              │
                              ▼
                       FINAL RESULT
                         │         │
                         ▼         ▼
                    REFERENCE   EXPLANATION
                         │
                         ▼
                     COMPARISON
This is now the locked data model direction.
________________________________________
169. Phase 5 Status
Area	Status
Candidate model	Defined
Structure model	Defined
Geometry model	Defined
Simulation model	Defined
Configuration model	Defined
Chemistry record	Defined conceptually
Hamiltonian record	Defined
Quantum execution	Defined
VQE run	Defined
VQE iteration history	Defined
Final result	Defined
Reference result	Defined
AI screening	Extensible
Comparison	Defined
Explanation/RAG	Extensible
PostgreSQL	Recommended
Object storage	Future/Optional
PRD — Phase 6: API Contract & Backend Execution Design
We continue directly from Phase 5. The scientific pipeline, architecture, and data model remain locked.
This phase defines exactly how the frontend communicates with the backend and how a simulation travels through the backend from request to result.
The source establishes the basic interaction as frontend → API → Python backend → chemistry/quantum processing → structured results → frontend, so we will use that as the foundation. 
________________________________________
170. API Architecture
The API sits between the React frontend and the scientific backend.
┌──────────────────────┐
│      React UI        │
└──────────┬───────────┘
           │
           │ HTTPS / JSON
           ▼
┌──────────────────────┐
│      FastAPI         │
│     REST API         │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ Simulation           │
│ Orchestrator         │
└──────────┬───────────┘
           │
     ┌─────┼─────────────┐
     ▼     ▼             ▼
 Candidate Chemistry   Quantum
 Service   Service     Service
     │       │             │
     └───────┼─────────────┘
             ▼
        Result Service
             │
             ▼
          Database
________________________________________
171. API Design Principles
The API will follow these principles:
API-001 — JSON
Frontend/backend communication uses JSON.
API-002 — Stateless HTTP
The frontend does not directly control the scientific engine.
API-003 — Simulation ID
Every simulation receives a unique identifier.
API-004 — Backend Ownership
The backend owns the simulation lifecycle.
API-005 — Scientific Isolation
Scientific libraries are never exposed directly to the frontend.
API-006 — Validation Before Execution
Invalid requests must be rejected before expensive chemistry/quantum computation begins.
________________________________________
172. API Base Structure
Recommended:
 /api
   │
   ├── /candidates
   │
   ├── /simulations
   │
   ├── /results
   │
   ├── /comparisons
   │
   └── /explanations
________________________________________
173. Candidate API
GET /api/candidates
Returns all supported candidates.
Request
GET /api/candidates
Response
{
  "items": [
    {
      "id": "h2",
      "name": "Hydrogen",
      "formula": "H2",
      "candidate_type": "molecular_system",
      "status": "supported"
    },
    {
      "id": "lih",
      "name": "Lithium Hydride",
      "formula": "LiH",
      "candidate_type": "molecular_system",
      "status": "supported"
    }
  ],
  "total": 2
}
The H₂/LiH examples are consistent with the source's discussion of tractable proof-of-concept systems. 
________________________________________
174. Candidate Detail API
GET /api/candidates/{candidate_id}
Returns detailed candidate information.
Response
{
  "id": "lih",
  "name": "Lithium Hydride",
  "formula": "LiH",
  "description": "...",
  "candidate_type": "molecular_system",
  "status": "supported",
  "structure": {
    "atoms": 2,
    "geometry_available": true
  },
  "simulation_support": {
    "chemistry": true,
    "vqe": true
  }
}
________________________________________
175. Simulation Creation API
POST /api/simulations
This is the most important endpoint.
The frontend sends a simulation request.
Request
{
  "candidate_id": "lih",
  "configuration": {
    "ansatz": "EfficientSU2",
    "optimizer": "COBYLA",
    "max_iterations": 100,
    "backend": "aer_simulator",
    "noise_enabled": false,
    "convergence_tolerance": 0.000001
  }
}
The source discusses ansatz, optimizer, iteration limit, backend/simulator, and noise as configuration options. 
________________________________________
176. Simulation Request Validation
Before creating a simulation, the backend checks:
candidate_id exists?
        ↓
candidate supported?
        ↓
structure available?
        ↓
ansatz supported?
        ↓
optimizer supported?
        ↓
iteration count valid?
        ↓
backend supported?
        ↓
configuration valid?
Only if all checks succeed:
CREATE SIMULATION
________________________________________
177. Invalid Request Response
Example:
{
  "error": {
    "code": "UNSUPPORTED_CANDIDATE",
    "message": "The selected candidate is not supported by the current simulation pipeline.",
    "details": {
      "candidate_id": "xyz"
    }
  }
}
The API should return meaningful errors rather than generic:
“Something went wrong.”
________________________________________
178. Simulation Creation Response
Once validated:
{
  "simulation_id": "sim_01JXYZ...",
  "status": "QUEUED",
  "candidate_id": "lih",
  "created_at": "..."
}
The frontend now has the identifier it needs to track the simulation.
________________________________________
179. Why We Need a Simulation ID
The simulation ID becomes the central traceability key:
SIM-123
 │
 ├── Candidate
 ├── Configuration
 ├── Chemistry Run
 ├── Hamiltonian
 ├── Quantum Run
 ├── VQE Run
 ├── Iterations
 ├── Result
 └── Reference
This means every dashboard page can retrieve information about the same simulation.
________________________________________
180. Simulation Status API
GET /api/simulations/{simulation_id}
Returns the current execution state.
Example
{
  "simulation_id": "sim_123",
  "status": "VQE_RUNNING",
  "stage": "VQE_OPTIMIZATION",
  "progress": 64,
  "current_iteration": 64,
  "max_iterations": 100,
  "current_energy": -7.8812
}
________________________________________
181. Simulation State Machine
The backend will use the following canonical state machine:
                 CREATED
                    │
                    ▼
                 QUEUED
                    │
                    ▼
               PREPARING
                    │
                    ▼
          CHEMISTRY_PROCESSING
                    │
                    ▼
          HAMILTONIAN_GENERATION
                    │
                    ▼
              QUBIT_MAPPING
                    │
                    ▼
              VQE_INITIALIZING
                    │
                    ▼
               VQE_RUNNING
                    │
              ┌─────┴─────┐
              │           │
              ▼           ▼
         CONVERGED   ITERATION_LIMIT
              │           │
              └─────┬─────┘
                    ▼
              POST_PROCESSING
                    │
                    ▼
                COMPLETED
At any stage:
             ┌──────────────┐
             │    FAILED    │
             └──────────────┘
________________________________________
182. Stage vs Status
We should distinguish between status and stage.
Status
Overall lifecycle:
QUEUED
RUNNING
COMPLETED
FAILED
Stage
Specific current operation:
CHEMISTRY_PROCESSING
HAMILTONIAN_GENERATION
QUBIT_MAPPING
VQE_RUNNING
POST_PROCESSING
This makes the frontend much more informative.
________________________________________
183. Frontend Simulation Progress
The UI can display:
Simulation: LiH

✓ Candidate validated
✓ Chemistry preprocessing
✓ Hamiltonian generated
✓ Jordan-Wigner mapping
● VQE optimization
○ Post-processing
○ Complete
This is much better than simply showing:
Loading...
________________________________________
184. Result API
GET /api/simulations/{simulation_id}/results
Returns the completed result.
Example
{
  "simulation_id": "sim_123",
  "candidate": {
    "id": "lih",
    "name": "Lithium Hydride",
    "formula": "LiH"
  },
  "quantum": {
    "ground_state_energy": -7.8821,
    "qubit_count": 4,
    "iterations": 52,
    "converged": true
  },
  "reference": {
    "available": true,
    "energy": -7.8822,
    "difference": 0.0001
  },
  "status": "COMPLETED"
}
________________________________________
185. Convergence API
GET /api/simulations/{simulation_id}/convergence
Returns the VQE history.
{
  "simulation_id": "sim_123",
  "energy_history": [
    {
      "iteration": 1,
      "energy": -7.10
    },
    {
      "iteration": 2,
      "energy": -7.42
    },
    {
      "iteration": 3,
      "energy": -7.71
    }
  ]
}
The frontend converts this into the convergence graph.
________________________________________
186. Quantum Details API
GET /api/simulations/{simulation_id}/quantum
Returns the technical quantum representation.
Example:
{
  "mapping": "Jordan-Wigner",
  "qubit_count": 4,
  "fermionic_representation": {
    "available": true
  },
  "qubit_hamiltonian": {
    "term_count": 15,
    "available": true
  },
  "ansatz": {
    "name": "EfficientSU2"
  },
  "vqe": {
    "optimizer": "COBYLA"
  }
}
This supports the dedicated Quantum Processing dashboard page.
________________________________________
187. Why Raw Quantum Data Should Be Optional
The frontend does not need to download enormous raw Hamiltonian/operator data on every request.
Therefore:
Basic Result Request
        ↓
Summary only
and:
Technical Details Request
        ↓
Hamiltonian / operator information
This keeps the normal dashboard fast.
________________________________________
188. Comparison API
POST /api/comparisons
The user provides simulation IDs.
{
  "simulation_ids": [
    "sim_123",
    "sim_456"
  ]
}
Response
{
  "comparison_id": "cmp_001",
  "candidates": [
    {
      "candidate": "LiH",
      "energy": -7.8821,
      "qubits": 4,
      "iterations": 52,
      "converged": true
    },
    {
      "candidate": "H2",
      "energy": -1.1372,
      "qubits": 4,
      "iterations": 38,
      "converged": true
    }
  ]
}
The system presents computational evidence, not an arbitrary battery-quality score. 
________________________________________
189. Explanation API
If GenAI/RAG is enabled:
POST /api/explanations
{
  "simulation_id": "sim_123",
  "question": "What does this result mean?"
}
Response:
{
  "simulation_id": "sim_123",
  "answer": "...",
  "sources": []
}
The explanation layer remains separate from the VQE computation. 
________________________________________
190. API Error Model
All API errors should use a consistent structure:
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable explanation",
    "details": {},
    "simulation_id": null
  }
}
Possible error codes:
INVALID_REQUEST
CANDIDATE_NOT_FOUND
UNSUPPORTED_CANDIDATE
INVALID_STRUCTURE
CHEMISTRY_ERROR
HAMILTONIAN_ERROR
MAPPING_ERROR
QUANTUM_EXECUTION_ERROR
VQE_ERROR
VQE_NOT_CONVERGED
SIMULATION_NOT_FOUND
RESULT_NOT_AVAILABLE
INTERNAL_ERROR
________________________________________
191. Error Handling by Pipeline Stage
The API should identify exactly where failure happened.
Example:
Simulation Failed

Stage:
HAMILTONIAN_GENERATION

Error:
Unable to construct Hamiltonian for supplied configuration.

Simulation ID:
SIM-123
This is much more useful for debugging than a generic server error.
________________________________________
192. Backend Service Flow
The backend should implement:
SimulationController
        ↓
SimulationService
        ↓
SimulationOrchestrator
        │
        ├── CandidateService
        │
        ├── ChemistryService
        │
        ├── HamiltonianService
        │
        ├── QuantumService
        │
        ├── VQEService
        │
        ├── ReferenceService
        │
        └── ResultService
________________________________________
193. Simulation Orchestrator
This is the most important backend service.
Its responsibility is to coordinate the entire pipeline.
Pseudo-flow:
create_simulation(request)

    ↓

validate_request()

    ↓

create_simulation_record()

    ↓

load_candidate()

    ↓

prepare_chemistry()

    ↓

generate_hamiltonian()

    ↓

apply_jordan_wigner()

    ↓

build_ansatz()

    ↓

run_vqe()

    ↓

check_convergence()

    ↓

run_reference_if_enabled()

    ↓

calculate_comparison_metrics()

    ↓

store_results()

    ↓

mark_completed()
________________________________________
194. Chemistry Service Contract
The chemistry service should have a clean internal interface.
Conceptually:
prepare_problem(candidate, geometry, config)
returns:
{
    "molecular_data": ...,
    "integrals": ...,
    "fermionic_hamiltonian": ...
}
The exact Python implementation will depend on the final PySCF/Qiskit integration.
________________________________________
195. Quantum Service Contract
The quantum service receives the chemistry result.
Conceptually:
run_quantum_pipeline(
    fermionic_hamiltonian,
    mapping,
    ansatz,
    optimizer,
    config
)
returns:
{
    "qubit_hamiltonian": ...,
    "qubit_count": ...,
    "energy_history": ...,
    "final_energy": ...,
    "iterations": ...,
    "converged": ...
}
________________________________________
196. VQE Service Contract
The VQE engine should return structured data rather than writing directly to the database.
VQEResult(
    final_energy,
    energy_history,
    iterations,
    converged,
    parameters,
    metadata
)
The result service then persists it.
This keeps scientific computation independent of storage.
________________________________________
197. Backend Dependency Direction
The architecture should follow:
API
 ↓
Application Services
 ↓
Scientific Services
 ↓
Scientific Libraries
Not:
Frontend
 ↓
Qiskit
and not:
Database
 ↓
Scientific Algorithm
The scientific engine remains independent.
________________________________________
198. Synchronous vs Asynchronous Execution
This is an important implementation decision.
Very small simulations
For extremely small MVP demonstrations, synchronous execution may be acceptable:
POST /simulation
       ↓
Wait
       ↓
Result
Recommended architecture
However, the application should be designed around a job-based simulation model:
POST /simulation
       ↓
simulation_id
       ↓
QUEUED
       ↓
background execution
       ↓
frontend polls/status updates
       ↓
COMPLETED
Why?
Because VQE and chemistry calculations may become slower as candidate complexity increases.
This also makes future larger simulations easier to support.
________________________________________
199. Recommended MVP Execution Model
For the first implementation:
Frontend
   │
   │ POST
   ▼
FastAPI
   │
   ▼
Create Simulation
   │
   ▼
Background Simulation Task
   │
   ├── Chemistry
   ├── Hamiltonian
   ├── Mapping
   └── VQE
   │
   ▼
Database
   │
   ▼
Frontend polling
This gives us a scalable architecture without requiring a complicated distributed system.
________________________________________
200. Progress Updates
The frontend should know the current stage.
Minimum progress model:
{
  "status": "RUNNING",
  "stage": "VQE_RUNNING",
  "progress": 68,
  "current_iteration": 68,
  "max_iterations": 100
}
For future real-time updates, WebSockets/SSE can be added.
MVP: Polling is sufficient.
________________________________________
201. Frontend Polling Strategy
After:
POST /api/simulations
the frontend receives:
simulation_id
Then:
GET /api/simulations/{id}
        ↓
Wait
        ↓
GET /api/simulations/{id}
        ↓
Wait
        ↓
...
until:
COMPLETED
or:
FAILED
This is simpler and more reliable for the MVP than immediately introducing WebSockets.
________________________________________
202. Result Availability Rule
The frontend should not request final results until:
status == COMPLETED
If the user requests them earlier:
{
  "error": {
    "code": "RESULT_NOT_AVAILABLE",
    "message": "Simulation is still running."
  }
}
________________________________________
203. API Authentication
For the core hackathon MVP, authentication is not required unless the project introduces user accounts.
The source document focuses on the scientific application and does not establish an authentication requirement.
Therefore:
Authentication: Not required for core MVP.
Future multi-user deployment can add:
Authentication
Authorization
User projects
Private simulations
________________________________________
204. API Security Requirements
Even without authentication, the backend must:
•	validate all inputs 
•	restrict supported algorithms 
•	prevent arbitrary code execution 
•	prevent arbitrary filesystem access 
•	limit iteration counts 
•	limit request size 
•	sanitize candidate IDs 
•	handle exceptions safely 
The frontend must never be trusted as the source of scientific configuration validity.
________________________________________
205. API Performance Requirements
For MVP:
Candidate API
Should respond quickly because it only returns metadata.
Simulation API
Should return immediately after creating the simulation job.
Status API
Should be lightweight.
Result API
Should return summarized results quickly.
Technical Details API
Can be heavier because it may return Hamiltonian/operator information.
________________________________________
206. API Versioning
Recommended:
/api/v1/
Therefore:
/api/v1/candidates
/api/v1/simulations
/api/v1/results
This gives us room to evolve the API later without breaking the frontend.
________________________________________
207. Backend Logging
Every simulation should generate structured logs containing:
simulation_id
candidate_id
stage
status
timestamp
duration
error
Example:
SIM-123
CHEMISTRY_PROCESSING
STARTED
then:
SIM-123
CHEMISTRY_PROCESSING
COMPLETED
duration=2.41s
This will be extremely useful when debugging VQE failures.
________________________________________
208. Scientific Execution Logging
For research reproducibility, the system should record:
Candidate
Geometry
Chemistry Method
Basis
Mapping
Ansatz
Optimizer
Backend
Noise
Iterations
Tolerance
This should be tied to the simulation ID.
________________________________________
209. Complete Backend Execution
The final execution sequence is:
                  FRONTEND
                     │
                     │ POST /simulations
                     ▼
              REQUEST VALIDATOR
                     │
                     ▼
             CANDIDATE SERVICE
                     │
                     ▼
           SIMULATION CREATED
                     │
                     ▼
           SIMULATION ORCHESTRATOR
                     │
                     ▼
           ┌─────────────────────┐
           │ CHEMISTRY SERVICE   │
           └──────────┬──────────┘
                      ▼
             Molecular Data
                      │
                      ▼
             Molecular Integrals
                      │
                      ▼
              Fermionic H
                      │
                      ▼
           ┌─────────────────────┐
           │ QUANTUM SERVICE     │
           └──────────┬──────────┘
                      ▼
              Jordan-Wigner
                      │
                      ▼
              Qubit Hamiltonian
                      │
                      ▼
                   Ansatz
                      │
                      ▼
                    VQE
                 ┌────┴────┐
                 │         │
              Quantum    Classical
              Eval.      Optimizer
                 │         │
                 └────┬────┘
                      ↺
                      │
                  Convergence
                      │
                      ▼
              Ground-State Energy
                      │
                      ▼
              REFERENCE CALC
                      │
                      ▼
               RESULT SERVICE
                      │
                      ▼
                  DATABASE
                      │
                      ▼
                    API
                      │
                      ▼
                 FRONTEND
This is now the canonical backend execution flow.
________________________________________
210. API Contract Summary
Endpoint	Method	Purpose	Priority
/api/v1/candidates	GET	List candidates	P0
/api/v1/candidates/{id}	GET	Candidate details	P0
/api/v1/simulations	POST	Start simulation	P0
/api/v1/simulations/{id}	GET	Simulation status	P0
/api/v1/simulations/{id}/results	GET	Final results	P0
/api/v1/simulations/{id}/convergence	GET	VQE history	P0
/api/v1/simulations/{id}/quantum	GET	Quantum details	P1
/api/v1/comparisons	POST	Compare simulations	P1
/api/v1/explanations	POST	AI explanation	Optional
________________________________________
211. API Phase — Locked Decisions
We now have:
Locked
•	REST API 
•	Python backend 
•	simulation ID 
•	job-based simulation architecture 
•	validation layer 
•	simulation state machine 
•	chemistry/quantum service separation 
•	result persistence 
•	structured errors 
•	convergence endpoint 
•	result endpoint 
•	candidate endpoint 
Recommended
•	FastAPI 
•	/api/v1 
•	background execution 
•	polling for MVP 
•	PostgreSQL 
•	structured logging 
Future
•	WebSockets/SSE 
•	real quantum hardware 
•	authentication 
•	multi-user projects 
•	advanced distributed execution 
________________________________________
212. End-to-End Data Contract
The most important thing to remember is:
USER INPUT
      ↓
Candidate ID
Configuration
      ↓
       API
      ↓
VALIDATED REQUEST
      ↓
Simulation ID
      ↓
SCIENTIFIC ENGINE
      ↓
Raw Computational Results
      ↓
POST-PROCESSING
      ↓
STRUCTURED RESULT
      ↓
DATABASE
      ↓
API
      ↓
FRONTEND
      ↓
SCIENTIFIC VISUALIZATION
This gives us a clean boundary between the research computation and the product interface.
PRD — Phase 7: Complete Frontend UX & Page-by-Page Specification
We now move from backend/API design to the actual user experience.
I re-checked the source document before continuing. The document explicitly locks the dashboard into seven pages:
1.	Material Selection 
2.	Simulation Configuration 
3.	Running Simulation 
4.	Quantum Processing 
5.	Results 
6.	Candidate Comparison 
7.	AI Explanation 
It also explicitly requires each page to define inputs, buttons, information shown, backend interaction, and outputs. 
So we will not add random pages or keep changing the flow.
________________________________________
217. Final User Journey
The complete frontend journey is:
                    LANDING / APPLICATION
                            │
                            ▼
                ┌─────────────────────┐
                │ 1. MATERIAL         │
                │    SELECTION        │
                └──────────┬──────────┘
                           │
                           ▼
                ┌─────────────────────┐
                │ 2. SIMULATION       │
                │    CONFIGURATION    │
                └──────────┬──────────┘
                           │
                       RUN SIMULATION
                           │
                           ▼
                ┌─────────────────────┐
                │ 3. RUNNING         │
                │    SIMULATION      │
                └──────────┬──────────┘
                           │
                           ▼
                ┌─────────────────────┐
                │ 4. QUANTUM         │
                │    PROCESSING      │
                └──────────┬──────────┘
                           │
                           ▼
                ┌─────────────────────┐
                │ 5. RESULTS         │
                └──────────┬──────────┘
                           │
                     ┌─────┴─────┐
                     ▼           ▼
          ┌────────────────┐ ┌────────────────┐
          │ 6. CANDIDATE   │ │ 7. AI /        │
          │    COMPARISON  │ │ SCIENTIFIC     │
          │                │ │ EXPLANATION    │
          └────────────────┘ └────────────────┘
This is the canonical frontend flow.
________________________________________
218. Global Application Layout
The dashboard should use a consistent application shell.
The source specifically proposed a split-pane scientific-tool layout with a left control/sidebar area and a wide main results area. 
We will refine that into:
┌──────────────────────────────────────────────────────────────┐
│ LOGO / PRODUCT NAME             Simulation ID   User/Status  │
├──────────────┬───────────────────────────────────────────────┤
│              │                                               │
│   SIDEBAR    │               MAIN CONTENT                    │
│              │                                               │
│ 1 Material   │                                               │
│ 2 Configure  │                                               │
│ 3 Running    │                                               │
│ 4 Quantum    │                                               │
│ 5 Results    │                                               │
│ 6 Compare    │                                               │
│ 7 Explain    │                                               │
│              │                                               │
│              │                                               │
└──────────────┴───────────────────────────────────────────────┘
________________________________________
219. Global Sidebar
The sidebar should provide navigation through the seven stages.
Navigation
● 01  Material
○ 02  Configure
○ 03  Running
○ 04  Quantum
○ 05  Results
○ 06  Compare
○ 07  Explain
The active page gets a strong visual indicator.
Completed pages can show:
✓
Unavailable future pages remain disabled until their prerequisite data exists.
________________________________________
220. Global Header
The header should contain:
Left
Product logo/name
Center/Right
•	current candidate 
•	simulation ID 
•	simulation status 
Example:
Candidate: LiH
Simulation: SIM-001
Status: VQE Running
Optional
•	Help 
•	Scientific documentation 
•	Settings 
We should keep the header clean rather than filling it with unnecessary controls.
________________________________________
221. Global Design Language
The visual direction should feel like:
Scientific research platform + modern AI dashboard
Not:
Generic SaaS admin panel.
Recommended characteristics
•	dark or deep scientific navigation 
•	light main workspace 
•	strong typography 
•	subtle grid/background 
•	restrained gradients 
•	clean cards 
•	technical data visualization 
•	scientific notation where appropriate 
•	clear status indicators 
The interface should communicate:
precision + research + computational intelligence.
________________________________________
222. Page 1 — Material Selection
Purpose
Allow the researcher to select what system they want to investigate.
This is the first actual input stage.
The source explicitly says users should not manually enter atomic coordinates, Hamiltonians, Pauli operators, Jordan-Wigner equations, or quantum gates. Instead, they interact through a higher-level material/candidate interface. 
________________________________________
223. Page 1 Layout
┌──────────────────────────────────────────────────────────────┐
│ Material Selection                                           │
│ Choose the candidate system to evaluate                      │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ Search candidates                                            │
│ ┌──────────────────────────────────────────────────────────┐ │
│ │ Search material / formula...                         🔍 │ │
│ └──────────────────────────────────────────────────────────┘ │
│                                                              │
│ ┌───────────────┐ ┌───────────────┐ ┌───────────────┐       │
│ │ H₂            │ │ LiH           │ │ Candidate C   │       │
│ │ Molecular     │ │ Molecular     │ │ ...           │       │
│ │ System        │ │ System        │ │               │       │
│ │               │ │               │ │               │       │
│ │ Supported ✓   │ │ Supported ✓   │ │ Experimental  │       │
│ │ [Select]      │ │ [Select]      │ │ [Select]      │       │
│ └───────────────┘ └───────────────┘ └───────────────┘       │
│                                                              │
├──────────────────────────┬───────────────────────────────────┤
│ Selected Candidate       │ Structure / Information           │
│                          │                                   │
│ LiH                      │ Formula: LiH                      │
│ Lithium Hydride          │ Atoms: 2                          │
│                          │ Geometry: Available               │
│                          │ Simulation: Supported             │
│                          │                                   │
│                          │ [Continue to Configuration →]     │
└──────────────────────────┴───────────────────────────────────┘
________________________________________
224. Page 1 — User Inputs
The user can provide:
Required
•	candidate/material selection 
Optional
•	search query 
•	candidate category/filter 
The source's examples include a target molecule such as H₂ or LiH. 
________________________________________
225. Page 1 — What User Does NOT Enter
The user does not manually enter:
❌ Atomic coordinates
❌ Electron configuration
❌ Hamiltonian
❌ Pauli operators
❌ Jordan-Wigner equations
❌ Quantum gates
Those are generated/prepared by the backend. 
This is a major UX principle.
________________________________________
226. Page 1 — Candidate Card
Each candidate card should show:
Candidate Name
Chemical Formula
Candidate Type
Status
Structure Available
Simulation Compatibility
Example:
LiH
Lithium Hydride

Molecular System

✓ Chemistry Supported
✓ VQE Supported

[SELECT]
________________________________________
227. Page 1 — Candidate Details
After selecting a candidate:
Selected Candidate
────────────────────────
Name
Formula
Structure
Atoms
Geometry
Charge
Spin
Simulation compatibility
Only information actually available for the candidate should be displayed.
We should not invent material properties.
________________________________________
228. Page 1 — Backend Interaction
When page loads:
GET /api/v1/candidates
When user selects candidate:
GET /api/v1/candidates/{candidate_id}
The frontend then stores:
selectedCandidateId
________________________________________
229. Page 1 — Continue Button
Primary CTA:
Continue to Configuration →
Disabled until a valid supported candidate is selected.
________________________________________
230. Page 1 — Error State
If candidate loading fails:
Unable to load candidate library.

Please retry.

[Retry]
If candidate is unsupported:
This candidate is not currently supported
by the simulation pipeline.

[Choose another candidate]
________________________________________
231. Page 2 — Simulation Configuration
Purpose
Allow the user to define how the simulation should be performed.
The source specifically discusses:
•	ansatz 
•	classical optimizer 
•	iteration count 
•	backend/simulator 
•	noise toggle. 
________________________________________
232. Page 2 Layout
┌──────────────────────────────────────────────────────────────┐
│ Simulation Configuration                                    │
│ Configure the quantum chemistry calculation                 │
├──────────────────────────┬───────────────────────────────────┤
│ SELECTED CANDIDATE       │ CONFIGURATION                    │
│                          │                                   │
│ LiH                      │ Ansatz                            │
│ Lithium Hydride          │ ┌───────────────────────────────┐ │
│                          │ │ EfficientSU2              ▼ │ │
│ Structure ✓              │ └───────────────────────────────┘ │
│ Supported ✓              │                                   │
│                          │ Optimizer                         │
│                          │ ┌───────────────────────────────┐ │
│                          │ │ COBYLA                     ▼ │ │
│                          │ └───────────────────────────────┘ │
│                          │                                   │
│                          │ Maximum Iterations               │
│                          │ [ 100                         ]   │
│                          │                                   │
│                          │ Backend                           │
│                          │ [ Aer Simulator              ▼ ] │
│                          │                                   │
│                          │ Noise Simulation                  │
│                          │ [ OFF ●──────── ]                 │
│                          │                                   │
│                          │ Convergence Tolerance             │
│                          │ [ 0.000001                    ]  │
│                          │                                   │
│                          │ [ ← Back ] [ Run Simulation → ]  │
└──────────────────────────┴───────────────────────────────────┘
________________________________________
233. Configuration — Ansatz
Dropdown:
Ansatz
──────────────
EfficientSU2
UCCSD
The source discusses EfficientSU2 and UCCSD as possible ansatz choices. 
The final supported options depend on the implementation.
________________________________________
234. Configuration — Optimizer
Dropdown:
Optimizer
──────────────
COBYLA
SPSA
The source explicitly discusses both. 
________________________________________
235. Configuration — Iterations
Input:
Maximum Iterations
[ 100 ]
Validation:
Minimum > 0
Maximum limited by backend policy
We should not let the frontend permit an absurdly large value that could overload the backend.
________________________________________
236. Configuration — Backend
For MVP:
Backend
──────────────
Aer Simulator
Potential future:
Real Quantum Hardware
but it should not be displayed as an active option unless implemented.
________________________________________
237. Configuration — Noise
Toggle:
Noise Simulation

OFF
or:
ON
The source discusses noisy simulation using Qiskit Aer primitives to mimic behavior of physical hardware. 
________________________________________
238. Configuration — Advanced Settings
We should not expose every technical chemistry parameter by default.
Instead:
Advanced Settings ▼
could later expose things such as:
•	charge 
•	multiplicity 
•	basis set 
The source identifies these as backend technical inputs, not necessarily ordinary user inputs. 
For the first frontend version, keep them hidden unless required.
________________________________________
239. Page 2 — Validation
Before running:
Candidate ✓
Ansatz ✓
Optimizer ✓
Iterations ✓
Backend ✓
Tolerance ✓
If invalid:
⚠ Please correct the highlighted configuration.
________________________________________
240. Page 2 — Backend Interaction
This page does not run the simulation yet.
It prepares the request:
Candidate ID
+
Simulation Configuration
Then:
POST /api/v1/simulations
The backend returns:
simulation_id
status = QUEUED
________________________________________
241. Page 3 — Running Simulation
Purpose
This page answers:
“What is the system doing right now?”
It is a process-monitoring page.
________________________________________
242. Page 3 Layout
┌──────────────────────────────────────────────────────────────┐
│ Running Simulation                                          │
│ Simulation SIM-001                                          │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│                    ● VQE SIMULATION RUNNING                  │
│                                                              │
│                    64 / 100 evaluations                      │
│                                                              │
│ ███████████████████████████░░░░░░░░░░░░                    │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ Pipeline                                                     │
│                                                              │
│ ✓ Candidate Validation                                      │
│ ✓ Chemistry Preprocessing                                   │
│ ✓ Hamiltonian Generation                                    │
│ ✓ Jordan-Wigner Mapping                                     │
│ ● VQE Optimization                                          │
│ ○ Post Processing                                           │
│ ○ Complete                                                  │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ Current Information                                         │
│                                                              │
│ Current Energy          -7.8812                              │
│ Iteration               64                                   │
│ Backend                 Aer Simulator                       │
│ Status                  Running                             │
│                                                              │
│                         [ View Quantum Processing ]          │
└──────────────────────────────────────────────────────────────┘
________________________________________
243. Page 3 — Why This Page Exists
Without this page, the user clicks:
Run
and then sees a blank/loading screen.
Instead, we expose the actual scientific workflow:
Chemistry
   ↓
Hamiltonian
   ↓
Mapping
   ↓
VQE
This directly reflects the backend pipeline defined in the PRD.
________________________________________
244. Page 3 — Status Stages
The UI should use the exact backend stages:
QUEUED
PREPARING
CHEMISTRY_PROCESSING
HAMILTONIAN_GENERATION
QUBIT_MAPPING
VQE_INITIALIZING
VQE_RUNNING
POST_PROCESSING
COMPLETED
Failure:
FAILED
________________________________________
245. Page 3 — Backend Interaction
The frontend repeatedly calls:
GET /api/v1/simulations/{simulation_id}
The response updates:
•	status 
•	stage 
•	progress 
•	current iteration 
•	current energy 
________________________________________
246. Page 3 — Loading State
Before processing starts:
Simulation queued...

Waiting for computation to begin.
________________________________________
247. Page 3 — Failure State
If the simulation fails:
┌────────────────────────────────────────┐
│ Simulation Failed                      │
│                                        │
│ Stage: Hamiltonian Generation          │
│                                        │
│ Unable to construct the Hamiltonian    │
│ for the selected configuration.        │
│                                        │
│ [View Details] [Return to Configure]   │
└────────────────────────────────────────┘
No fake successful result should ever be displayed.
________________________________________
248. Page 4 — Quantum Processing
Purpose
This page explains what happened inside the scientific engine.
It is primarily an educational/technical visualization.
The source explicitly requires the workflow:
Molecular representation
→ Hamiltonian
→ Fermionic representation
→ Jordan-Wigner
→ Qubit Hamiltonian
→ Ansatz
→ VQE
and the dashboard page specifically called Quantum Processing. 
________________________________________
249. Page 4 Layout
┌──────────────────────────────────────────────────────────────┐
│ Quantum Processing                                          │
│ From molecular system to variational quantum evaluation     │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  MOLECULE                                                    │
│     │                                                        │
│     ▼                                                        │
│  ELECTRONIC STRUCTURE                                        │
│     │                                                        │
│     ▼                                                        │
│  MOLECULAR INTEGRALS                                         │
│     │                                                        │
│     ▼                                                        │
│  FERMIONIC HAMILTONIAN                                       │
│     │                                                        │
│     ▼                                                        │
│  JORDAN-WIGNER                                               │
│     │                                                        │
│     ▼                                                        │
│  QUBIT HAMILTONIAN                                           │
│     │                                                        │
│     ▼                                                        │
│  ANSATZ                                                      │
│     │                                                        │
│     ▼                                                        │
│  QUANTUM CIRCUIT                                             │
│     │                                                        │
│     ▼                                                        │
│  MEASUREMENT                                                 │
│     │                                                        │
│     ▼                                                        │
│  EXPECTATION VALUE                                           │
│     │                                                        │
│     ▼                                                        │
│  VQE + CLASSICAL OPTIMIZER                                   │
│                                                              │
└──────────────────────────────────────────────────────────────┘
________________________________________
250. Page 4 — Molecular Representation Card
Show:
Molecular System

Formula: LiH
Atoms: 2
Charge: ...
Multiplicity: ...
Geometry: Available
The source specifically identifies atoms, atomic numbers, electron count, molecular geometry, coordinates, charge, spin, and orbitals as relevant molecular representation information. 
________________________________________
251. Page 4 — Hamiltonian Card
Display:
Electronic Hamiltonian

One-electron terms
Two-electron terms
Electron-electron interaction
The page should provide a simple explanation rather than dumping equations everywhere.
________________________________________
252. Page 4 — Jordan-Wigner Card
Show:
FERMIONIC REPRESENTATION
          ↓
     Jordan-Wigner
          ↓
   QUBIT REPRESENTATION
And a small explanation:
Mathematical mapping from fermionic operators to qubit/Pauli operators.
Do not say:
“Electrons are converted into qubits.”
The source explicitly requires this scientific distinction. 
________________________________________
253. Page 4 — Qubit Card
Display:
Qubit Representation

Qubits: 4
Mapping: Jordan-Wigner
Hamiltonian Terms: 15
The exact numbers come from the backend and should never be hardcoded.
________________________________________
254. Page 4 — VQE Card
Display:
VQE

Ansatz: EfficientSU2
Optimizer: COBYLA
Iterations: 52
Status: Converged
________________________________________
255. Page 4 — Backend Interaction
Calls:
GET /api/v1/simulations/{id}/quantum
and optionally:
GET /api/v1/simulations/{id}/convergence
________________________________________
256. Page 5 — Results
Purpose
This is the most important page for the final result.
The source explicitly identifies:
•	ground-state energy 
•	convergence 
•	iteration count 
•	qubit count 
•	simulation status 
as primary outputs. 
The source also proposes a convergence chart and comparison against an exact classical reference. 
________________________________________
257. Page 5 Layout
┌──────────────────────────────────────────────────────────────┐
│ Simulation Results                                          │
│ LiH • SIM-001 • Completed                                   │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ ┌────────────────┐ ┌────────────────┐ ┌───────────────────┐ │
│ │ Ground-State   │ │ Convergence    │ │ Qubits            │ │
│ │ Energy         │ │                │ │                   │ │
│ │                │ │ ✓ Converged    │ │ 4                 │ │
│ │ -7.8821        │ │                │ │                   │ │
│ └────────────────┘ └────────────────┘ └───────────────────┘ │
│                                                              │
│ ┌────────────────┐ ┌──────────────────────────────────────┐ │
│ │ Iterations     │ │                                      │ │
│ │                │ │          ENERGY CONVERGENCE          │ │
│ │ 52             │ │                                      │ │
│ └────────────────┘ │       ╲                              │ │
│                    │        ╲____                         │ │
│                    │             ╲______                  │ │
│                    │                                      │ │
│                    └──────────────────────────────────────┘ │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ Reference Comparison                                        │
│                                                              │
│ VQE Energy       -7.8821                                    │
│ Reference       -7.8822                                    │
│ Difference       0.0001                                     │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ [Compare Candidate]        [Explain Result]                 │
└──────────────────────────────────────────────────────────────┘
________________________________________
258. Results — Primary Metric
The largest visual element should be:
Estimated Ground-State Energy
The source explicitly identifies this as the primary goal/output of VQE. 
________________________________________
259. Results — Convergence
Chart:
Y-axis → Energy
X-axis → Evaluation / Iteration
The source specifically describes this chart. 
The user should be able to visually see whether the optimization stabilized.
________________________________________
260. Results — Reference Comparison
If a classical reference exists:
VQE Result
     ↓
Reference
     ↓
Difference
The source gives NumPyMinimumEigensolver as an example of a classical reference for small systems. 
________________________________________
261. Results — Scientific Interpretation
Below the metrics:
What does this mean?
Example:
The VQE optimization converged after 52 iterations.
The reported energy is the estimated ground-state energy
for the modeled LiH system under the selected computational
configuration.

This result provides quantum-chemical information about the
modeled system. It does not by itself determine complete
battery performance.
That limitation is mandatory in the source. 
________________________________________
262. Results — Important Don'ts
Never display:
Battery Quality: 94%
or:
Battery Performance: Excellent
from ground-state energy alone.
The source explicitly prohibits treating ground-state energy as a direct measure of battery performance. 
________________________________________
263. Page 6 — Candidate Comparison
Purpose
Allow the researcher to compare multiple computational candidates.
The source explicitly includes candidate comparison as part of the dashboard and the overall materials-discovery workflow. 
________________________________________
264. Page 6 Layout
┌──────────────────────────────────────────────────────────────┐
│ Candidate Comparison                                        │
│ Compare completed simulation results                         │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ Select simulations                                           │
│                                                              │
│ ☑ LiH — SIM-001                                             │
│ ☑ H₂  — SIM-002                                             │
│ ☐ Candidate C — SIM-003                                    │
│                                                              │
│ [Compare Selected]                                          │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ Metric              LiH              H₂                     │
│ ─────────────────────────────────────────────────────────── │
│ Ground Energy       -7.8821          -1.1372                │
│ Qubits              4                4                     │
│ Iterations          52               38                    │
│ Converged           ✓                ✓                     │
│ Reference           Available        Available              │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ Energy Comparison                                           │
│                                                              │
│       █                                                     │
│       █        █                                            │
│       █        █                                            │
│ ─────────────────────────────────────────────────────────── │
│        LiH      H₂                                          │
│                                                              │
└──────────────────────────────────────────────────────────────┘
________________________________________
265. Comparison — What Should Be Compared?
For MVP:
•	ground-state energy 
•	convergence 
•	iteration count 
•	qubit count 
•	reference difference where available 
•	simulation configuration 
These are actual computational outputs discussed in the project.
________________________________________
266. Comparison — What Should NOT Be Compared
Do not automatically create:
Battery Score
Safety Score
Commercial Score
Best Battery
unless a validated scientific methodology is subsequently defined.
The source explicitly warns against arbitrary/fake scoring. 
________________________________________
267. Comparison — Selection UX
User clicks:
+ Add Candidate
Then chooses completed simulations.
Only compatible/comparable results should be allowed.
For example:
⚠ Simulation still running
should prevent comparison.
________________________________________
268. Comparison — Backend Interaction
Request:
POST /api/v1/comparisons
with:
{
  "simulation_ids": [
    "sim_001",
    "sim_002"
  ]
}
Backend returns normalized comparison data.
________________________________________
269. Page 7 — AI / Scientific Explanation
Purpose
This page provides an understandable explanation of the computational result.
Important:
AI explanation is not the quantum calculation.
The source explicitly separates RAG/GenAI from VQE. 
________________________________________
270. Page 7 Layout
┌──────────────────────────────────────────────────────────────┐
│ AI / Scientific Explanation                                 │
│ Understand the computational result                         │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ Simulation Context                                          │
│ Candidate: LiH                                              │
│ Energy: -7.8821                                             │
│ Status: Converged                                           │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ Ask about this result                                       │
│                                                              │
│ ┌──────────────────────────────────────────────────────────┐ │
│ │ What does this ground-state energy mean?              │ │
│ └──────────────────────────────────────────────────────────┘ │
│                                             [Ask AI →]      │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ Scientific Explanation                                      │
│                                                              │
│ The VQE algorithm estimated the minimum energy of the       │
│ modeled quantum system under the selected configuration...  │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ What this result tells you                                  │
│                                                              │
│ ✓ Quantum-mechanical information about the modeled system   │
│ ✓ Optimization/convergence behavior                         │
│                                                              │
│ What this result does NOT tell you                          │
│                                                              │
│ ✕ Complete battery performance                              │
│ ✕ Cycle life                                               │
│ ✕ Commercial viability                                      │
│ ✕ Experimental validation                                  │
│                                                              │
└──────────────────────────────────────────────────────────────┘
________________________________________
271. AI Explanation — User Input
The only user input required is:
A natural-language question about the simulation/result.
Examples:
What does the ground-state energy mean?

Why did the simulation converge?

What is Jordan-Wigner doing here?

Why are qubits required?

How does this result relate to material research?
________________________________________
272. AI Explanation — RAG Architecture
If RAG is enabled:
User Question
      ↓
Retriever
      ↓
Scientific Papers
Material Information
Knowledge Base
      ↓
Relevant Context
      ↓
LLM
      ↓
Grounded Explanation
This is exactly the RAG architecture requested in the source. 
________________________________________
273. AI Explanation — Critical Boundary
The AI must not claim:
“This material will definitely produce a better battery.”
Instead:
“The simulation provides computational evidence about the modeled quantum system. Additional calculations and experimental validation are required to assess practical battery performance.”
This follows the project's explicit scientific-accuracy requirements. 
________________________________________
274. AI Explanation — Backend Interaction
Request:
POST /api/v1/explanations
Payload:
{
  "simulation_id": "sim_001",
  "question": "What does the result mean?"
}
Backend:
Simulation Result
      +
Scientific Context
      +
Optional Retrieved Knowledge
      ↓
Explanation Engine
________________________________________
275. Global Navigation Rules
The pages should not all be freely accessible at all times.
Before candidate selection
Material ✓
Configuration 🔒
Running 🔒
Quantum 🔒
Results 🔒
Comparison 🔒
Explanation 🔒
After configuration
Material ✓
Configuration ✓
Running → active
Quantum 🔒
Results 🔒
After completion
Material ✓
Configuration ✓
Running ✓
Quantum ✓
Results ✓
Comparison ✓
Explanation ✓
________________________________________
276. Navigation After Simulation
Once a simulation completes:
Results
  │
  ├──→ Compare Candidate
  │
  └──→ Explain Result
This makes the application flow natural.
________________________________________
277. Global Loading States
Every page interacting with the backend must have explicit loading states.
Example:
Loading candidate library...
not an empty screen.
For results:
Loading simulation results...
For AI:
Generating scientific explanation...
________________________________________
278. Global Empty States
Example — no comparison:
No candidates selected.

Select at least two completed simulations
to compare their computational results.
Example — no explanation:
Ask a question about the simulation to
generate a scientific explanation.
________________________________________
279. Global Error States
Every error should contain:
What happened
Why it happened if known
What the user can do next
Example:
Unable to retrieve simulation results.

The simulation may still be running.

[Check Status]
________________________________________
280. Global Responsive Behavior
Desktop is the primary target because this is a research dashboard.
However:
Desktop
Sidebar + Main Content
Tablet
Collapsed Sidebar
Main Content
Mobile
Top Navigation
Stacked Cards
The core functionality should remain accessible, but mobile does not need to be the primary design target.
________________________________________
281. Frontend ↔ API Mapping
Page	API
Material Selection	GET /candidates
Candidate Details	GET /candidates/{id}
Configuration	No computation API until Run
Running Simulation	GET /simulations/{id}
Quantum Processing	GET /simulations/{id}/quantum
Results	GET /simulations/{id}/results
Convergence	GET /simulations/{id}/convergence
Comparison	POST /comparisons
AI Explanation	POST /explanations
________________________________________
282. Complete Frontend State Flow
                    selectedCandidate
                           │
                           ▼
                    configuration
                           │
                           ▼
                    simulationId
                           │
                           ▼
                       status
                           │
                           ▼
                  simulationProgress
                           │
                           ▼
                    quantumDetails
                           │
                           ▼
                       results
                           │
                ┌──────────┴──────────┐
                ▼                     ▼
            comparison           explanation
________________________________________
283. Exact User Input vs Backend Output
This distinction is critical and directly required by the source. 
User provides
Candidate
Simulation settings
Algorithm settings
Iteration limit
Backend/simulator
Noise option
Backend generates/prepares
Atomic structure
Geometry
Electronic structure
Molecular integrals
Hamiltonian
Fermionic representation
Jordan-Wigner mapping
Qubit Hamiltonian
Quantum circuit
Measurements
Expectation values
VQE iterations
Ground-state energy
Convergence
________________________________________
284. Complete Frontend User Flow
USER
 │
 ▼
PAGE 1
Select Material
 │
 │ Continue
 ▼
PAGE 2
Configure Simulation
 │
 │ Run Simulation
 ▼
PAGE 3
Monitor Execution
 │
 │ Automatically progresses
 ▼
PAGE 4
Quantum Processing
 │
 │ Simulation completed
 ▼
PAGE 5
Results
 │
 ├───────────────┐
 ▼               ▼
PAGE 6           PAGE 7
Comparison       AI Explanation
This is the final frontend flow.
________________________________________
285. Visual Hierarchy of the Application
The product should prioritize information in this order:
Level 1 — Primary
Ground-State Energy
Simulation Status
Convergence
Level 2 — Computational Evidence
Iterations
Qubits
Reference Difference
Quantum Pipeline
Level 3 — Technical Details
Hamiltonian
Mapping
Ansatz
Optimizer
Geometry
Level 4 — Educational
AI Explanation
RAG
Scientific Context
This prevents the UI from becoming overwhelmed by quantum-computing terminology.
________________________________________
286. What the Judge Should Understand Within 30 Seconds
The dashboard should visually communicate:
1. We selected a candidate.
          ↓
2. We converted its chemistry into a quantum problem.
          ↓
3. VQE optimized the quantum state.
          ↓
4. We obtained an energy estimate.
          ↓
5. We can compare candidates.
          ↓
6. The result informs research;
   it does not replace laboratory validation.
This matches the source's requested judge-oriented explanation while avoiding exaggerated claims. 
________________________________________
287. Frontend MVP Definition
MUST HAVE
Page 1
•	Candidate library 
•	Candidate selection 
Page 2
•	Ansatz 
•	Optimizer 
•	Iterations 
•	Backend 
•	Noise 
Page 3
•	Simulation status 
•	Progress 
•	Pipeline stages 
Page 4
•	Quantum pipeline visualization 
•	Qubit information 
•	VQE information 
Page 5
•	Ground-state energy 
•	Convergence chart 
•	Iteration count 
•	Qubit count 
•	Status 
•	Reference comparison where available 
Page 6
•	Candidate comparison 
Page 7
•	Scientific explanation 
________________________________________
288. Frontend SHOULD HAVE
•	molecular visualization 
•	interactive convergence chart 
•	technical Hamiltonian viewer 
•	richer comparison charts 
•	noise visualization 
•	scientific tooltips 
•	advanced settings panel 
________________________________________
289. Frontend OPTIONAL
•	RAG 
•	GenAI chat 
•	AI candidate suggestions 
•	interactive molecular 3D viewer 
•	advanced knowledge explorer 
________________________________________
290. Frontend FUTURE
•	real quantum hardware monitoring 
•	experimental/laboratory integration 
•	large-scale material visualization 
•	physical synthesis tracking 
•	experimental result feedback loop 
The source explicitly places advanced material simulation and experimental/real-world validation later in the roadmap. 
________________________________________
291. Final Frontend Architecture
┌─────────────────────────────────────────────────────────────┐
│                    RESEARCH DASHBOARD                      │
├──────────────────┬──────────────────────────────────────────┤
│                  │                                          │
│    SIDEBAR       │               PAGE                       │
│                  │                                          │
│ 01 Material      │  Candidate / Configuration /             │
│ 02 Configure     │  Simulation / Quantum / Results /        │
│ 03 Running       │  Comparison / Explanation               │
│ 04 Quantum       │                                          │
│ 05 Results       │                                          │
│ 06 Compare       │                                          │
│ 07 Explain       │                                          │
│                  │                                          │
└──────────────────┴──────────────────────────────────────────┘
                         │
                         ▼
                    REST API
                         │
                         ▼
                  PYTHON BACKEND
                         │
              ┌──────────┴──────────┐
              ▼                     ▼
        CHEMISTRY ENGINE       QUANTUM ENGINE
              │                     │
              └──────────┬──────────┘
                         ▼
                       VQE
                         │
                         ▼
                      RESULTS
                         │
                         ▼
                    DASHBOARD
________________________________________
292. Phase 7 Complete
We now have a complete page-by-page frontend specification for the exact seven pages supported by the source:
#	Page	Primary Purpose
1	Material Selection	Choose candidate
2	Simulation Configuration	Configure computation
3	Running Simulation	Monitor execution
4	Quantum Processing	Understand quantum pipeline
5	Results	View computational result
6	Candidate Comparison	Compare simulations
7	AI Explanation	Understand the result
The source explicitly defines this seven-page dashboard structure. 
________________________________________
Where We Stand
We now have a very substantial PRD foundation:
PHASE 1
Product Definition
        ↓
PHASE 2
Functional Requirements
        ↓
PHASE 3
Scientific / Quantum Architecture
        ↓
PHASE 4
System / Technical Architecture
        ↓
PHASE 5
Database / Data Model
        ↓
PHASE 6
API / Backend Execution
        ↓
PHASE 7
Frontend UX / 7 Pages
Next: Phase 8 — AI + Quantum + RAG Architecture
This is where we will separate the three intelligence layers properly:
                    CANDIDATE SPACE
                          │
                          ▼
                    ┌───────────┐
                    │  AI / ML  │
                    └─────┬─────┘
                          │
                    Candidate
                    Generation
                          │
                          ▼
                 Classical Screening
                          │
                          ▼
                    Candidate
                     Shortlist
                          │
                          ▼
                 ┌─────────────────┐
                 │ Quantum         │
                 │ Chemistry       │
                 └────────┬────────┘
                          │
                         VQE
                          │
                          ▼
                 Electronic / Energy
                    Evaluation
                          │
                          ▼
                    Comparison
                          │
                          ▼
                 Human Validation


Separately:

User Question
      ↓
    RAG
      ↓
Scientific Knowledge
      ↓
    LLM
      ↓
Scientific Explanation
PRD — Phase 7: Complete Frontend UX & Page-by-Page Specification
We now move from backend/API design to the actual user experience.
I re-checked the source document before continuing. The document explicitly locks the dashboard into seven pages:
1.	Material Selection 
2.	Simulation Configuration 
3.	Running Simulation 
4.	Quantum Processing 
5.	Results 
6.	Candidate Comparison 
7.	AI Explanation 
It also explicitly requires each page to define inputs, buttons, information shown, backend interaction, and outputs. 
So we will not add random pages or keep changing the flow.
________________________________________
217. Final User Journey
The complete frontend journey is:
                    LANDING / APPLICATION
                            │
                            ▼
                ┌─────────────────────┐
                │ 1. MATERIAL         │
                │    SELECTION        │
                └──────────┬──────────┘
                           │
                           ▼
                ┌─────────────────────┐
                │ 2. SIMULATION       │
                │    CONFIGURATION    │
                └──────────┬──────────┘
                           │
                       RUN SIMULATION
                           │
                           ▼
                ┌─────────────────────┐
                │ 3. RUNNING         │
                │    SIMULATION      │
                └──────────┬──────────┘
                           │
                           ▼
                ┌─────────────────────┐
                │ 4. QUANTUM         │
                │    PROCESSING      │
                └──────────┬──────────┘
                           │
                           ▼
                ┌─────────────────────┐
                │ 5. RESULTS         │
                └──────────┬──────────┘
                           │
                     ┌─────┴─────┐
                     ▼           ▼
          ┌────────────────┐ ┌────────────────┐
          │ 6. CANDIDATE   │ │ 7. AI /        │
          │    COMPARISON  │ │ SCIENTIFIC     │
          │                │ │ EXPLANATION    │
          └────────────────┘ └────────────────┘
This is the canonical frontend flow.
________________________________________
218. Global Application Layout
The dashboard should use a consistent application shell.
The source specifically proposed a split-pane scientific-tool layout with a left control/sidebar area and a wide main results area. 
We will refine that into:
┌──────────────────────────────────────────────────────────────┐
│ LOGO / PRODUCT NAME             Simulation ID   User/Status  │
├──────────────┬───────────────────────────────────────────────┤
│              │                                               │
│   SIDEBAR    │               MAIN CONTENT                    │
│              │                                               │
│ 1 Material   │                                               │
│ 2 Configure  │                                               │
│ 3 Running    │                                               │
│ 4 Quantum    │                                               │
│ 5 Results    │                                               │
│ 6 Compare    │                                               │
│ 7 Explain    │                                               │
│              │                                               │
│              │                                               │
└──────────────┴───────────────────────────────────────────────┘
________________________________________
219. Global Sidebar
The sidebar should provide navigation through the seven stages.
Navigation
● 01  Material
○ 02  Configure
○ 03  Running
○ 04  Quantum
○ 05  Results
○ 06  Compare
○ 07  Explain
The active page gets a strong visual indicator.
Completed pages can show:
✓
Unavailable future pages remain disabled until their prerequisite data exists.
________________________________________
220. Global Header
The header should contain:
Left
Product logo/name
Center/Right
•	current candidate 
•	simulation ID 
•	simulation status 
Example:
Candidate: LiH
Simulation: SIM-001
Status: VQE Running
Optional
•	Help 
•	Scientific documentation 
•	Settings 
We should keep the header clean rather than filling it with unnecessary controls.
________________________________________
221. Global Design Language
The visual direction should feel like:
Scientific research platform + modern AI dashboard
Not:
Generic SaaS admin panel.
Recommended characteristics
•	dark or deep scientific navigation 
•	light main workspace 
•	strong typography 
•	subtle grid/background 
•	restrained gradients 
•	clean cards 
•	technical data visualization 
•	scientific notation where appropriate 
•	clear status indicators 
The interface should communicate:
precision + research + computational intelligence.
________________________________________
222. Page 1 — Material Selection
Purpose
Allow the researcher to select what system they want to investigate.
This is the first actual input stage.
The source explicitly says users should not manually enter atomic coordinates, Hamiltonians, Pauli operators, Jordan-Wigner equations, or quantum gates. Instead, they interact through a higher-level material/candidate interface. 
________________________________________
223. Page 1 Layout
┌──────────────────────────────────────────────────────────────┐
│ Material Selection                                           │
│ Choose the candidate system to evaluate                      │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ Search candidates                                            │
│ ┌──────────────────────────────────────────────────────────┐ │
│ │ Search material / formula...                         🔍 │ │
│ └──────────────────────────────────────────────────────────┘ │
│                                                              │
│ ┌───────────────┐ ┌───────────────┐ ┌───────────────┐       │
│ │ H₂            │ │ LiH           │ │ Candidate C   │       │
│ │ Molecular     │ │ Molecular     │ │ ...           │       │
│ │ System        │ │ System        │ │               │       │
│ │               │ │               │ │               │       │
│ │ Supported ✓   │ │ Supported ✓   │ │ Experimental  │       │
│ │ [Select]      │ │ [Select]      │ │ [Select]      │       │
│ └───────────────┘ └───────────────┘ └───────────────┘       │
│                                                              │
├──────────────────────────┬───────────────────────────────────┤
│ Selected Candidate       │ Structure / Information           │
│                          │                                   │
│ LiH                      │ Formula: LiH                      │
│ Lithium Hydride          │ Atoms: 2                          │
│                          │ Geometry: Available               │
│                          │ Simulation: Supported             │
│                          │                                   │
│                          │ [Continue to Configuration →]     │
└──────────────────────────┴───────────────────────────────────┘
________________________________________
224. Page 1 — User Inputs
The user can provide:
Required
•	candidate/material selection 
Optional
•	search query 
•	candidate category/filter 
The source's examples include a target molecule such as H₂ or LiH. 
________________________________________
225. Page 1 — What User Does NOT Enter
The user does not manually enter:
❌ Atomic coordinates
❌ Electron configuration
❌ Hamiltonian
❌ Pauli operators
❌ Jordan-Wigner equations
❌ Quantum gates
Those are generated/prepared by the backend. 
This is a major UX principle.
________________________________________
226. Page 1 — Candidate Card
Each candidate card should show:
Candidate Name
Chemical Formula
Candidate Type
Status
Structure Available
Simulation Compatibility
Example:
LiH
Lithium Hydride

Molecular System

✓ Chemistry Supported
✓ VQE Supported

[SELECT]
________________________________________
227. Page 1 — Candidate Details
After selecting a candidate:
Selected Candidate
────────────────────────
Name
Formula
Structure
Atoms
Geometry
Charge
Spin
Simulation compatibility
Only information actually available for the candidate should be displayed.
We should not invent material properties.
________________________________________
228. Page 1 — Backend Interaction
When page loads:
GET /api/v1/candidates
When user selects candidate:
GET /api/v1/candidates/{candidate_id}
The frontend then stores:
selectedCandidateId
________________________________________
229. Page 1 — Continue Button
Primary CTA:
Continue to Configuration →
Disabled until a valid supported candidate is selected.
________________________________________
230. Page 1 — Error State
If candidate loading fails:
Unable to load candidate library.

Please retry.

[Retry]
If candidate is unsupported:
This candidate is not currently supported
by the simulation pipeline.

[Choose another candidate]
________________________________________
231. Page 2 — Simulation Configuration
Purpose
Allow the user to define how the simulation should be performed.
The source specifically discusses:
•	ansatz 
•	classical optimizer 
•	iteration count 
•	backend/simulator 
•	noise toggle. 
________________________________________
232. Page 2 Layout
┌──────────────────────────────────────────────────────────────┐
│ Simulation Configuration                                    │
│ Configure the quantum chemistry calculation                 │
├──────────────────────────┬───────────────────────────────────┤
│ SELECTED CANDIDATE       │ CONFIGURATION                    │
│                          │                                   │
│ LiH                      │ Ansatz                            │
│ Lithium Hydride          │ ┌───────────────────────────────┐ │
│                          │ │ EfficientSU2              ▼ │ │
│ Structure ✓              │ └───────────────────────────────┘ │
│ Supported ✓              │                                   │
│                          │ Optimizer                         │
│                          │ ┌───────────────────────────────┐ │
│                          │ │ COBYLA                     ▼ │ │
│                          │ └───────────────────────────────┘ │
│                          │                                   │
│                          │ Maximum Iterations               │
│                          │ [ 100                         ]   │
│                          │                                   │
│                          │ Backend                           │
│                          │ [ Aer Simulator              ▼ ] │
│                          │                                   │
│                          │ Noise Simulation                  │
│                          │ [ OFF ●──────── ]                 │
│                          │                                   │
│                          │ Convergence Tolerance             │
│                          │ [ 0.000001                    ]  │
│                          │                                   │
│                          │ [ ← Back ] [ Run Simulation → ]  │
└──────────────────────────┴───────────────────────────────────┘
________________________________________
233. Configuration — Ansatz
Dropdown:
Ansatz
──────────────
EfficientSU2
UCCSD
The source discusses EfficientSU2 and UCCSD as possible ansatz choices. 
The final supported options depend on the implementation.
________________________________________
234. Configuration — Optimizer
Dropdown:
Optimizer
──────────────
COBYLA
SPSA
The source explicitly discusses both. 
________________________________________
235. Configuration — Iterations
Input:
Maximum Iterations
[ 100 ]
Validation:
Minimum > 0
Maximum limited by backend policy
We should not let the frontend permit an absurdly large value that could overload the backend.
________________________________________
236. Configuration — Backend
For MVP:
Backend
──────────────
Aer Simulator
Potential future:
Real Quantum Hardware
but it should not be displayed as an active option unless implemented.
________________________________________
237. Configuration — Noise
Toggle:
Noise Simulation

OFF
or:
ON
The source discusses noisy simulation using Qiskit Aer primitives to mimic behavior of physical hardware. 
________________________________________
238. Configuration — Advanced Settings
We should not expose every technical chemistry parameter by default.
Instead:
Advanced Settings ▼
could later expose things such as:
•	charge 
•	multiplicity 
•	basis set 
The source identifies these as backend technical inputs, not necessarily ordinary user inputs. 
For the first frontend version, keep them hidden unless required.
________________________________________
239. Page 2 — Validation
Before running:
Candidate ✓
Ansatz ✓
Optimizer ✓
Iterations ✓
Backend ✓
Tolerance ✓
If invalid:
⚠ Please correct the highlighted configuration.
________________________________________
240. Page 2 — Backend Interaction
This page does not run the simulation yet.
It prepares the request:
Candidate ID
+
Simulation Configuration
Then:
POST /api/v1/simulations
The backend returns:
simulation_id
status = QUEUED
________________________________________
241. Page 3 — Running Simulation
Purpose
This page answers:
“What is the system doing right now?”
It is a process-monitoring page.
________________________________________
242. Page 3 Layout
┌──────────────────────────────────────────────────────────────┐
│ Running Simulation                                          │
│ Simulation SIM-001                                          │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│                    ● VQE SIMULATION RUNNING                  │
│                                                              │
│                    64 / 100 evaluations                      │
│                                                              │
│ ███████████████████████████░░░░░░░░░░░░                    │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ Pipeline                                                     │
│                                                              │
│ ✓ Candidate Validation                                      │
│ ✓ Chemistry Preprocessing                                   │
│ ✓ Hamiltonian Generation                                    │
│ ✓ Jordan-Wigner Mapping                                     │
│ ● VQE Optimization                                          │
│ ○ Post Processing                                           │
│ ○ Complete                                                  │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ Current Information                                         │
│                                                              │
│ Current Energy          -7.8812                              │
│ Iteration               64                                   │
│ Backend                 Aer Simulator                       │
│ Status                  Running                             │
│                                                              │
│                         [ View Quantum Processing ]          │
└──────────────────────────────────────────────────────────────┘
________________________________________
243. Page 3 — Why This Page Exists
Without this page, the user clicks:
Run
and then sees a blank/loading screen.
Instead, we expose the actual scientific workflow:
Chemistry
   ↓
Hamiltonian
   ↓
Mapping
   ↓
VQE
This directly reflects the backend pipeline defined in the PRD.
________________________________________
244. Page 3 — Status Stages
The UI should use the exact backend stages:
QUEUED
PREPARING
CHEMISTRY_PROCESSING
HAMILTONIAN_GENERATION
QUBIT_MAPPING
VQE_INITIALIZING
VQE_RUNNING
POST_PROCESSING
COMPLETED
Failure:
FAILED
________________________________________
245. Page 3 — Backend Interaction
The frontend repeatedly calls:
GET /api/v1/simulations/{simulation_id}
The response updates:
•	status 
•	stage 
•	progress 
•	current iteration 
•	current energy 
________________________________________
246. Page 3 — Loading State
Before processing starts:
Simulation queued...

Waiting for computation to begin.
________________________________________
247. Page 3 — Failure State
If the simulation fails:
┌────────────────────────────────────────┐
│ Simulation Failed                      │
│                                        │
│ Stage: Hamiltonian Generation          │
│                                        │
│ Unable to construct the Hamiltonian    │
│ for the selected configuration.        │
│                                        │
│ [View Details] [Return to Configure]   │
└────────────────────────────────────────┘
No fake successful result should ever be displayed.
________________________________________
248. Page 4 — Quantum Processing
Purpose
This page explains what happened inside the scientific engine.
It is primarily an educational/technical visualization.
The source explicitly requires the workflow:
Molecular representation
→ Hamiltonian
→ Fermionic representation
→ Jordan-Wigner
→ Qubit Hamiltonian
→ Ansatz
→ VQE
and the dashboard page specifically called Quantum Processing. 
________________________________________
249. Page 4 Layout
┌──────────────────────────────────────────────────────────────┐
│ Quantum Processing                                          │
│ From molecular system to variational quantum evaluation     │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  MOLECULE                                                    │
│     │                                                        │
│     ▼                                                        │
│  ELECTRONIC STRUCTURE                                        │
│     │                                                        │
│     ▼                                                        │
│  MOLECULAR INTEGRALS                                         │
│     │                                                        │
│     ▼                                                        │
│  FERMIONIC HAMILTONIAN                                       │
│     │                                                        │
│     ▼                                                        │
│  JORDAN-WIGNER                                               │
│     │                                                        │
│     ▼                                                        │
│  QUBIT HAMILTONIAN                                           │
│     │                                                        │
│     ▼                                                        │
│  ANSATZ                                                      │
│     │                                                        │
│     ▼                                                        │
│  QUANTUM CIRCUIT                                             │
│     │                                                        │
│     ▼                                                        │
│  MEASUREMENT                                                 │
│     │                                                        │
│     ▼                                                        │
│  EXPECTATION VALUE                                           │
│     │                                                        │
│     ▼                                                        │
│  VQE + CLASSICAL OPTIMIZER                                   │
│                                                              │
└──────────────────────────────────────────────────────────────┘
________________________________________
250. Page 4 — Molecular Representation Card
Show:
Molecular System

Formula: LiH
Atoms: 2
Charge: ...
Multiplicity: ...
Geometry: Available
The source specifically identifies atoms, atomic numbers, electron count, molecular geometry, coordinates, charge, spin, and orbitals as relevant molecular representation information. 
________________________________________
251. Page 4 — Hamiltonian Card
Display:
Electronic Hamiltonian

One-electron terms
Two-electron terms
Electron-electron interaction
The page should provide a simple explanation rather than dumping equations everywhere.
________________________________________
252. Page 4 — Jordan-Wigner Card
Show:
FERMIONIC REPRESENTATION
          ↓
     Jordan-Wigner
          ↓
   QUBIT REPRESENTATION
And a small explanation:
Mathematical mapping from fermionic operators to qubit/Pauli operators.
Do not say:
“Electrons are converted into qubits.”
The source explicitly requires this scientific distinction. 
________________________________________
253. Page 4 — Qubit Card
Display:
Qubit Representation

Qubits: 4
Mapping: Jordan-Wigner
Hamiltonian Terms: 15
The exact numbers come from the backend and should never be hardcoded.
________________________________________
254. Page 4 — VQE Card
Display:
VQE

Ansatz: EfficientSU2
Optimizer: COBYLA
Iterations: 52
Status: Converged
________________________________________
255. Page 4 — Backend Interaction
Calls:
GET /api/v1/simulations/{id}/quantum
and optionally:
GET /api/v1/simulations/{id}/convergence
________________________________________
256. Page 5 — Results
Purpose
This is the most important page for the final result.
The source explicitly identifies:
•	ground-state energy 
•	convergence 
•	iteration count 
•	qubit count 
•	simulation status 
as primary outputs. 
The source also proposes a convergence chart and comparison against an exact classical reference. 
________________________________________
257. Page 5 Layout
┌──────────────────────────────────────────────────────────────┐
│ Simulation Results                                          │
│ LiH • SIM-001 • Completed                                   │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ ┌────────────────┐ ┌────────────────┐ ┌───────────────────┐ │
│ │ Ground-State   │ │ Convergence    │ │ Qubits            │ │
│ │ Energy         │ │                │ │                   │ │
│ │                │ │ ✓ Converged    │ │ 4                 │ │
│ │ -7.8821        │ │                │ │                   │ │
│ └────────────────┘ └────────────────┘ └───────────────────┘ │
│                                                              │
│ ┌────────────────┐ ┌──────────────────────────────────────┐ │
│ │ Iterations     │ │                                      │ │
│ │                │ │          ENERGY CONVERGENCE          │ │
│ │ 52             │ │                                      │ │
│ └────────────────┘ │       ╲                              │ │
│                    │        ╲____                         │ │
│                    │             ╲______                  │ │
│                    │                                      │ │
│                    └──────────────────────────────────────┘ │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ Reference Comparison                                        │
│                                                              │
│ VQE Energy       -7.8821                                    │
│ Reference       -7.8822                                    │
│ Difference       0.0001                                     │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ [Compare Candidate]        [Explain Result]                 │
└──────────────────────────────────────────────────────────────┘
________________________________________
258. Results — Primary Metric
The largest visual element should be:
Estimated Ground-State Energy
The source explicitly identifies this as the primary goal/output of VQE. 
________________________________________
259. Results — Convergence
Chart:
Y-axis → Energy
X-axis → Evaluation / Iteration
The source specifically describes this chart. 
The user should be able to visually see whether the optimization stabilized.
________________________________________
260. Results — Reference Comparison
If a classical reference exists:
VQE Result
     ↓
Reference
     ↓
Difference
The source gives NumPyMinimumEigensolver as an example of a classical reference for small systems. 
________________________________________
261. Results — Scientific Interpretation
Below the metrics:
What does this mean?
Example:
The VQE optimization converged after 52 iterations.
The reported energy is the estimated ground-state energy
for the modeled LiH system under the selected computational
configuration.

This result provides quantum-chemical information about the
modeled system. It does not by itself determine complete
battery performance.
That limitation is mandatory in the source. 
________________________________________
262. Results — Important Don'ts
Never display:
Battery Quality: 94%
or:
Battery Performance: Excellent
from ground-state energy alone.
The source explicitly prohibits treating ground-state energy as a direct measure of battery performance. 
________________________________________
263. Page 6 — Candidate Comparison
Purpose
Allow the researcher to compare multiple computational candidates.
The source explicitly includes candidate comparison as part of the dashboard and the overall materials-discovery workflow. 
________________________________________
264. Page 6 Layout
┌──────────────────────────────────────────────────────────────┐
│ Candidate Comparison                                        │
│ Compare completed simulation results                         │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ Select simulations                                           │
│                                                              │
│ ☑ LiH — SIM-001                                             │
│ ☑ H₂  — SIM-002                                             │
│ ☐ Candidate C — SIM-003                                    │
│                                                              │
│ [Compare Selected]                                          │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ Metric              LiH              H₂                     │
│ ─────────────────────────────────────────────────────────── │
│ Ground Energy       -7.8821          -1.1372                │
│ Qubits              4                4                     │
│ Iterations          52               38                    │
│ Converged           ✓                ✓                     │
│ Reference           Available        Available              │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ Energy Comparison                                           │
│                                                              │
│       █                                                     │
│       █        █                                            │
│       █        █                                            │
│ ─────────────────────────────────────────────────────────── │
│        LiH      H₂                                          │
│                                                              │
└──────────────────────────────────────────────────────────────┘
________________________________________
265. Comparison — What Should Be Compared?
For MVP:
•	ground-state energy 
•	convergence 
•	iteration count 
•	qubit count 
•	reference difference where available 
•	simulation configuration 
These are actual computational outputs discussed in the project.
________________________________________
266. Comparison — What Should NOT Be Compared
Do not automatically create:
Battery Score
Safety Score
Commercial Score
Best Battery
unless a validated scientific methodology is subsequently defined.
The source explicitly warns against arbitrary/fake scoring. 
________________________________________
267. Comparison — Selection UX
User clicks:
+ Add Candidate
Then chooses completed simulations.
Only compatible/comparable results should be allowed.
For example:
⚠ Simulation still running
should prevent comparison.
________________________________________
268. Comparison — Backend Interaction
Request:
POST /api/v1/comparisons
with:
{
  "simulation_ids": [
    "sim_001",
    "sim_002"
  ]
}
Backend returns normalized comparison data.
________________________________________
269. Page 7 — AI / Scientific Explanation
Purpose
This page provides an understandable explanation of the computational result.
Important:
AI explanation is not the quantum calculation.
The source explicitly separates RAG/GenAI from VQE. 
________________________________________
270. Page 7 Layout
┌──────────────────────────────────────────────────────────────┐
│ AI / Scientific Explanation                                 │
│ Understand the computational result                         │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ Simulation Context                                          │
│ Candidate: LiH                                              │
│ Energy: -7.8821                                             │
│ Status: Converged                                           │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ Ask about this result                                       │
│                                                              │
│ ┌──────────────────────────────────────────────────────────┐ │
│ │ What does this ground-state energy mean?              │ │
│ └──────────────────────────────────────────────────────────┘ │
│                                             [Ask AI →]      │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ Scientific Explanation                                      │
│                                                              │
│ The VQE algorithm estimated the minimum energy of the       │
│ modeled quantum system under the selected configuration...  │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│ What this result tells you                                  │
│                                                              │
│ ✓ Quantum-mechanical information about the modeled system   │
│ ✓ Optimization/convergence behavior                         │
│                                                              │
│ What this result does NOT tell you                          │
│                                                              │
│ ✕ Complete battery performance                              │
│ ✕ Cycle life                                               │
│ ✕ Commercial viability                                      │
│ ✕ Experimental validation                                  │
│                                                              │
└──────────────────────────────────────────────────────────────┘
________________________________________
271. AI Explanation — User Input
The only user input required is:
A natural-language question about the simulation/result.
Examples:
What does the ground-state energy mean?

Why did the simulation converge?

What is Jordan-Wigner doing here?

Why are qubits required?

How does this result relate to material research?
________________________________________
272. AI Explanation — RAG Architecture
If RAG is enabled:
User Question
      ↓
Retriever
      ↓
Scientific Papers
Material Information
Knowledge Base
      ↓
Relevant Context
      ↓
LLM
      ↓
Grounded Explanation
This is exactly the RAG architecture requested in the source. 
________________________________________
273. AI Explanation — Critical Boundary
The AI must not claim:
“This material will definitely produce a better battery.”
Instead:
“The simulation provides computational evidence about the modeled quantum system. Additional calculations and experimental validation are required to assess practical battery performance.”
This follows the project's explicit scientific-accuracy requirements. 
________________________________________
274. AI Explanation — Backend Interaction
Request:
POST /api/v1/explanations
Payload:
{
  "simulation_id": "sim_001",
  "question": "What does the result mean?"
}
Backend:
Simulation Result
      +
Scientific Context
      +
Optional Retrieved Knowledge
      ↓
Explanation Engine
________________________________________
275. Global Navigation Rules
The pages should not all be freely accessible at all times.
Before candidate selection
Material ✓
Configuration 🔒
Running 🔒
Quantum 🔒
Results 🔒
Comparison 🔒
Explanation 🔒
After configuration
Material ✓
Configuration ✓
Running → active
Quantum 🔒
Results 🔒
After completion
Material ✓
Configuration ✓
Running ✓
Quantum ✓
Results ✓
Comparison ✓
Explanation ✓
________________________________________
276. Navigation After Simulation
Once a simulation completes:
Results
  │
  ├──→ Compare Candidate
  │
  └──→ Explain Result
This makes the application flow natural.
________________________________________
277. Global Loading States
Every page interacting with the backend must have explicit loading states.
Example:
Loading candidate library...
not an empty screen.
For results:
Loading simulation results...
For AI:
Generating scientific explanation...
________________________________________
278. Global Empty States
Example — no comparison:
No candidates selected.

Select at least two completed simulations
to compare their computational results.
Example — no explanation:
Ask a question about the simulation to
generate a scientific explanation.
________________________________________
279. Global Error States
Every error should contain:
What happened
Why it happened if known
What the user can do next
Example:
Unable to retrieve simulation results.

The simulation may still be running.

[Check Status]
________________________________________
280. Global Responsive Behavior
Desktop is the primary target because this is a research dashboard.
However:
Desktop
Sidebar + Main Content
Tablet
Collapsed Sidebar
Main Content
Mobile
Top Navigation
Stacked Cards
The core functionality should remain accessible, but mobile does not need to be the primary design target.
________________________________________
281. Frontend ↔ API Mapping
Page	API
Material Selection	GET /candidates
Candidate Details	GET /candidates/{id}
Configuration	No computation API until Run
Running Simulation	GET /simulations/{id}
Quantum Processing	GET /simulations/{id}/quantum
Results	GET /simulations/{id}/results
Convergence	GET /simulations/{id}/convergence
Comparison	POST /comparisons
AI Explanation	POST /explanations
________________________________________
282. Complete Frontend State Flow
                    selectedCandidate
                           │
                           ▼
                    configuration
                           │
                           ▼
                    simulationId
                           │
                           ▼
                       status
                           │
                           ▼
                  simulationProgress
                           │
                           ▼
                    quantumDetails
                           │
                           ▼
                       results
                           │
                ┌──────────┴──────────┐
                ▼                     ▼
            comparison           explanation
________________________________________
283. Exact User Input vs Backend Output
This distinction is critical and directly required by the source. 
User provides
Candidate
Simulation settings
Algorithm settings
Iteration limit
Backend/simulator
Noise option
Backend generates/prepares
Atomic structure
Geometry
Electronic structure
Molecular integrals
Hamiltonian
Fermionic representation
Jordan-Wigner mapping
Qubit Hamiltonian
Quantum circuit
Measurements
Expectation values
VQE iterations
Ground-state energy
Convergence
________________________________________
284. Complete Frontend User Flow
USER
 │
 ▼
PAGE 1
Select Material
 │
 │ Continue
 ▼
PAGE 2
Configure Simulation
 │
 │ Run Simulation
 ▼
PAGE 3
Monitor Execution
 │
 │ Automatically progresses
 ▼
PAGE 4
Quantum Processing
 │
 │ Simulation completed
 ▼
PAGE 5
Results
 │
 ├───────────────┐
 ▼               ▼
PAGE 6           PAGE 7
Comparison       AI Explanation
This is the final frontend flow.
________________________________________
285. Visual Hierarchy of the Application
The product should prioritize information in this order:
Level 1 — Primary
Ground-State Energy
Simulation Status
Convergence
Level 2 — Computational Evidence
Iterations
Qubits
Reference Difference
Quantum Pipeline
Level 3 — Technical Details
Hamiltonian
Mapping
Ansatz
Optimizer
Geometry
Level 4 — Educational
AI Explanation
RAG
Scientific Context
This prevents the UI from becoming overwhelmed by quantum-computing terminology.
________________________________________
286. What the Judge Should Understand Within 30 Seconds
The dashboard should visually communicate:
1. We selected a candidate.
          ↓
2. We converted its chemistry into a quantum problem.
          ↓
3. VQE optimized the quantum state.
          ↓
4. We obtained an energy estimate.
          ↓
5. We can compare candidates.
          ↓
6. The result informs research;
   it does not replace laboratory validation.
This matches the source's requested judge-oriented explanation while avoiding exaggerated claims. 
________________________________________
287. Frontend MVP Definition
MUST HAVE
Page 1
•	Candidate library 
•	Candidate selection 
Page 2
•	Ansatz 
•	Optimizer 
•	Iterations 
•	Backend 
•	Noise 
Page 3
•	Simulation status 
•	Progress 
•	Pipeline stages 
Page 4
•	Quantum pipeline visualization 
•	Qubit information 
•	VQE information 
Page 5
•	Ground-state energy 
•	Convergence chart 
•	Iteration count 
•	Qubit count 
•	Status 
•	Reference comparison where available 
Page 6
•	Candidate comparison 
Page 7
•	Scientific explanation 
________________________________________
288. Frontend SHOULD HAVE
•	molecular visualization 
•	interactive convergence chart 
•	technical Hamiltonian viewer 
•	richer comparison charts 
•	noise visualization 
•	scientific tooltips 
•	advanced settings panel 
________________________________________
289. Frontend OPTIONAL
•	RAG 
•	GenAI chat 
•	AI candidate suggestions 
•	interactive molecular 3D viewer 
•	advanced knowledge explorer 
________________________________________
290. Frontend FUTURE
•	real quantum hardware monitoring 
•	experimental/laboratory integration 
•	large-scale material visualization 
•	physical synthesis tracking 
•	experimental result feedback loop 
The source explicitly places advanced material simulation and experimental/real-world validation later in the roadmap. 
________________________________________
291. Final Frontend Architecture
┌─────────────────────────────────────────────────────────────┐
│                    RESEARCH DASHBOARD                      │
├──────────────────┬──────────────────────────────────────────┤
│                  │                                          │
│    SIDEBAR       │               PAGE                       │
│                  │                                          │
│ 01 Material      │  Candidate / Configuration /             │
│ 02 Configure     │  Simulation / Quantum / Results /        │
│ 03 Running       │  Comparison / Explanation               │
│ 04 Quantum       │                                          │
│ 05 Results       │                                          │
│ 06 Compare       │                                          │
│ 07 Explain       │                                          │
│                  │                                          │
└──────────────────┴──────────────────────────────────────────┘
                         │
                         ▼
                    REST API
                         │
                         ▼
                  PYTHON BACKEND
                         │
              ┌──────────┴──────────┐
              ▼                     ▼
        CHEMISTRY ENGINE       QUANTUM ENGINE
              │                     │
              └──────────┬──────────┘
                         ▼
                       VQE
                         │
                         ▼
                      RESULTS
                         │
                         ▼
                    DASHBOARD
________________________________________
292. Phase 7 Complete
We now have a complete page-by-page frontend specification for the exact seven pages supported by the source:
#	Page	Primary Purpose
1	Material Selection	Choose candidate
2	Simulation Configuration	Configure computation
3	Running Simulation	Monitor execution
4	Quantum Processing	Understand quantum pipeline
5	Results	View computational result
6	Candidate Comparison	Compare simulations
7	AI Explanation	Understand the result
The source explicitly defines this seven-page dashboard structure. 
________________________________________
Where We Stand
We now have a very substantial PRD foundation:
PHASE 1
Product Definition
        ↓
PHASE 2
Functional Requirements
        ↓
PHASE 3
Scientific / Quantum Architecture
        ↓
PHASE 4
System / Technical Architecture
        ↓
PHASE 5
Database / Data Model
        ↓
PHASE 6
API / Backend Execution
        ↓
PHASE 7
Frontend UX / 7 Pages
Next: Phase 8 — AI + Quantum + RAG Architecture
This is where we will separate the three intelligence layers properly:
                    CANDIDATE SPACE
                          │
                          ▼
                    ┌───────────┐
                    │  AI / ML  │
                    └─────┬─────┘
                          │
                    Candidate
                    Generation
                          │
                          ▼
                 Classical Screening
                          │
                          ▼
                    Candidate
                     Shortlist
                          │
                          ▼
                 ┌─────────────────┐
                 │ Quantum         │
                 │ Chemistry       │
                 └────────┬────────┘
                          │
                         VQE
                          │
                          ▼
                 Electronic / Energy
                    Evaluation
                          │
                          ▼
                    Comparison
                          │
                          ▼
                 Human Validation


Separately:

User Question
      ↓
    RAG
      ↓
Scientific Knowledge
      ↓
    LLM
      ↓
Scientific Explanation
PRD — PHASE 8
AI + Classical Screening + Quantum Chemistry + GenAI/RAG Architecture
We continue from the locked architecture. I am not reopening the flow or introducing alternate architectures.
The source document explicitly requires the AI/ML layer, classical screening, quantum chemistry, RAG, and GenAI to be separated and their responsibilities defined independently. 
The fixed pipeline is therefore:
RESEARCH OBJECTIVE
        │
        ▼
CANDIDATE MATERIALS
        │
        ▼
AI / ML
Candidate Generation / Screening
        │
        ▼
CLASSICAL SCREENING
Chemistry / Feasibility Filtering
        │
        ▼
PROMISING CANDIDATES
        │
        ▼
QUANTUM CHEMISTRY
        │
        ▼
Molecular Representation
        │
        ▼
Hamiltonian
        │
        ▼
Fermionic Representation
        │
        ▼
Jordan-Wigner
        │
        ▼
Qubit Hamiltonian
        │
        ▼
Ansatz
        │
        ▼
VQE
        │
        ▼
Ground-State Energy
        │
        ▼
Candidate Comparison
        │
        ▼
Researcher Decision
        │
        ▼
LABORATORY VALIDATION
And separately:
USER QUESTION
      │
      ▼
     RAG
      │
      ▼
Scientific Knowledge Retrieval
      │
      ▼
Relevant Context
      │
      ▼
     LLM
      │
      ▼
Grounded Scientific Explanation
The source explicitly says RAG does not perform VQE. 
________________________________________
293. Why We Need Three Different Intelligence Layers
The project should not be presented as:
"AI + Quantum = magic battery discovery."
Instead, each layer has one specific job.
Layer	Main responsibility
AI/ML	Find/filter promising candidates
Classical chemistry	Prepare and screen candidates
Quantum chemistry	Evaluate selected tractable quantum systems
VQE	Estimate ground-state energy
RAG	Retrieve scientific knowledge
GenAI	Explain the computational evidence
Human researcher	Decide what deserves experimental validation
This separation is central to the source document. 
________________________________________
294. AI / ML Layer
Purpose
The AI/ML layer exists because the chemical search space can be extremely large.
The source describes possible spaces involving:
•	elements 
•	element combinations 
•	chemical compositions 
•	stoichiometric ratios 
•	molecular structures 
•	crystal structures 
•	atomic arrangements. 
Therefore, we should not attempt to send every possible candidate into the quantum layer.
________________________________________
295. AI/ML — What Is It?
What
A computational layer that helps identify promising material candidates.
Why
Because manually examining a huge candidate space is inefficient.
Input
Potentially:
Material composition
Chemical descriptors
Existing candidate data
Research constraints
Target properties
Processing
Candidate Data
      ↓
Feature Representation
      ↓
ML Model
      ↓
Prediction / Ranking
Output
Candidate score
Prediction
Rank
Shortlist
Next Step
Promising candidates move to classical screening.
________________________________________
296. AI Candidate Generation
The source describes a possible pipeline where candidate formulas can come from:
1.	existing material repositories 
2.	generative AI 
3.	high-throughput screening 
4.	human-guided constraints. 
So the conceptual architecture is:
Existing Materials
       │
       ├─────────────┐
       │             │
       ▼             ▼
Existing        Generative AI
Candidates      Candidates
       │             │
       └──────┬──────┘
              ▼
        Candidate Pool
However, candidate generation and quantum simulation remain separate operations.
The quantum layer receives candidates; it does not invent formulas itself. 
________________________________________
297. Human-Guided Constraints
This is an important part of the system.
The researcher can specify constraints such as:
Target application
Element restrictions
Desired characteristics
Stability requirements
Resource constraints
The source gives examples such as avoiding rare elements and requiring particular material characteristics. 
Therefore:
Researcher Constraints
          │
          ▼
    Candidate Generator
          │
          ▼
   Constraint-Aware Pool
________________________________________
298. AI/ML Is NOT the Quantum Layer
This distinction must be visible throughout the product.
AI/ML answers:
"Which candidates look promising enough to investigate?"
Quantum chemistry answers:
"What quantum-mechanical information can we obtain for this selected modeled system?"
RAG answers:
"What does the scientific literature/context tell us about this result?"
GenAI answers:
"How can we explain the evidence clearly to the researcher?"
________________________________________
299. Classical Screening Layer
After AI/ML:
AI / ML
   ↓
Candidate Pool
   ↓
Classical Screening
   ↓
Quantum-Eligible Candidates
The source explicitly requires classical filtering before quantum processing. 
________________________________________
300. Why Classical Screening Exists
Quantum processing is not something we should blindly apply to every generated candidate.
The source describes classical computational methods as a way to rapidly eliminate unsuitable candidates before detailed quantum evaluation. 
Therefore:
10,000 candidates
       ↓
AI / ML
       ↓
2,000 candidates
       ↓
Classical screening
       ↓
100 candidates
       ↓
Quantum-tractable subset
       ↓
Quantum evaluation
These numbers are illustrative, not project claims.
________________________________________
301. Classical Screening — What Is It?
What
A computational filtering stage before quantum chemistry.
Why
To reduce the candidate space.
Input
Candidate composition
Structure information
Chemical descriptors
Constraints
Processing
Validity checks
+
Chemical preprocessing
+
Classical screening
Output
Eligible candidate set
Next
Quantum chemistry preparation.
________________________________________
302. Classical Computing vs Quantum Computing
This is one of the project's mandatory conceptual distinctions.
The source explicitly asks for this comparison. 
Classical computing
Excellent for:
•	data processing 
•	candidate filtering 
•	feature engineering 
•	ML 
•	preprocessing 
•	many chemistry calculations 
•	reference calculations 
Quantum computing
In this project:
•	models the quantum component of selected systems 
•	represents the electronic problem using qubits 
•	executes the VQE workflow 
•	estimates ground-state energy 
The project must not claim quantum computing automatically outperforms classical computing for every problem. 
________________________________________
303. Quantum Chemistry Layer
Now the shortlisted candidate enters the quantum chemistry pipeline.
PROMISING CANDIDATE
        │
        ▼
Material Structure
        │
        ▼
Geometry / Coordinates
        │
        ▼
Electronic Structure
        │
        ▼
Molecular Integrals
        │
        ▼
Hamiltonian
The source explicitly defines this transformation. 
________________________________________
304. Molecular Representation
The backend converts the selected candidate into a computational representation.
Possible information:
Atoms
Atomic numbers
Electron count
Geometry
Atomic coordinates
Charge
Spin
Orbitals
These are explicitly identified in the source. 
The user does not need to manually enter all of these.
________________________________________
305. Hamiltonian Construction
The next stage constructs the mathematical representation of the quantum system.
Conceptually:
Material
   ↓
Electronic Structure
   ↓
Hamiltonian
The source requires the Hamiltonian to be explained through its components, including:
•	nuclear kinetic energy 
•	electron kinetic energy 
•	electron-nucleus attraction 
•	electron-electron repulsion 
•	nucleus-nucleus repulsion. 
________________________________________
306. Electron-Electron Interaction
This cannot be skipped.
The project explicitly requires electron-electron interactions to be represented before moving to qubits. 
Conceptually:
Electron A
     ↕
Electron B

Interaction contributes to
the electronic Hamiltonian.
This is part of why the electronic structure problem becomes computationally difficult.
________________________________________
307. Fermionic Representation
The electronic Hamiltonian is represented using fermionic operators.
Conceptually:
Electronic System
       ↓
Fermionic Operators
       ↓
Fermionic Hamiltonian
The source specifically requires:
•	creation operators 
•	annihilation operators 
•	occupation representation. 
________________________________________
308. Jordan-Wigner Transformation
Now:
Fermionic Hamiltonian
        ↓
Jordan-Wigner Transformation
        ↓
Pauli / Qubit Hamiltonian
The important point:
Jordan-Wigner is a mathematical mapping between fermionic operators and qubit/Pauli operators.
It is not literally turning physical electrons into physical qubits.
That correction is explicitly required by the source. 
________________________________________
309. Qubit Layer
After mapping:
Qubit Hamiltonian
       ↓
Parameterized Quantum Circuit
The number of qubits depends on the chosen computational representation.
The dashboard exposes:
Qubit Count
Mapping Method
Hamiltonian Information
The qubits represent the computational encoding of the modeled quantum degrees of freedom; they should not be described as "the electrons themselves."
________________________________________
310. Ansatz
The ansatz is the parameterized quantum circuit used to prepare trial quantum states.
Initial Parameters
        ↓
Parameterized Circuit
        ↓
Quantum State
The source requires the ansatz to be explained as part of the VQE workflow. 
________________________________________
311. VQE Layer
The fixed VQE loop is:
Initial Parameters
        ↓
Ansatz
        ↓
Quantum Circuit
        ↓
Measurement
        ↓
Expectation Value
        ↓
Energy
        ↓
Classical Optimizer
        ↓
Updated Parameters
        │
        └───────────────┐
                        ▼
                     Repeat
                        │
                        ▼
                    Convergence
                        │
                        ▼
              Ground-State Energy
This is directly specified in the source. 
________________________________________
312. What the Optimizer Does
The classical optimizer receives the current energy information.
It adjusts the circuit parameters.
Parameters
    ↓
Quantum Execution
    ↓
Energy
    ↓
Optimizer
    ↓
New Parameters
    ↓
Quantum Execution
This continues until the optimization reaches the chosen stopping condition.
________________________________________
313. Expectation Value
The quantum circuit does not simply output:
"Battery quality = X."
Measurements are used to estimate expectation values associated with the Hamiltonian.
These contribute to the energy estimate.
Conceptually:
Measurements
      ↓
Expectation Values
      ↓
Energy Estimate
________________________________________
314. Convergence
The VQE loop continues until convergence criteria are reached.
The dashboard therefore shows:
Iteration 1
Energy
Iteration 2
Energy
Iteration 3
Energy
...
Final iteration
Final energy
The convergence chart becomes direct evidence of the optimization process.
________________________________________
315. Ground-State Energy
This is the primary computational result.
The source defines the ground-state energy as a quantum-mechanical property of the modeled system. 
Therefore:
VQE
 ↓
Minimum estimated energy
 ↓
Ground-state energy estimate
________________________________________
316. What Ground-State Energy Means
It tells us about:
The minimum-energy state of the modeled quantum system under the selected computational model.
It does not directly mean:
Battery performance
Cycle life
Commercial viability
Safety
Manufacturing feasibility
The source explicitly requires this distinction. 
________________________________________
317. Candidate Ranking
After quantum evaluation:
Candidate A
    ↓
Energy / Quantum Results

Candidate B
    ↓
Energy / Quantum Results

Candidate C
    ↓
Energy / Quantum Results

        ↓

Candidate Comparison
The system can organize computational evidence for researcher review.
It should not automatically claim:
"Candidate A is the world's best battery."
________________________________________
318. Final Research Decision
The correct endpoint is:
Computational Evidence
        ↓
Candidate Comparison
        ↓
Researcher Interpretation
        ↓
Laboratory Validation
The source explicitly maintains laboratory validation as the final real-world stage. 
________________________________________
319. RAG Layer
RAG is intentionally separate.
RAG means:
Retrieval-Augmented Generation
Its role is to retrieve relevant scientific context and provide it to the language model.
The source's required architecture is:
User Question
      ↓
Retriever
      ↓
Scientific Papers /
Material Information /
Knowledge Base
      ↓
Relevant Context
      ↓
LLM
      ↓
Grounded Response
________________________________________
320. RAG — What Is It?
What
A knowledge-retrieval layer.
Why
To ground AI explanations in relevant scientific information.
Input
User question
Processing
Question
 ↓
Search knowledge base
 ↓
Retrieve relevant context
Output
Relevant scientific context
Next
LLM generates the explanation using that context.
________________________________________
321. RAG Does NOT Do
RAG does not:
❌ Generate Hamiltonians
❌ Perform Jordan-Wigner
❌ Build quantum circuits
❌ Execute VQE
❌ Optimize quantum parameters
❌ Calculate ground-state energy
The source explicitly says:
RAG does not perform VQE. 
________________________________________
322. GenAI Layer
GenAI sits after the computational evidence.
Simulation Results
        +
Scientific Context
        ↓
      GenAI
        ↓
Human-readable explanation
Potential roles discussed include:
•	natural-language explanation 
•	question answering 
•	report generation 
•	summarizing results 
•	interactive assistant 
•	converting complex analytics into understandable insights. 
________________________________________
323. GenAI Does NOT Replace the Scientific Engine
This distinction is critical.
Quantum engine:
Computes
RAG:
Retrieves
GenAI:
Explains
Therefore:
             ┌───────────────┐
             │ QUANTUM ENGINE│
             └───────┬───────┘
                     │
                 Results
                     │
                     ▼
             ┌───────────────┐
             │     RAG       │
             └───────┬───────┘
                     │
              Scientific Context
                     │
                     ▼
             ┌───────────────┐
             │     GenAI     │
             └───────┬───────┘
                     │
                     ▼
                Explanation
________________________________________
324. Complete AI + Quantum Architecture
This is the architecture we will keep going forward.
                    RESEARCHER
                        │
                        ▼
                Research Objective
                        │
                        ▼
              Candidate Search Space
                        │
             ┌──────────┴──────────┐
             │                     │
             ▼                     ▼
       Existing Candidates     AI/GenAI
             │              Candidate Generation
             └──────────┬──────────┘
                        ▼
                 Candidate Pool
                        │
                        ▼
                 AI / ML Screening
                        │
                        ▼
              Classical Screening
                        │
                        ▼
              Promising Candidates
                        │
                        ▼
              Quantum Chemistry
                        │
                        ▼
             Molecular Representation
                        │
                        ▼
             Molecular Integrals
                        │
                        ▼
             Fermionic Hamiltonian
                        │
                        ▼
               Jordan-Wigner
                        │
                        ▼
                Qubit Hamiltonian
                        │
                        ▼
                     Ansatz
                        │
                        ▼
                Quantum Circuit
                        │
                        ▼
                  Measurement
                        │
                        ▼
               Expectation Value
                        │
                        ▼
             Classical Optimizer
                        │
                        └───────┐
                                │
                                ▼
                           Repeat VQE
                                │
                                ▼
                           Convergence
                                │
                                ▼
                    Ground-State Energy
                                │
                                ▼
                       Post-Processing
                                │
                                ▼
                    Candidate Comparison
                                │
                                ▼
                         Researcher
                                │
                                ▼
                    Laboratory Validation
________________________________________
325. Independent RAG/GenAI Architecture
It should remain visually separate from the computational pipeline:
                 USER
                  │
                  │ Question
                  ▼
             RAG RETRIEVER
                  │
        ┌─────────┴──────────┐
        ▼                    ▼
 Scientific Papers      Material Knowledge
        │                    │
        └─────────┬──────────┘
                  ▼
           Relevant Context
                  │
                  ▼
                 LLM
                  │
                  ▼
       Grounded Explanation
                  │
                  ▼
              Dashboard
________________________________________
326. How the Two Architectures Connect
They connect through results, not through the quantum computation itself.
                QUANTUM PIPELINE
                       │
                       ▼
               Simulation Results
                       │
                       ▼
                 ┌───────────┐
                 │ Dashboard │
                 └─────┬─────┘
                       │
              User asks question
                       │
                       ▼
                     RAG
                       │
                       ▼
                     LLM
                       │
                       ▼
                 Explanation
This keeps the architecture scientifically clean.
________________________________________
327. Data Ownership by Layer
Data	Created/Owned By
Candidate formula	Candidate/AI layer
Candidate features	Classical/ML layer
Screening prediction	ML
Geometry	Chemistry preprocessing
Molecular integrals	Chemistry engine
Fermionic Hamiltonian	Quantum chemistry
Qubit Hamiltonian	Mapping layer
Circuit parameters	VQE
Measurements	Quantum execution
Energy	VQE
Convergence	VQE
Candidate comparison	Application layer
Scientific documents	RAG knowledge base
Retrieved context	RAG
Explanation	GenAI
________________________________________
328. End-to-End Data Flow
This is the final canonical data flow:
USER
 ↓
FRONTEND
 ↓
API
 ↓
CANDIDATE DATABASE
 ↓
AI / ML
 ↓
CLASSICAL SCREENING
 ↓
SELECTED CANDIDATE
 ↓
MATERIAL STRUCTURE
 ↓
CHEMISTRY PREPROCESSING
 ↓
MOLECULAR INTEGRALS
 ↓
FERMIONIC HAMILTONIAN
 ↓
JORDAN-WIGNER
 ↓
QUBIT HAMILTONIAN
 ↓
ANSATZ
 ↓
QUANTUM CIRCUIT
 ↓
MEASUREMENT
 ↓
EXPECTATION VALUE
 ↓
CLASSICAL OPTIMIZER
 ↺
REPEAT
 ↓
CONVERGENCE
 ↓
GROUND-STATE ENERGY
 ↓
POST-PROCESSING
 ↓
API
 ↓
DASHBOARD
 ↓
USER
This exactly preserves the source's required core data flow. 
________________________________________
329. Technology Status — Important
We must not turn every technology mentioned in discussion into a confirmed implementation.
The source explicitly instructs us to classify technologies as:
•	Confirmed 
•	Discussed 
•	Proposed 
•	Optional 
•	TBD. 
Therefore our current PRD classification is:
Component	Status
Frontend dashboard	Core
Backend API	Core
Quantum chemistry pipeline	Core
VQE	Core
Qubit mapping	Core
Candidate database	Core
AI/ML candidate screening	Core architecture
Generative candidate generation	Discussed / enhancement
Classical screening	Core architecture
RAG	Enhancement / separate layer
GenAI explanation	Enhancement / separate layer
Large-scale material simulation	Future
Experimental validation	Outside software MVP
This avoids claiming something is already implemented simply because it was discussed.
________________________________________
330. MVP Boundary
The source explicitly says the MVP must be realistic for a student hackathon and must not attempt industrial-scale quantum material simulation. 
Therefore:
Core MVP
Candidate Selection
        ↓
Configuration
        ↓
Chemistry Preparation
        ↓
Hamiltonian
        ↓
Jordan-Wigner
        ↓
Qubit Hamiltonian
        ↓
VQE
        ↓
Ground-State Energy
        ↓
Convergence
        ↓
Dashboard
        ↓
Candidate Comparison
________________________________________
331. Advanced MVP Layer
After the core pipeline works:
AI / ML Candidate Screening
        ↓
Candidate Ranking
        ↓
Quantum Evaluation
Then:
RAG
 +
GenAI
for explanation.
The source roadmap places AI/RAG enhancement after the core quantum/backend/dashboard stages. 
________________________________________
332. Future Research Layer
Only after the above works:
Advanced Material Simulation
        ↓
Larger Systems
        ↓
More Complex Candidate Space
        ↓
Experimental / Real-World Validation
This keeps the project technically credible.
________________________________________
333. What Our System DOES
✓ Accepts/selects material candidates
✓ Prepares computational representations
✓ Performs quantum-chemistry calculations for supported systems
✓ Constructs the quantum representation
✓ Uses VQE for energy estimation
✓ Tracks convergence
✓ Produces computational results
✓ Compares candidates
✓ Provides scientific explanations
✓ Can use retrieved scientific context for explanations
________________________________________
334. What Our System DOES NOT DO
The source explicitly requires these boundaries. 
✗ Physically manufacture batteries
✗ Physically mix chemicals
✗ Automatically discover every possible battery
✗ Claim VQE directly creates a battery formula
✗ Claim ground-state energy alone proves battery quality
✗ Replace laboratory validation
✗ Guarantee quantum advantage
✗ Represent a hackathon prototype as industrial-scale discovery
________________________________________
335. Final Project Definition
Based on the complete source discussion, the cleanest definition is:
Our project is a quantum-assisted computational materials-discovery system that combines AI/ML candidate screening, classical chemistry preprocessing, and quantum-chemistry simulation to evaluate selected candidate systems and estimate quantum-mechanical properties such as ground-state energy, while scientific interpretation and final physical validation remain the responsibility of researchers.
That is the definition we should use throughout the rest of the PRD.
________________________________________
336. The One Flow We Will Not Change
From this point onward, unless we discover a genuine scientific or technical contradiction, we will use this exact architecture:
                 ┌──────────────────────┐
                 │ RESEARCHER OBJECTIVE │
                 └──────────┬───────────┘
                            ▼
                 ┌──────────────────────┐
                 │ CANDIDATE GENERATION │
                 │ Existing + AI/ML     │
                 └──────────┬───────────┘
                            ▼
                 ┌──────────────────────┐
                 │ CLASSICAL SCREENING  │
                 └──────────┬───────────┘
                            ▼
                 ┌──────────────────────┐
                 │ PROMISING CANDIDATES │
                 └──────────┬───────────┘
                            ▼
                 ┌──────────────────────┐
                 │ QUANTUM CHEMISTRY    │
                 └──────────┬───────────┘
                            ▼
                 Molecular Representation
                            ▼
                       Hamiltonian
                            ▼
                  Fermionic Representation
                            ▼
                     Jordan-Wigner
                            ▼
                     Qubit Hamiltonian
                            ▼
                         Ansatz
                            ▼
                    Quantum Execution
                            ▼
                       Measurement
                            ▼
                  Expectation Value
                            ▼
                  Classical Optimizer
                            ↺
                         VQE Loop
                            ▼
                       Convergence
                            ▼
                  Ground-State Energy
                            ▼
                  Candidate Comparison
                            ▼
                       Researcher
                            ▼
                  Laboratory Validation
And separately:
USER QUESTION
      ↓
     RAG
      ↓
SCIENTIFIC KNOWLEDGE
      ↓
RELEVANT CONTEXT
      ↓
     GENAI
      ↓
SCIENTIFIC EXPLANATION
PRD — PHASE 9
Complete Functional Requirements Specification
We now convert the architecture into testable software requirements.
I have checked the uploaded project conversation again before continuing. The source explicitly requires the PDR to preserve the chain:
battery problem → material discovery → chemical search space → AI/candidate generation → classical screening → quantum simulation → Hamiltonian → Jordan-Wigner → qubits → ansatz → VQE → ground-state energy → comparison → laboratory validation → dashboard. 
So the requirements below are derived from that flow. I am not adding a different product flow.
________________________________________
337. Functional Requirements Overview
The system requirements are organized into:
FR-001 — Candidate & Material Management
FR-002 — Candidate Generation / AI
FR-003 — Classical Screening
FR-004 — Simulation Configuration
FR-005 — Chemistry Preprocessing
FR-006 — Hamiltonian Construction
FR-007 — Fermionic Representation
FR-008 — Jordan-Wigner Mapping
FR-009 — Qubit Representation
FR-010 — Ansatz
FR-011 — VQE
FR-012 — Simulation Execution
FR-013 — Results
FR-014 — Candidate Comparison
FR-015 — AI / RAG Explanation
FR-016 — Dashboard
FR-017 — History / Traceability
FR-018 — Error Handling
________________________________________
338. FR-001 — Candidate & Material Management
FR-001.1 — Candidate Library
The system shall maintain a candidate/material library containing supported candidates.
Each candidate should have, where available:
Candidate ID
Name
Formula
Candidate type
Structure information
Geometry availability
Simulation compatibility
Status
The exact candidate dataset is not finalized by the source, so we must not hard-code a claim about a large external materials database.
________________________________________
FR-001.2 — Candidate Search
The frontend shall allow the user to search the candidate library.
Example:
Search:
"LiH"
The backend returns matching candidates.
________________________________________
FR-001.3 — Candidate Selection
The user shall be able to select one candidate for simulation.
The selected candidate becomes:
selected_candidate_id
________________________________________
FR-001.4 — Candidate Validation
Before simulation:
Candidate exists?
        ↓
Supported?
        ↓
Structure available?
        ↓
Compatible with pipeline?
If any check fails:
Simulation cannot start.
________________________________________
339. FR-002 — AI / ML Candidate Generation
This requirement belongs to the advanced candidate-discovery architecture, not necessarily the first working simulation.
The source explicitly places AI/ML before classical screening and quantum chemistry. 
________________________________________
FR-002.1 — Candidate Pool
The system may receive candidates from:
Existing candidate sources
+
AI-generated candidates
________________________________________
FR-002.2 — Candidate Generation
Where generative AI is implemented, the system may generate candidate compositions/structures subject to defined constraints.
However:
A generated candidate is a hypothesis, not a scientifically validated material.
________________________________________
FR-002.3 — Constraint-Based Generation
The generation layer shall accept researcher-defined constraints where supported.
Examples:
Allowed elements
Excluded elements
Target characteristics
Chemical restrictions
Application constraints
________________________________________
FR-002.4 — Candidate Deduplication
Generated candidates should be checked for duplicates before screening.
Generated Candidates
        ↓
Normalization
        ↓
Duplicate Removal
        ↓
Candidate Pool
This is a recommended implementation detail rather than a source-confirmed feature.
________________________________________
340. FR-003 — Classical Screening
The source explicitly requires classical screening before quantum processing. 
________________________________________
FR-003.1 — Screening Input
The screening layer shall receive:
Candidate
+
Chemical information
+
Available descriptors
+
Constraints
________________________________________
FR-003.2 — Screening
The system shall evaluate whether a candidate is suitable for the next computational stage.
Possible checks:
Chemical validity
Structural availability
Computational feasibility
Defined project constraints
________________________________________
FR-003.3 — Screening Output
Each candidate should receive a state such as:
ELIGIBLE
REJECTED
REQUIRES_REVIEW
________________________________________
FR-003.4 — Quantum Handoff
Only eligible candidates proceed to the quantum chemistry pipeline.
Candidate Pool
      ↓
Classical Screening
      ↓
Eligible Candidate
      ↓
Quantum Chemistry
________________________________________
341. FR-004 — Simulation Configuration
The user shall be able to configure a supported simulation.
The source specifically discusses ansatz, optimizer, iteration limit, backend/simulator, and noise. 
________________________________________
FR-004.1 — Candidate
Required:
candidate_id
________________________________________
FR-004.2 — Ansatz
The system shall allow selection of a supported ansatz.
Example options discussed:
EfficientSU2
UCCSD
The actual supported list remains implementation-dependent.
________________________________________
FR-004.3 — Optimizer
The system shall allow a supported classical optimizer.
Examples discussed:
COBYLA
SPSA
________________________________________
FR-004.4 — Iteration Limit
The user may specify:
maximum_iterations
The backend must validate the value.
________________________________________
FR-004.5 — Backend
The user may select an available simulator/backend.
The source discusses Qiskit Aer simulation. 
________________________________________
FR-004.6 — Noise
Where supported:
noise_enabled = true / false
________________________________________
FR-004.7 — Configuration Validation
The backend shall reject unsupported combinations.
Example:
Unsupported ansatz
        ↓
400 Bad Request
________________________________________
342. FR-005 — Chemistry Preprocessing
The system shall convert the selected candidate into a computational chemistry representation.
The source specifies the transformation from material selection through structure/geometry and electronic structure. 
________________________________________
FR-005.1 — Structure Retrieval
The system shall retrieve the candidate's available structural information.
________________________________________
FR-005.2 — Molecular Representation
Where applicable, the system shall prepare:
Atoms
Atomic numbers
Electron count
Geometry
Coordinates
Charge
Spin
Orbitals
These are explicitly identified in the project discussion. 
________________________________________
FR-005.3 — Molecular Integrals
The chemistry layer shall generate the required molecular-integral information for the supported quantum-chemistry workflow.
________________________________________
343. FR-006 — Hamiltonian Construction
The system shall construct the electronic Hamiltonian required for the selected quantum-chemistry problem.
The source requires the Hamiltonian explanation to include electron-electron interaction and the relevant one- and two-electron terms. 
________________________________________
FR-006.1 — Hamiltonian Input
Molecular representation
+
Electronic structure information
________________________________________
FR-006.2 — Hamiltonian Output
Fermionic Hamiltonian
________________________________________
FR-006.3 — Electron Interaction
The model shall account for electron-electron interaction as part of the electronic Hamiltonian.
This is explicitly required in the source. 
________________________________________
344. FR-007 — Fermionic Representation
The system shall represent the electronic problem using the appropriate fermionic operators.
Conceptually:
Electronic Structure
       ↓
Fermionic Operators
       ↓
Fermionic Hamiltonian
The source explicitly requires the PDR to explain creation operators, annihilation operators, and occupation representation. 
________________________________________
345. FR-008 — Jordan-Wigner Mapping
The system shall transform the fermionic Hamiltonian into a qubit/Pauli representation using the selected mapping.
For the defined architecture:
Fermionic Hamiltonian
        ↓
Jordan-Wigner
        ↓
Qubit Hamiltonian
The source explicitly requires this sequence. 
________________________________________
FR-008.1 — Scientific Accuracy
The interface must not describe this as:
"Physical electrons become physical qubits."
The correct interpretation is a mathematical representation/mapping between fermionic operators and qubit operators. The source explicitly flags this as a misconception to avoid. 
________________________________________
346. FR-009 — Qubit Representation
The system shall produce a qubit Hamiltonian suitable for the VQE workflow.
The dashboard should expose:
Qubit count
Mapping method
Hamiltonian term information
where available.
________________________________________
347. FR-010 — Ansatz
The system shall construct the selected parameterized ansatz.
Qubit Hamiltonian
        +
Ansatz
        ↓
Parameterized Quantum Circuit
The ansatz is part of the VQE pipeline described in the source. 
________________________________________
348. FR-011 — VQE
This is the central computational requirement.
The source requires VQE to be explained as a hybrid quantum-classical algorithm. 
________________________________________
FR-011.1 — Initialize Parameters
The system shall initialize the ansatz parameters.
________________________________________
FR-011.2 — Prepare Quantum State
The quantum simulator/backend shall execute the parameterized circuit.
________________________________________
FR-011.3 — Measurement
The system shall obtain the measurements required for energy estimation.
________________________________________
FR-011.4 — Expectation Value
The system shall calculate the relevant expectation values.
________________________________________
FR-011.5 — Energy Evaluation
The system shall calculate an energy estimate from the Hamiltonian expectation value.
________________________________________
FR-011.6 — Classical Optimization
The classical optimizer shall update the circuit parameters.
________________________________________
FR-011.7 — Iteration
The system shall repeat:
Parameters
 ↓
Circuit
 ↓
Measurement
 ↓
Expectation
 ↓
Energy
 ↓
Optimizer
 ↓
New Parameters
until the stopping condition is reached.
________________________________________
349. FR-011.8 — Convergence
The system shall stop when either:
Convergence criterion reached
or:
Maximum iteration limit reached
The source explicitly requires convergence/iteration limits. 
________________________________________
350. FR-011.9 — Ground-State Energy Estimate
After convergence, the system shall report the estimated minimum energy/ground-state energy of the defined computational problem.
The source describes this as the VQE estimate of the minimum eigenvalue/ground-state energy. 
________________________________________
351. FR-011.10 — VQE Responsibility Separation
The system architecture shall preserve:
Classical computer
Problem preparation
Chemistry preprocessing
Optimizer
Control logic
Quantum processor/simulator
Quantum state preparation
Quantum measurements
Expectation-value evaluation
This separation is explicitly required. 
________________________________________
352. FR-012 — Simulation Execution
Every simulation shall have a unique identifier.
Example:
SIM-000001
________________________________________
FR-012.1 — Simulation Creation
When the user clicks:
Run Simulation
the backend shall:
Validate request
        ↓
Create simulation
        ↓
Assign simulation ID
        ↓
Start processing
________________________________________
FR-012.2 — Simulation States
The canonical states are:
CREATED
QUEUED
PREPARING
CHEMISTRY_PROCESSING
HAMILTONIAN_GENERATION
QUBIT_MAPPING
VQE_INITIALIZING
VQE_RUNNING
POST_PROCESSING
COMPLETED
FAILED
________________________________________
FR-012.3 — Progress
The system shall expose:
Current stage
Progress
Current iteration
Maximum iterations
Current energy
where available.
________________________________________
353. FR-013 — Results
The system shall expose the final computational result.
The source explicitly identifies the primary outputs as:
•	ground-state energy 
•	convergence 
•	iteration count 
•	qubit count 
•	simulation status. 
________________________________________
FR-013.1 — Ground-State Energy
Display:
Estimated Ground-State Energy
with appropriate units/formatting from the backend.
________________________________________
FR-013.2 — Convergence
Display:
Converged
or:
Did not converge within iteration limit
________________________________________
FR-013.3 — Iteration Count
Display:
Iterations completed
________________________________________
FR-013.4 — Qubit Count
Display:
Number of qubits
________________________________________
FR-013.5 — Simulation Status
Display:
Completed
or appropriate failure/in-progress status.
________________________________________
FR-013.6 — Energy History
Where available:
Iteration → Energy
shall be plotted as the convergence chart.
________________________________________
354. FR-013.7 — Reference Comparison
Where a reference calculation is implemented, the system may show:
VQE Energy
Reference Energy
Difference
The source discusses classical reference comparison for small systems. 
________________________________________
355. FR-013.8 — Scientific Interpretation Rule
The system shall never automatically translate:
Ground-state energy
into:
Battery quality score
The source explicitly prohibits this interpretation. 
________________________________________
356. FR-014 — Candidate Comparison
The system shall allow completed simulations to be compared.
________________________________________
FR-014.1 — Select Candidates
The user selects two or more completed simulations.
________________________________________
FR-014.2 — Normalize Results
The system shall present comparable metrics in a consistent structure.
________________________________________
FR-014.3 — Comparison Metrics
MVP:
Ground-state energy
Convergence
Iterations
Qubit count
Reference difference where available
Simulation configuration
________________________________________
FR-014.4 — No Fake Ranking
The system shall not produce an arbitrary:
Battery Score = 97%
The source explicitly says:
Do not create fake scores. 
________________________________________
357. FR-015 — AI / RAG Explanation
The explanation system shall be independent from VQE.
________________________________________
FR-015.1 — User Question
The user can ask:
What does this result mean?
or another question about the simulation.
________________________________________
FR-015.2 — Retrieval
If RAG is enabled:
Question
 ↓
Retriever
 ↓
Scientific papers / material information / knowledge base
 ↓
Relevant context
This exact architecture is specified in the source. 
________________________________________
FR-015.3 — LLM Explanation
The LLM shall generate an explanation based on the retrieved context and simulation information.
________________________________________
FR-015.4 — Grounding
Where RAG is used, the explanation should expose its supporting source/context where feasible.
________________________________________
FR-015.5 — Scientific Boundary
The AI shall not claim:
"This is definitely the best battery."
It should explain:
"This simulation provides computational evidence about
the modeled quantum system. Additional material-level
calculations and laboratory validation are required."
This follows the project's mandatory scientific-accuracy boundary. 
________________________________________
358. FR-016 — Dashboard
The dashboard shall contain the seven defined pages.
The source explicitly specifies this exact page structure. 
________________________________________
Page 1
Material Selection
Requirements:
FR-016.1
Display candidate library

FR-016.2
Search candidates

FR-016.3
Select candidate

FR-016.4
Display candidate information

FR-016.5
Continue to configuration
________________________________________
359. Page 2
Simulation Configuration
FR-016.6
Display selected candidate

FR-016.7
Select ansatz

FR-016.8
Select optimizer

FR-016.9
Set iteration limit

FR-016.10
Select backend

FR-016.11
Configure noise

FR-016.12
Validate configuration

FR-016.13
Start simulation
________________________________________
360. Page 3
Running Simulation
FR-016.14
Display simulation ID

FR-016.15
Display current stage

FR-016.16
Display progress

FR-016.17
Display current iteration

FR-016.18
Display current energy where available

FR-016.19
Display pipeline stages

FR-016.20
Display failure state
________________________________________
361. Page 4
Quantum Processing
FR-016.21
Display molecular representation

FR-016.22
Display Hamiltonian stage

FR-016.23
Display fermionic representation

FR-016.24
Display Jordan-Wigner mapping

FR-016.25
Display qubit representation

FR-016.26
Display ansatz

FR-016.27
Display VQE workflow
________________________________________
362. Page 5
Results
FR-016.28
Display ground-state energy

FR-016.29
Display convergence

FR-016.30
Display iteration count

FR-016.31
Display qubit count

FR-016.32
Display simulation status

FR-016.33
Display convergence graph

FR-016.34
Display reference comparison where available
________________________________________
363. Page 6
Candidate Comparison
FR-016.35
Select simulations

FR-016.36
Compare computational results

FR-016.37
Display comparison table

FR-016.38
Display comparison visualization

FR-016.39
Avoid unsupported scoring
________________________________________
364. Page 7
AI Explanation
FR-016.40
Display simulation context

FR-016.41
Accept user question

FR-016.42
Retrieve relevant context if RAG enabled

FR-016.43
Generate explanation

FR-016.44
Display scientific limitations
________________________________________
365. FR-017 — Simulation History / Traceability
Every simulation should retain enough information to reproduce/understand what was run.
Minimum:
Simulation ID
Candidate
Configuration
Timestamp
Status
Iterations
Final energy
Convergence
Qubit count
The source strongly emphasizes preserving the complete reasoning and computational flow, so traceability is important. 
________________________________________
366. FR-017.1 — Configuration Reproducibility
The system should store:
Ansatz
Optimizer
Backend
Noise configuration
Iteration limit
Convergence settings
This is a recommended implementation requirement supporting reproducibility.
________________________________________
367. FR-017.2 — Failed Simulation History
Failed simulations should not disappear.
They should retain:
Simulation ID
Failure stage
Error message
Configuration
Timestamp
This will make development and debugging much easier.
________________________________________
368. FR-018 — Error Handling
Errors must be associated with the appropriate layer.
________________________________________
Chemistry Error
CHEMISTRY_ERROR
________________________________________
Hamiltonian Error
HAMILTONIAN_ERROR
________________________________________
Mapping Error
MAPPING_ERROR
________________________________________
Quantum Error
QUANTUM_EXECUTION_ERROR
________________________________________
VQE Error
VQE_ERROR
________________________________________
Non-Convergence
This is not necessarily a system crash.
It should be represented as:
COMPLETED_WITHOUT_CONVERGENCE
or equivalent status, depending on final implementation.
The exact status name is TBD.
________________________________________
369. User Validation Requirements
Before running:
Candidate
    ✓

Configuration
    ✓

Backend
    ✓

Ansatz
    ✓

Optimizer
    ✓

Iterations
    ✓
Only after validation:
RUN SIMULATION
becomes active.
________________________________________
370. System-Level Acceptance Criteria
A feature is not considered complete merely because the frontend button exists.
For each major feature:
Frontend
   ↓
API
   ↓
Backend
   ↓
Scientific Processing
   ↓
Result
   ↓
Frontend Visualization
must work end-to-end.
________________________________________
371. Core MVP Acceptance Test
The most important acceptance test is:
Test A — Complete Simulation
1. Open dashboard
2. Select supported candidate
3. Configure simulation
4. Click Run
5. Receive simulation ID
6. Observe execution stages
7. Chemistry processing completes
8. Hamiltonian generated
9. Jordan-Wigner mapping completes
10. VQE executes
11. Convergence/result produced
12. Ground-state energy displayed
13. Convergence graph displayed
14. Simulation marked complete
If this works, the core scientific MVP works.
________________________________________
372. Candidate Comparison Acceptance Test
1. Run candidate A
2. Run candidate B
3. Complete both
4. Open Comparison
5. Select both
6. Compare results
7. View computational metrics
The system must not fabricate unsupported metrics.
________________________________________
373. AI Explanation Acceptance Test
1. Complete simulation
2. Open AI Explanation
3. Ask a scientific question
4. Retrieve context if RAG is enabled
5. Generate response
6. Display explanation
7. Preserve scientific limitations
________________________________________
374. Functional Requirement Priority
We now classify requirements.
Priority	Meaning
P0	Absolutely required for MVP
P1	Important after core pipeline
P2	Enhancement
P3	Future research
P0
Candidate selection
Simulation configuration
Chemistry preprocessing
Hamiltonian
Jordan-Wigner
Qubit representation
Ansatz
VQE
Simulation execution
Ground-state energy
Convergence
Results dashboard
P1
Candidate comparison
Reference comparison
AI/ML screening
P2
RAG
GenAI explanation
Generative candidate creation
Advanced visualizations
P3
Large-scale material discovery
Real quantum hardware
Experimental integration
Industrial-scale candidate search
The source's roadmap similarly places core quantum/backend/dashboard development before AI/RAG enhancement and advanced material simulation. 
________________________________________
375. Non-Functional Requirements
These are equally important.
NFR-001 — Reliability
A failed simulation must produce a clear error rather than silently returning an incorrect result.
________________________________________
NFR-002 — Reproducibility
The system should retain simulation configuration and execution metadata.
________________________________________
NFR-003 — Scientific Transparency
The user should be able to understand:
Input
 ↓
Processing
 ↓
Quantum representation
 ↓
VQE
 ↓
Result
________________________________________
NFR-004 — Explainability
The dashboard must distinguish:
Computed result
from:
AI-generated explanation
________________________________________
NFR-005 — No Unsupported Claims
The application must not imply that the prototype:
•	manufactures batteries 
•	proves battery quality 
•	replaces experiments 
•	guarantees quantum advantage. 
These limitations are explicitly required by the source. 
________________________________________
376. NFR-006 — Performance
The frontend should remain responsive while simulation runs in the backend.
Therefore:
Frontend
   ≠
blocked by VQE
The simulation should execute as a backend job.
________________________________________
377. NFR-007 — Scalability
The architecture should allow:
Small molecule
     ↓
More candidates
     ↓
More simulations
     ↓
Larger computational workflows
without rewriting the frontend architecture.
________________________________________
378. NFR-008 — Maintainability
Scientific components should remain separated:
Chemistry Service
Quantum Service
VQE Service
Candidate Service
Result Service
Explanation Service
This prevents the entire backend from becoming one large scientific script.
________________________________________
379. NFR-009 — Security
The backend shall:
•	validate inputs 
•	restrict unsupported parameters 
•	prevent arbitrary execution 
•	limit computational resources 
•	sanitize requests 
•	safely handle failures. 
________________________________________
380. NFR-010 — Scientific Correctness
The application shall preserve these distinctions:
AI candidate generation
        ≠
Quantum simulation

Quantum computing
        ≠
Quantum battery

Quantum chemistry
        ≠
Battery manufacturing

Ground-state energy
        ≠
Battery performance

RAG
        ≠
VQE

Classical computing
        ≠
"obsolete because quantum exists"
The source explicitly requires these distinctions. 
________________________________________
381. Final Functional Architecture
Putting all requirements together:
                         USER
                          │
                          ▼
                  ┌───────────────┐
                  │   FRONTEND    │
                  └───────┬───────┘
                          │
                          ▼
                     REST API
                          │
             ┌────────────┴─────────────┐
             │                          │
             ▼                          ▼
      Candidate Layer             Simulation Layer
             │                          │
             ▼                          ▼
         AI / ML                  Configuration
             │                          │
             ▼                          ▼
    Classical Screening          Chemistry Engine
             │                          │
             └────────────┬─────────────┘
                          ▼
                   Hamiltonian
                          ▼
              Fermionic Representation
                          ▼
                  Jordan-Wigner
                          ▼
                  Qubit Hamiltonian
                          ▼
                       Ansatz
                          ▼
                       VQE
                          │
                 ┌────────┴────────┐
                 │                 │
             Quantum           Classical
             Evaluation        Optimizer
                 │                 │
                 └────────┬────────┘
                          ↺
                       VQE Loop
                          │
                          ▼
                      Convergence
                          │
                          ▼
                 Ground-State Energy
                          │
                          ▼
                    Results Store
                          │
                 ┌────────┴────────┐
                 ▼                 ▼
             Dashboard         Comparison
                 │
                 ▼
             User Question
                 │
                 ▼
                 RAG
                 │
                 ▼
                LLM
                 │
                 ▼
          Scientific Explanation
________________________________________
382. Phase 9 Complete
At this point, the PRD has locked:
Product flow
7 pages
Backend flow
API → orchestration → chemistry → quantum → VQE → results
Scientific flow
candidate → chemistry → Hamiltonian → fermionic representation → Jordan-Wigner → qubits → ansatz → VQE → energy
Intelligence flow
AI/ML → screening → quantum
Explanation flow
question → RAG → context → LLM → explanation
Requirements
FR-001 through FR-018 + NFR requirements
Scientific boundaries
Explicitly defined and protected.
The source itself requires a realistic hackathon MVP rather than pretending to perform industrial-scale quantum material discovery. 
PRD — PHASE 10
Database & Data Architecture Specification
We continue the same locked flow. No changes to the product journey.
The source defines the core data flow as:
User → Frontend → API → Material/Candidate Database → Material Structure → Chemistry Preprocessing → Molecular Integrals → Fermionic Hamiltonian → Jordan-Wigner → Qubit Hamiltonian → Ansatz → Quantum Circuit → Measurement → Expectation Value → Classical Optimizer → Repeat → Convergence → Ground-State Energy → Post-processing → API → Dashboard → User. 
The database therefore has one primary job:
Preserve the complete scientific and computational lineage of every candidate and every simulation.
It should not try to perform chemistry itself.
________________________________________
383. Database Architecture Principle
The database must represent this chain:
CANDIDATE
   │
   ▼
MATERIAL STRUCTURE
   │
   ▼
SIMULATION
   │
   ▼
SIMULATION CONFIGURATION
   │
   ▼
CHEMISTRY PROCESSING
   │
   ▼
HAMILTONIAN
   │
   ▼
QUBIT MAPPING
   │
   ▼
VQE RUN
   │
   ▼
VQE ITERATIONS
   │
   ▼
FINAL RESULT
   │
   ├──────────────► COMPARISON
   │
   └──────────────► AI / RAG EXPLANATION
This is the database representation of the already-established scientific pipeline.
________________________________________
384. Data Ownership
We will divide data into six ownership domains.
Domain	Owns
Candidate Domain	Candidate/material information
Chemistry Domain	Structures, geometry, molecular data
Simulation Domain	Simulation configuration and state
Quantum Domain	Hamiltonian, mapping, VQE information
Results Domain	Energy, convergence, metrics
Intelligence Domain	AI screening, RAG, explanations
This prevents one giant simulations table from becoming unmanageable.
________________________________________
385. Core Entities
The canonical database entities are:
1. users
2. candidates
3. candidate_sources
4. candidate_structures
5. screening_runs
6. simulations
7. simulation_configurations
8. chemistry_runs
9. molecular_integrals
10. hamiltonians
11. qubit_mappings
12. vqe_runs
13. vqe_iterations
14. simulation_results
15. reference_results
16. candidate_comparisons
17. ai_explanations
18. rag_documents
19. rag_chunks
20. rag_retrievals
21. audit_logs
Not all need to be implemented in the first MVP.
________________________________________
386. Entity 1 — users
This represents the researcher/user interacting with the application.
Fields
Field	Type	Purpose
id	UUID	Primary key
name	VARCHAR	Display name
email	VARCHAR	User identity
role	VARCHAR	Researcher/admin/etc.
status	VARCHAR	Account state
created_at	TIMESTAMP	Creation
updated_at	TIMESTAMP	Last update
Authentication details should remain separate from scientific data where possible.
________________________________________
387. Entity 2 — candidates
This is one of the most important tables.
A candidate represents the material/molecular candidate entering the computational pipeline.
The source emphasizes that users should select a material rather than manually enter technical quantum information. 
Fields
Field	Type	Purpose
id	UUID	Primary key
candidate_code	VARCHAR	Human-readable ID
name	VARCHAR	Candidate name
formula	VARCHAR	Chemical formula
candidate_type	VARCHAR	Molecular/material/etc.
description	TEXT	Description
source_id	UUID	Candidate source
status	VARCHAR	Candidate state
created_at	TIMESTAMP	Creation
updated_at	TIMESTAMP	Modification
________________________________________
388. Candidate Status
Use a controlled status model:
DISCOVERED
      ↓
SCREENING
      ↓
ELIGIBLE
      ↓
SELECTED
      ↓
SIMULATED
      ↓
EVALUATED
Possible rejection:
DISCOVERED
      ↓
SCREENING
      ↓
REJECTED
This reflects the source's separation between candidate generation, classical screening, quantum evaluation, and later validation. 
________________________________________
389. Entity 3 — candidate_sources
We need to know where a candidate came from.
Possible source types:
EXISTING_DATABASE
AI_GENERATED
USER_PROPOSED
RESEARCH_DATASET
OTHER
These should be treated as source categories, not claims that every category is already implemented.
Fields
id
source_type
source_name
source_reference
metadata
created_at
________________________________________
390. Entity 4 — candidate_structures
This stores the structural representation needed for chemistry processing.
The source identifies:
•	atoms 
•	atomic numbers 
•	electron count 
•	geometry 
•	coordinates 
•	charge 
•	spin 
•	orbitals. 
Fields
Field	Type
id	UUID
candidate_id	UUID
structure_version	INTEGER
geometry_format	VARCHAR
coordinates	JSONB
atomic_numbers	JSONB
electron_count	INTEGER
charge	INTEGER
spin	VARCHAR
orbital_metadata	JSONB
created_at	TIMESTAMP
________________________________________
391. Why coordinates Should Be JSON
We should not create:
atom1_x
atom1_y
atom1_z
atom2_x
atom2_y
...
Instead:
[
  {"element": "H", "x": 0.0, "y": 0.0, "z": 0.0},
  {"element": "H", "x": 0.0, "y": 0.0, "z": 0.74}
]
This keeps the schema flexible.
The exact structural representation will depend on the chemistry implementation.
________________________________________
392. Entity 5 — screening_runs
AI/ML and classical screening must remain separate from the quantum simulation.
The source explicitly defines:
Candidate generation
        ↓
Classical screening
        ↓
Quantum chemistry evaluation
Fields
id
candidate_id
screening_type
model_name
model_version
input_features
prediction
score
decision
reason
created_at
________________________________________
393. Screening Decision
Use:
PENDING
ELIGIBLE
REJECTED
REQUIRES_REVIEW
Do not store a meaningless universal "battery quality score."
The source explicitly prohibits fabricated scores and says candidate comparison must use scientifically relevant metrics. 
________________________________________
394. Entity 6 — simulations
This is the parent entity for an actual computational run.
Fields
id
simulation_code
candidate_id
user_id
status
current_stage
started_at
completed_at
error_code
error_message
created_at
updated_at
Example:
SIM-000042
________________________________________
395. Simulation Status
Canonical state machine:
CREATED
   ↓
QUEUED
   ↓
PREPARING
   ↓
CHEMISTRY_PROCESSING
   ↓
HAMILTONIAN_GENERATION
   ↓
QUBIT_MAPPING
   ↓
VQE_INITIALIZING
   ↓
VQE_RUNNING
   ↓
POST_PROCESSING
   ↓
COMPLETED
Failure can occur from any processing state:
                    ┌──► FAILED
                    │
PROCESSING ─────────┤
                    │
                    └──► next stage
________________________________________
396. Entity 7 — simulation_configurations
A simulation should have its configuration stored separately.
Fields
id
simulation_id
ansatz_name
optimizer_name
backend_name
maximum_iterations
convergence_threshold
noise_enabled
noise_configuration
configuration_json
created_at
This lets us reproduce what was actually executed.
________________________________________
397. Why Configuration Must Be Stored
Imagine:
Candidate A
was simulated twice.
Run 1
Ansatz = A
Optimizer = X
Iterations = 100
Run 2
Ansatz = B
Optimizer = Y
Iterations = 500
The results cannot be interpreted correctly without knowing these configurations.
Therefore:
Simulation result without configuration is incomplete scientific data.
________________________________________
398. Entity 8 — chemistry_runs
This records the chemistry preprocessing stage.
Fields
id
simulation_id
candidate_structure_id
chemistry_driver
method
basis_set
electron_count
orbital_count
status
output_metadata
started_at
completed_at
The exact chemistry method/basis-set fields remain implementation-dependent because the source does not finalize one particular chemistry configuration.
________________________________________
399. Entity 9 — molecular_integrals
This represents the molecular-integral stage.
Fields
id
chemistry_run_id
integral_type
representation_format
data
metadata
created_at
Potentially:
one_electron_integrals
two_electron_integrals
The source explicitly requires the molecular-integral stage before the fermionic Hamiltonian. 
________________________________________
400. Entity 10 — hamiltonians
This represents the electronic Hamiltonian.
Fields
id
simulation_id
chemistry_run_id
representation_type
term_count
operator_data
constant_term
metadata
created_at
Example:
representation_type =
FERMIONIC
________________________________________
401. Hamiltonian Representation
The data flow must preserve:
Molecular Integrals
       ↓
Fermionic Hamiltonian
The source specifically says not to skip electron-electron interaction and requires one- and two-electron terms to be explained. 
________________________________________
402. Entity 11 — qubit_mappings
This stores the result of mapping the fermionic Hamiltonian to qubit operators.
Fields
id
simulation_id
hamiltonian_id
mapping_method
qubit_count
pauli_terms
constant_term
metadata
created_at
For the locked architecture:
mapping_method = JORDAN_WIGNER
The source defines the transformation:
Fermionic operators
        ↓
Jordan-Wigner
        ↓
Pauli/qubit operators
________________________________________
403. Entity 12 — vqe_runs
One simulation may contain one primary VQE execution.
Fields
id
simulation_id
qubit_mapping_id
ansatz_name
optimizer_name
initial_parameters
parameter_count
maximum_iterations
convergence_threshold
status
final_energy
final_parameters
iteration_count
converged
started_at
completed_at
________________________________________
404. Entity 13 — vqe_iterations
This table is essential.
Instead of storing only the final energy, we preserve the complete optimization trajectory.
Fields
id
vqe_run_id
iteration_number
energy
parameters
expectation_value
optimizer_metadata
execution_time
created_at
Example:
Iteration	Energy
1	-1.10
2	-1.25
3	-1.31
4	-1.34
5	-1.34
These values are illustrative only.
________________________________________
405. Why VQE Iterations Matter
The source explicitly requires the VQE loop:
Initial parameters
 ↓
Ansatz
 ↓
Quantum execution
 ↓
Measurement
 ↓
Expectation value
 ↓
Energy
 ↓
Classical optimizer
 ↓
Updated parameters
 ↓
Repeat
 ↓
Convergence
Therefore the database must preserve enough information to reconstruct this loop.
________________________________________
406. Entity 14 — simulation_results
This is the normalized final result.
Fields
id
simulation_id
vqe_run_id
ground_state_energy
energy_unit
converged
iteration_count
qubit_count
result_status
result_metadata
created_at
Primary outputs defined by the source are:
•	ground-state energy 
•	convergence 
•	iteration count 
•	qubit count 
•	simulation status. 
________________________________________
407. Entity 15 — reference_results
Optional but useful for validation.
Fields
id
simulation_id
method_name
reference_energy
energy_unit
difference
relative_error
metadata
created_at
The source discusses classical reference comparison for small systems, but does not require a specific reference method as finalized implementation. Therefore this remains optional.
________________________________________
408. Entity 16 — candidate_comparisons
This represents a comparison session.
Fields
id
created_by
comparison_name
created_at
updated_at
Then a linking table:
candidate_comparison_items
id
comparison_id
candidate_id
simulation_id
display_order
This allows:
Comparison
 ├── Candidate A / Simulation A
 ├── Candidate B / Simulation B
 └── Candidate C / Simulation C
________________________________________
409. What Comparison Stores
Comparison should reference actual computational evidence:
Ground-state energy
Convergence
Iteration count
Qubit count
Reference difference
Configuration
It should not store an invented:
overall_battery_score = 93
because the source explicitly prohibits such unsupported scoring. 
________________________________________
410. Entity 17 — rag_documents
This belongs to the explanation subsystem.
Fields
id
title
source_type
source_reference
document_hash
metadata
created_at
updated_at
Examples of source types:
SCIENTIFIC_PAPER
MATERIAL_INFORMATION
KNOWLEDGE_BASE
OTHER
________________________________________
411. Entity 18 — rag_chunks
A document should be divided into retrievable chunks.
rag_documents
      │
      ├── chunk 1
      ├── chunk 2
      ├── chunk 3
      └── chunk N
Fields
id
document_id
chunk_index
content
embedding
metadata
created_at
The exact vector database/embedding technology is TBD because the source defines the RAG architecture but does not finalize the implementation technology.
________________________________________
412. Entity 19 — rag_retrievals
Every AI explanation can optionally retain what was retrieved.
Fields
id
simulation_id
user_id
question
retrieved_context
retrieval_metadata
created_at
This is important for traceability.
________________________________________
413. Entity 20 — ai_explanations
Stores the generated explanation.
Fields
id
simulation_id
user_id
question
answer
model_name
model_version
rag_enabled
retrieval_id
limitations_text
created_at
The explanation is separate from the computational result.
That distinction is important because:
VQE
 ↓
computes

RAG
 ↓
retrieves

LLM
 ↓
explains
The source explicitly states that RAG does not perform VQE. 
________________________________________
414. Entity 21 — audit_logs
Every important state-changing operation should be traceable.
Fields
id
user_id
entity_type
entity_id
action
old_value
new_value
ip_address
created_at
Examples:
SIMULATION_CREATED
SIMULATION_STARTED
SIMULATION_COMPLETED
SIMULATION_FAILED
CANDIDATE_UPDATED
CONFIGURATION_CHANGED
________________________________________
415. Complete Entity Relationship
The core relational structure becomes:
USER
 │
 ├───────────────┐
 │               │
 ▼               ▼
CANDIDATE      SIMULATION
 │               │
 │               ├── CONFIGURATION
 │               │
 │               ├── CHEMISTRY RUN
 │               │       │
 │               │       └── MOLECULAR INTEGRALS
 │               │
 │               ├── HAMILTONIAN
 │               │       │
 │               │       └── QUBIT MAPPING
 │               │
 │               └── VQE RUN
 │                       │
 │                       ├── VQE ITERATIONS
 │                       │
 │                       └── RESULT
 │
 ├── STRUCTURE
 │
 └── SCREENING RUN
And separately:
SIMULATION
    │
    ├────────► COMPARISON
    │
    └────────► AI EXPLANATION
                     │
                     ▼
                 RAG RETRIEVAL
                     │
                     ▼
                 RAG DOCUMENT
                     │
                     ▼
                 RAG CHUNK
________________________________________
416. Full Relationship Model
users
  │
  ├──────────────┐
  │              │
  ▼              ▼
candidates    simulations
  │              │
  │              ├── simulation_configurations
  │              │
  │              ├── chemistry_runs
  │              │       │
  │              │       └── molecular_integrals
  │              │
  │              ├── hamiltonians
  │              │       │
  │              │       └── qubit_mappings
  │              │
  │              ├── vqe_runs
  │              │       │
  │              │       ├── vqe_iterations
  │              │       └── simulation_results
  │              │
  │              ├── reference_results
  │              │
  │              ├── candidate_comparisons
  │              │
  │              └── ai_explanations
  │
  ├── candidate_sources
  │
  ├── candidate_structures
  │
  └── screening_runs
________________________________________
417. Data Lifecycle
The lifecycle is fixed around the project flow.
Stage 1 — Candidate Creation
Candidate
   ↓
Stored
________________________________________
Stage 2 — Structure
Candidate
   ↓
Structure
   ↓
Stored
________________________________________
Stage 3 — Screening
Candidate
   ↓
Screening
   ↓
Eligible / Rejected
________________________________________
Stage 4 — Simulation
Eligible Candidate
   ↓
Simulation Created
________________________________________
Stage 5 — Chemistry
Simulation
   ↓
Chemistry Run
   ↓
Molecular Data
________________________________________
Stage 6 — Quantum Representation
Molecular Data
   ↓
Hamiltonian
   ↓
Jordan-Wigner
   ↓
Qubit Hamiltonian
________________________________________
Stage 7 — VQE
Qubit Hamiltonian
   ↓
VQE
   ↓
Iterations
   ↓
Convergence
________________________________________
Stage 8 — Result
VQE
   ↓
Simulation Result
________________________________________
Stage 9 — Interpretation
Result
   ↓
Comparison
   +
RAG/GenAI
________________________________________
418. Data Immutability Rules
Some scientific records should become effectively immutable after completion.
For example:
Completed Simulation
should not have its:
Hamiltonian
VQE iterations
final energy
silently modified.
If something needs to change:
New simulation/version
should be created.
This preserves scientific lineage.
________________________________________
419. Versioning
Candidate structures can change.
Therefore:
Candidate
   │
   ├── Structure v1
   ├── Structure v2
   └── Structure v3
A simulation must point to the exact structure version used.
So:
simulation
   ↓
candidate_structure_id
rather than only:
candidate_id
This prevents historical simulations from becoming ambiguous.
________________________________________
420. Configuration Versioning
Likewise:
Simulation
     ↓
Configuration Snapshot
The configuration should be stored as it existed when the simulation started.
Do not dynamically read a "current configuration" later and pretend it was used in the old run.
________________________________________
421. Data Integrity Constraints
Important foreign-key rules:
simulation.candidate_id
    → candidates.id

candidate_structures.candidate_id
    → candidates.id

chemistry_runs.simulation_id
    → simulations.id

hamiltonians.simulation_id
    → simulations.id

qubit_mappings.hamiltonian_id
    → hamiltonians.id

vqe_runs.simulation_id
    → simulations.id

vqe_iterations.vqe_run_id
    → vqe_runs.id

simulation_results.simulation_id
    → simulations.id
________________________________________
422. Delete Policy
We should avoid hard-deleting completed scientific records.
Prefer:
status = ARCHIVED
or a soft-delete mechanism.
Why?
Because deleting:
Simulation
could break:
Comparison
AI Explanation
Audit Trail
Research History
________________________________________
423. Indexing Strategy
Important indexes:
candidates.formula
candidates.status

simulations.candidate_id
simulations.user_id
simulations.status
simulations.created_at

vqe_iterations.vqe_run_id
vqe_iterations.iteration_number

simulation_results.simulation_id

screening_runs.candidate_id

ai_explanations.simulation_id
________________________________________
424. JSON Fields
JSON/JSONB should be used where the structure may evolve.
Good candidates:
coordinates
orbital_metadata
configuration_json
noise_configuration
operator_data
pauli_terms
result_metadata
screening_features
retrieval_metadata
But core relational identifiers and searchable fields should remain normal columns.
________________________________________
425. What Should NOT Be One Huge JSON Object
We should not store the entire simulation as:
{
  "candidate": {},
  "chemistry": {},
  "hamiltonian": {},
  "vqe": {},
  "results": {},
  "comparison": {}
}
That would make:
•	querying 
•	filtering 
•	indexing 
•	relationships 
•	history 
•	comparison 
much harder.
The scientific entities deserve proper relational representation.
________________________________________
426. MVP Database
We do not need all 21 tables on day one.
The first implementation should use:
users
candidates
candidate_structures
simulations
simulation_configurations
chemistry_runs
hamiltonians
qubit_mappings
vqe_runs
vqe_iterations
simulation_results
That is enough to support the core pipeline.
________________________________________
427. Phase-2 Database
Then add:
screening_runs
reference_results
candidate_comparisons
for AI/classical screening and candidate analysis.
________________________________________
428. Phase-3 Database
Then:
rag_documents
rag_chunks
rag_retrievals
ai_explanations
for the RAG/GenAI subsystem.
________________________________________
429. Audit Layer
Finally:
audit_logs
for stronger traceability.
________________________________________
430. Database-to-Frontend Mapping
The seven frontend pages now map cleanly to the database.
Page	Main Data
Material Selection	candidates, candidate_structures
Simulation Configuration	simulations, simulation_configurations
Running Simulation	simulations, chemistry_runs, vqe_runs
Quantum Processing	hamiltonians, qubit_mappings, vqe_runs
Results	simulation_results, vqe_iterations
Candidate Comparison	candidate_comparisons, simulation_results
AI Explanation	ai_explanations, rag_retrievals, rag_documents
The seven-page dashboard is explicitly defined in the source. 
________________________________________
431. Backend Data Flow
The backend should therefore behave like:
POST /simulation
       │
       ▼
Create simulations
       │
       ▼
Create configuration
       │
       ▼
Chemistry service
       │
       ▼
Save chemistry_runs
       │
       ▼
Generate Hamiltonian
       │
       ▼
Save hamiltonians
       │
       ▼
Jordan-Wigner
       │
       ▼
Save qubit_mappings
       │
       ▼
VQE
       │
       ├── Save vqe_runs
       │
       ├── Save vqe_iterations
       │
       ▼
Save simulation_results
       │
       ▼
Return result
________________________________________
432. Critical Architecture Rule
The database does not execute VQE.
It stores:
Input
Configuration
Intermediate scientific artifacts
Execution metadata
Iterations
Results
The actual scientific processing belongs to the computational services.
This preserves the separation already established in the project.
________________________________________
433. Data Ownership Architecture
The complete architecture becomes:
                   APPLICATION
                       │
          ┌────────────┼─────────────┐
          │            │             │
          ▼            ▼             ▼
      Candidate     Simulation     AI/RAG
       Service       Service       Service
          │            │             │
          └────────────┼─────────────┘
                       ▼
                  DATA ACCESS
                       │
                       ▼
                    DATABASE
                       │
          ┌────────────┼─────────────┐
          ▼            ▼             ▼
      Candidate     Quantum       Results
        Data          Data          Data
                       │
                       ▼
                    AUDIT
________________________________________
434. Final Database Architecture
This is now the locked database model for the PRD:
                         USERS
                           │
                           ▼
                      CANDIDATES
                           │
             ┌─────────────┴─────────────┐
             ▼                           ▼
     CANDIDATE SOURCES          CANDIDATE STRUCTURES
             │                           │
             ▼                           ▼
       SCREENING RUNS              SIMULATIONS
                                         │
                              ┌──────────┼──────────┐
                              ▼          ▼          ▼
                         CONFIG      CHEMISTRY   AUDIT
                                         │
                                         ▼
                              MOLECULAR INTEGRALS
                                         │
                                         ▼
                                  HAMILTONIAN
                                         │
                                         ▼
                                  QUBIT MAPPING
                                         │
                                         ▼
                                     VQE RUN
                                         │
                              ┌──────────┴──────────┐
                              ▼                     ▼
                       VQE ITERATIONS        FINAL RESULT
                                                    │
                              ┌─────────────────────┼─────────────────┐
                              ▼                     ▼                 ▼
                         COMPARISON            AI EXPLANATION    REFERENCE
                                                    │
                                                    ▼
                                               RAG RETRIEVAL
                                                    │
                                                    ▼
                                             RAG DOCUMENTS
                                                    │
                                                    ▼
                                               RAG CHUNKS
________________________________________
435. One Important Correction to Keep Locked
The source contains some earlier conversational language that described quantum simulation as a kind of final validation and even used phrases such as "proves which one is the absolute best candidate." 
For the actual PRD, we should not encode that as system behavior.
Our database therefore stores:
computational evidence
not:
proof of commercial battery superiority.
That is consistent with the later, more scientifically careful parts of the source, which state that ground-state energy alone does not determine battery performance and that laboratory validation remains necessary.
PHASE 11 — API ARCHITECTURE
We continue the same locked architecture. I am not changing the project flow.
One important distinction before we proceed: the document contains an illustrative /api/simulate flow with fields such as material, optimizer, and max_iterations, and it also shows a JSON result. However, elsewhere the document explicitly says APIs should be treated as proposed, not already implemented. 
So from this point:
The API contract below is our finalized PRD design, not a claim that these APIs already exist.
________________________________________
436. API Architecture Goal
The API is the bridge between:
FRONTEND
    ↓
PYTHON BACKEND API
    ↓
SCIENTIFIC COMPUTATION PIPELINE
    ↓
DATABASE
    ↓
RESULT
    ↓
FRONTEND
The source's technical architecture explicitly places a Python API between the dashboard and the chemistry/quantum layers. 
________________________________________
437. Backend Responsibility
The backend has five major responsibilities:
1. Input management
Receive:
•	selected candidate 
•	simulation configuration 
•	optimizer 
•	iteration limit 
•	convergence configuration 
2. Scientific orchestration
Coordinate:
Candidate
 ↓
Chemistry
 ↓
Hamiltonian
 ↓
Jordan-Wigner
 ↓
Qubit Hamiltonian
 ↓
VQE
3. Persistence
Store:
•	simulation 
•	configuration 
•	intermediate artifacts 
•	VQE iterations 
•	final result 
4. Result processing
Convert the computational output into a frontend-friendly response.
5. Explanation
Connect simulation results to the optional RAG/GenAI layer.
________________________________________
438. API Base URL
For the PRD:
/api/v1
So instead of:
/api/simulate
we use:
/api/v1/simulations
This gives us versioning from the beginning.
________________________________________
439. Authentication
Protected APIs will use:
Authorization: Bearer <JWT>
Public APIs should be kept to the absolute minimum.
Public
GET /api/v1/health
Authenticated
Everything involving:
•	candidates 
•	simulations 
•	results 
•	comparisons 
•	AI explanations 
________________________________________
440. API Modules
The complete backend API will contain:
AUTH
 │
 ├── CANDIDATES
 │
 ├── SCREENING
 │
 ├── SIMULATIONS
 │
 ├── CHEMISTRY
 │
 ├── QUANTUM
 │
 ├── VQE
 │
 ├── RESULTS
 │
 ├── COMPARISON
 │
 └── AI / RAG
But the frontend should not call every internal scientific service directly.
The frontend communicates primarily with the API orchestrator.
________________________________________
441. MODULE 1 — Authentication
POST /api/v1/auth/register
Creates a user.
Request
{
  "name": "Researcher",
  "email": "researcher@example.com",
  "password": "********"
}
Response
{
  "user": {
    "id": "uuid",
    "name": "Researcher",
    "email": "researcher@example.com"
  }
}
________________________________________
POST /api/v1/auth/login
Request
{
  "email": "researcher@example.com",
  "password": "********"
}
Response
{
  "access_token": "jwt-token",
  "token_type": "bearer",
  "user": {
    "id": "uuid",
    "name": "Researcher",
    "role": "researcher"
  }
}
________________________________________
GET /api/v1/auth/me
Returns the currently authenticated user.
________________________________________
442. MODULE 2 — Candidate APIs
This is the first major scientific API group.
The user should select a candidate, rather than manually enter complex quantum information. The document explicitly establishes this abstraction. 
________________________________________
GET /api/v1/candidates
Returns available candidates.
Response
{
  "items": [
    {
      "id": "cand-001",
      "name": "Candidate A",
      "formula": "LiH",
      "candidate_type": "molecular",
      "status": "eligible"
    }
  ],
  "total": 1
}
________________________________________
GET /api/v1/candidates/{candidate_id}
Returns complete candidate information.
Candidate
 ├── basic information
 ├── source
 ├── structure
 └── screening information
________________________________________
POST /api/v1/candidates
Creates a candidate.
Request
{
  "name": "Candidate A",
  "formula": "LiH",
  "candidate_type": "molecular",
  "description": "Candidate material"
}
________________________________________
GET /api/v1/candidates/{candidate_id}/structure
Returns the structure associated with the candidate.
This is what the backend subsequently uses for chemistry preprocessing.
________________________________________
443. MODULE 3 — Screening APIs
This is deliberately separate from quantum simulation.
The source's intended pipeline is:
Candidate Generation
       ↓
Classical Screening
       ↓
Quantum Chemistry Evaluation
       ↓
Candidate Ranking
       ↓
Laboratory Validation
________________________________________
POST /api/v1/screening
Runs the configured screening process.
Request
{
  "candidate_ids": [
    "cand-001",
    "cand-002",
    "cand-003"
  ]
}
Response
{
  "screening_run_id": "screen-001",
  "results": [
    {
      "candidate_id": "cand-001",
      "decision": "eligible"
    },
    {
      "candidate_id": "cand-002",
      "decision": "rejected"
    }
  ]
}
No fake "battery score" is generated here.
________________________________________
444. MODULE 4 — Simulation APIs
This is the core API module.
The document's concrete frontend-to-backend example uses:
HTTP POST
/api/simulate
with:
{
  "material": "LiH",
  "optimizer": "COBYLA",
  "max_iterations": 100
}
We are formalizing that into the versioned API:
________________________________________
445. POST /api/v1/simulations
Creates and starts a simulation.
Request
{
  "candidate_id": "cand-001",
  "configuration": {
    "optimizer": "COBYLA",
    "ansatz": "EfficientSU2",
    "max_iterations": 100,
    "convergence_threshold": 0.000001
  }
}
________________________________________
446. Why the User Doesn't Send Chemistry Data
The user does not send:
atomic coordinates
Hamiltonian
Pauli operators
Jordan-Wigner equations
quantum gates
The backend obtains those.
The source explicitly says users should not manually enter the underlying quantum technical information. 
Therefore:
USER
 ↓
candidate_id
 ↓
BACKEND
 ↓
retrieve structure
 ↓
generate chemistry representation
________________________________________
447. Simulation Creation Response
The API should immediately return:
{
  "simulation_id": "sim-001",
  "status": "queued"
}
The frontend then tracks the simulation.
This is better than keeping the HTTP request open for the entire VQE execution.
________________________________________
448. Why Asynchronous Simulation?
The computational pipeline can contain:
Chemistry
 ↓
Hamiltonian
 ↓
Mapping
 ↓
VQE
 ↓
Iterations
So the browser should not depend on one extremely long synchronous HTTP request.
Instead:
POST /simulations
       ↓
simulation created
       ↓
202 Accepted
       ↓
frontend polls status
________________________________________
449. GET /api/v1/simulations/{simulation_id}
Returns current state.
Example
{
  "id": "sim-001",
  "candidate_id": "cand-001",
  "status": "vqe_running",
  "current_stage": "VQE",
  "progress": {
    "current_iteration": 42,
    "maximum_iterations": 100
  }
}
________________________________________
450. Simulation State
Frontend receives:
CREATED
QUEUED
PREPARING
CHEMISTRY_PROCESSING
HAMILTONIAN_GENERATION
QUBIT_MAPPING
VQE_INITIALIZING
VQE_RUNNING
POST_PROCESSING
COMPLETED
FAILED
This corresponds directly to the pipeline we locked in Phase 10.
________________________________________
451. POST /api/v1/simulations/{id}/cancel
Allows cancellation if the current execution stage supports cancellation.
Response
{
  "simulation_id": "sim-001",
  "status": "cancelled"
}
This is operationally useful but is a proposed API feature.
________________________________________
452. MODULE 5 — Chemistry APIs
These APIs are primarily backend/service-facing.
The frontend should generally not call them directly.
________________________________________
GET /api/v1/simulations/{id}/chemistry
Returns chemistry-processing metadata.
Example:
{
  "status": "completed",
  "driver": "PySCF",
  "electron_count": 2,
  "orbital_count": 4
}
The document identifies PySCF/a chemistry driver as part of the proposed technical architecture. 
________________________________________
GET /api/v1/simulations/{id}/structure
Returns the exact structure used for that simulation.
This is important for reproducibility.
________________________________________
453. MODULE 6 — Hamiltonian APIs
GET /api/v1/simulations/{id}/hamiltonian
Returns Hamiltonian metadata.
{
  "representation": "fermionic",
  "term_count": 12,
  "status": "generated"
}
The actual operator data may be returned only when needed.
________________________________________
454. GET /api/v1/simulations/{id}/qubit-mapping
Returns the mapped representation.
{
  "mapping_method": "Jordan-Wigner",
  "qubit_count": 4,
  "term_count": 12
}
The source's locked flow explicitly places Jordan-Wigner between the fermionic and qubit representations. 
________________________________________
455. MODULE 7 — VQE APIs
GET /api/v1/simulations/{id}/vqe
Returns VQE execution information.
{
  "status": "running",
  "ansatz": "EfficientSU2",
  "optimizer": "COBYLA",
  "current_iteration": 42,
  "max_iterations": 100,
  "converged": false
}
The source describes the ansatz → measurement → expectation value → optimizer → updated parameters loop. 
________________________________________
456. GET /api/v1/simulations/{id}/vqe/iterations
Returns convergence history.
{
  "iterations": [
    {
      "iteration": 1,
      "energy": -7.20
    },
    {
      "iteration": 2,
      "energy": -7.55
    },
    {
      "iteration": 3,
      "energy": -7.81
    }
  ]
}
The numbers above are illustrative.
The source itself uses a convergence-history array in its example response. 
________________________________________
457. MODULE 8 — Results APIs
GET /api/v1/simulations/{id}/results
This is the primary results endpoint.
Response
{
  "simulation_id": "sim-001",
  "status": "completed",
  "ground_state_energy": -7.882,
  "energy_unit": "hartree",
  "converged": true,
  "iteration_count": 42,
  "qubit_count": 4
}
These correspond to the project's defined primary outputs: ground-state energy, convergence, iteration count, qubit count, and simulation status. 
________________________________________
458. Important Scientific Correction
The source contains an earlier illustrative response with:
"stability_score": 92,
"improvement_vs_liion": "+18%"
We will NOT make these core API outputs.
Why?
Because the document later explicitly establishes that:
ground-state energy alone is not a complete battery-performance metric.
It states that additional calculations are required to connect the quantum result to practical battery properties. 
Therefore our PRD will not turn an arbitrary energy into a scientifically unsupported universal "stability score."
This is now locked.
________________________________________
459. MODULE 9 — Candidate Comparison
POST /api/v1/comparisons
Creates a comparison.
Request
{
  "name": "Candidate Comparison 01",
  "simulation_ids": [
    "sim-001",
    "sim-002",
    "sim-003"
  ]
}
________________________________________
GET /api/v1/comparisons/{id}
Returns:
Candidate
Formula
Simulation
Ground-state energy
Convergence
Iterations
Qubit count
Relevant reference metrics
The source explicitly defines candidate comparison as a dashboard function. 
________________________________________
460. Comparison API Response
{
  "comparison_id": "cmp-001",
  "candidates": [
    {
      "candidate_id": "cand-001",
      "ground_state_energy": -7.882,
      "converged": true,
      "iteration_count": 42
    },
    {
      "candidate_id": "cand-002",
      "ground_state_energy": -6.991,
      "converged": true,
      "iteration_count": 35
    }
  ]
}
The API reports evidence.
It does not automatically declare:
Candidate 1 = commercially best battery
________________________________________
461. MODULE 10 — AI / RAG
The source defines RAG as:
User Question
      ↓
Retriever
      ↓
Scientific Documents / Material Information
      ↓
Relevant Context
      ↓
LLM
      ↓
Grounded Response
Therefore the API must preserve this separation.
________________________________________
462. POST /api/v1/ai/ask
Request
{
  "simulation_id": "sim-001",
  "question": "Explain the convergence behavior of this simulation."
}
________________________________________
463. Backend AI Flow
POST /ai/ask
      │
      ▼
Validate simulation
      │
      ▼
Retrieve simulation result
      │
      ▼
Retrieve relevant scientific documents
      │
      ▼
RAG
      │
      ▼
LLM
      │
      ▼
Grounded explanation
      │
      ▼
Return answer
________________________________________
464. AI Response
{
  "explanation_id": "exp-001",
  "question": "Explain the convergence behavior...",
  "answer": "The energy decreased over successive iterations...",
  "sources": [
    {
      "document_id": "doc-001",
      "title": "Scientific Reference"
    }
  ]
}
The exact LLM and vector infrastructure remain implementation decisions unless finalized later.
________________________________________
465. GET /api/v1/simulations/{id}/explanations
Returns previous explanations associated with a simulation.
Useful for:
Simulation
  ├── Explanation 1
  ├── Explanation 2
  └── Explanation 3
________________________________________
466. Complete API Map
Here is the final API contract at a high level:
Method	Endpoint	Purpose
POST	/auth/register	Register
POST	/auth/login	Login
GET	/auth/me	Current user
GET	/candidates	List candidates
GET	/candidates/{id}	Candidate details
POST	/candidates	Create candidate
GET	/candidates/{id}/structure	Candidate structure
POST	/screening	Run screening
POST	/simulations	Create simulation
GET	/simulations/{id}	Simulation status
POST	/simulations/{id}/cancel	Cancel simulation
GET	/simulations/{id}/structure	Used structure
GET	/simulations/{id}/chemistry	Chemistry information
GET	/simulations/{id}/hamiltonian	Hamiltonian
GET	/simulations/{id}/qubit-mapping	Qubit mapping
GET	/simulations/{id}/vqe	VQE status
GET	/simulations/{id}/vqe/iterations	Convergence history
GET	/simulations/{id}/results	Final results
POST	/comparisons	Create comparison
GET	/comparisons/{id}	Comparison results
POST	/ai/ask	Ask AI
GET	/simulations/{id}/explanations	Previous explanations
All of these are proposed PRD APIs, not claims of existing implementation.
________________________________________
467. Frontend ↔ API Mapping
Now we can connect the APIs directly to the seven-page UI.
PAGE 1 — Material Selection
GET /candidates
GET /candidates/{id}
GET /candidates/{id}/structure
User:
Select Candidate
      ↓
Frontend retrieves candidate
________________________________________
PAGE 2 — Simulation Configuration
POST /simulations
User selects:
Candidate
Optimizer
Ansatz
Maximum iterations
Convergence threshold
________________________________________
PAGE 3 — Running Simulation
GET /simulations/{id}
Frontend continuously gets:
Current stage
Status
Iteration
Progress
________________________________________
PAGE 4 — Quantum Processing
GET /simulations/{id}/chemistry
GET /simulations/{id}/hamiltonian
GET /simulations/{id}/qubit-mapping
GET /simulations/{id}/vqe
The UI can show:
Chemistry
   ↓
Hamiltonian
   ↓
Jordan-Wigner
   ↓
Qubits
   ↓
Ansatz
   ↓
VQE
________________________________________
PAGE 5 — Results
GET /simulations/{id}/results
GET /simulations/{id}/vqe/iterations
Displays:
•	Ground-state energy 
•	convergence 
•	iterations 
•	qubits 
•	simulation status 
•	convergence graph 
________________________________________
PAGE 6 — Candidate Comparison
POST /comparisons
GET /comparisons/{id}
________________________________________
PAGE 7 — AI Explanation
POST /ai/ask
GET /simulations/{id}/explanations
________________________________________
468. Error Architecture
Every API should return a consistent error structure.
{
  "error": {
    "code": "SIMULATION_NOT_FOUND",
    "message": "The requested simulation does not exist.",
    "details": null
  }
}
________________________________________
469. Important Error Codes
AUTH_REQUIRED
INVALID_TOKEN

CANDIDATE_NOT_FOUND
INVALID_CANDIDATE

STRUCTURE_NOT_FOUND
INVALID_STRUCTURE

SIMULATION_NOT_FOUND
SIMULATION_ALREADY_RUNNING
SIMULATION_CANNOT_BE_CANCELLED

CHEMISTRY_FAILED
HAMILTONIAN_GENERATION_FAILED
MAPPING_FAILED
VQE_FAILED

SIMULATION_NOT_COMPLETED
RESULT_NOT_AVAILABLE

COMPARISON_NOT_FOUND

AI_REQUEST_FAILED
RAG_RETRIEVAL_FAILED
________________________________________
470. HTTP Status Codes
Use standard semantics:
200 OK
201 Created
202 Accepted
400 Bad Request
401 Unauthorized
403 Forbidden
404 Not Found
409 Conflict
422 Validation Error
500 Internal Server Error
For simulation creation:
POST /simulations
        ↓
202 Accepted
is appropriate when execution is asynchronous.
________________________________________
471. The Complete API Data Flow
This is the final locked backend flow:
USER
  │
  ▼
FRONTEND
  │
  │ POST /api/v1/simulations
  ▼
PYTHON API
  │
  ▼
VALIDATE REQUEST
  │
  ▼
CANDIDATE DATABASE
  │
  ▼
RETRIEVE STRUCTURE
  │
  ▼
CHEMISTRY DRIVER
  │
  ▼
MOLECULAR INTEGRALS
  │
  ▼
FERMIONIC HAMILTONIAN
  │
  ▼
JORDAN-WIGNER
  │
  ▼
QUBIT HAMILTONIAN
  │
  ▼
ANSATZ
  │
  ▼
QUANTUM EXECUTION
  │
  ▼
EXPECTATION VALUE
  │
  ▼
CLASSICAL OPTIMIZER
  │
  └──────────────┐
                 │
                 ▼
              REPEAT
                 │
                 ▼
             CONVERGENCE
                 │
                 ▼
        GROUND-STATE ENERGY
                 │
                 ▼
           POST-PROCESSING
                 │
                 ▼
             DATABASE
                 │
                 ▼
        GET /results
                 │
                 ▼
             FRONTEND
                 │
                 ▼
          USER DASHBOARD
This follows the document's complete technical data flow. 
________________________________________
472. The Most Important Architectural Rule
The frontend will never directly implement scientific logic.
Bad:
React
 ↓
calculate Hamiltonian
 ↓
perform Jordan-Wigner
 ↓
run VQE
Correct:
React
 ↓
API
 ↓
Python scientific backend
 ↓
Chemistry
 ↓
Quantum
 ↓
Database
 ↓
API
 ↓
React
The source's architecture is explicitly based on this separation. 
________________________________________
473. Final Locked System Boundary
We now have a clean separation:
┌──────────────────────────────────────────┐
│              FRONTEND                    │
│                                          │
│ Material → Configure → Run → Results    │
│ Compare → Explain                        │
└──────────────────┬───────────────────────┘
                   │
                   ▼
┌──────────────────────────────────────────┐
│              PYTHON API                  │
│                                          │
│ Auth / Validation / Orchestration        │
└──────────────────┬───────────────────────┘
                   │
       ┌───────────┼─────────────┐
       ▼           ▼             ▼
   DATABASE     CHEMISTRY      QUANTUM
                   │             │
                   │          Qiskit/VQE
                   │
                 PySCF
                   │
                   └──────┬──────┘
                          ▼
                       RESULTS
                          │
              ┌───────────┴──────────┐
              ▼                      ▼
         COMPARISON              AI/RAG
________________________________________
PHASE 11 COMPLETE
We now have a stable contract between the frontend, backend, database, chemistry engine, quantum engine, and AI layer.
Completed PRD architecture
1. Project Understanding       ✅
2. Problem Definition          ✅
3. Product Vision              ✅
4. Scientific Architecture     ✅
5. AI + Quantum Architecture   ✅
6. RAG + GenAI                 ✅
7. Locked End-to-End Flow      ✅
8. Technical Pipeline          ✅
9. Functional Requirements     ✅
10. Database Architecture      ✅
11. API Architecture           ✅
Next: PHASE 12 — Frontend Product Specification
This is where we turn the architecture into the actual application.
We will lock the seven pages one by one:
PAGE 1 — Material Selection
PAGE 2 — Simulation Configuration
PAGE 3 — Running Simulation
PAGE 4 — Quantum Processing
PAGE 5 — Results
PAGE 6 — Candidate Comparison
PAGE 7 — AI Explanation
For each page, we'll define:
exact layout → sections → cards → buttons → inputs → states → API calls → database data → loading states → error states → empty states → animations → charts → navigation → what happens after every click.
The source itself defines these seven dashboard pages, including Material Selection through AI Explanation. 
That will be the bridge from the PRD into the actual frontend implementation plan.
PRD — PHASE 12
FRONTEND PRODUCT SPECIFICATION
We now move from API architecture → actual frontend behavior.
I am keeping the seven-page structure already established in the source:
1.	Material Selection 
2.	Simulation Configuration 
3.	Running Simulation 
4.	Quantum Processing 
5.	Results 
6.	Candidate Comparison 
7.	AI Explanation 
The source explicitly describes this dashboard structure and asks for the user journey from material selection through AI explanation. 
The goal here is to define exactly what the user sees and what happens when they interact with it.
________________________________________
474. FRONTEND PRODUCT PRINCIPLE
The frontend should hide unnecessary mathematical complexity without hiding the scientific workflow.
The user should understand:
I selected a candidate
        ↓
I configured the simulation
        ↓
The system is preparing the chemistry
        ↓
The system mapped the problem to qubits
        ↓
VQE is running
        ↓
The energy is converging
        ↓
Here is the computational result
        ↓
I can compare candidates
        ↓
I can ask the AI to explain it
This is consistent with the source's goal of presenting the complete quantum workflow in an understandable dashboard. 
________________________________________
475. GLOBAL APPLICATION SHELL
All seven pages should share one application shell.
┌────────────────────────────────────────────────────────────┐
│ LOGO / PROJECT NAME                 Researcher    Settings │
├──────────────┬─────────────────────────────────────────────┤
│              │                                             │
│  Dashboard   │                                             │
│              │                                             │
│  Materials   │             PAGE CONTENT                    │
│              │                                             │
│  Simulations │                                             │
│              │                                             │
│  Results     │                                             │
│              │                                             │
│  Compare     │                                             │
│              │                                             │
│  AI Explain  │                                             │
│              │                                             │
└──────────────┴─────────────────────────────────────────────┘
________________________________________
476. Global Navigation
The sidebar should contain:
Home
Materials
Simulations
Results
Compare
AI Assistant
The active page should always be visually obvious.
________________________________________
477. Global Top Bar
The top bar contains:
Project Logo / Name
Current Page
System Status
User
Example:
Quantum Materials Lab
Simulation / Results

● System Operational
________________________________________
478. Global Status Indicator
A small status indicator can show:
● Operational
● Processing
● Degraded
This is application infrastructure status, not scientific result quality.
________________________________________
479. Global Notification System
Use notifications for:
Simulation started
Simulation completed
Simulation failed
Candidate added
Comparison created
AI explanation generated
Example:
Simulation SIM-001 completed successfully.
________________________________________
480. Global Loading Behavior
Never show a completely blank screen.
Use:
Skeleton
Spinner
Progress indicator
Stage indicator
depending on the operation.
________________________________________
481. Global Error Behavior
Every page should have:
What happened
Why it happened if known
What the user can do next
Example:
Chemistry preprocessing failed. The selected candidate does not have a compatible structure.
Buttons:
Back to Materials
Try Another Candidate
________________________________________
482. PAGE 1 — MATERIAL SELECTION
Purpose
Allow the researcher to select a candidate without requiring them to understand the underlying quantum representation.
The source specifically describes the user selecting a candidate material from a clean interface instead of manually entering complex coordinates. 
________________________________________
483. Page 1 Layout
┌────────────────────────────────────────────────────────────┐
│ Material Selection                                         │
│ Select a candidate to investigate                          │
├────────────────────────────────────────────────────────────┤
│                                                            │
│ Search candidates...                      Filter ▾         │
│                                                            │
├────────────────────────────────────────────────────────────┤
│ Candidate Cards                                            │
│                                                            │
│ ┌────────────────┐ ┌────────────────┐ ┌────────────────┐  │
│ │ Candidate A    │ │ Candidate B    │ │ Candidate C    │  │
│ │ Formula        │ │ Formula        │ │ Formula        │  │
│ │ Type           │ │ Type           │ │ Type           │  │
│ │ ✓ Eligible     │ │ ✓ Eligible     │ │ Review         │  │
│ └────────────────┘ └────────────────┘ └────────────────┘  │
│                                                            │
├────────────────────────────────────────────────────────────┤
│ Selected Candidate                                         │
│ Candidate details                                          │
│                                                            │
│                              [ Continue → ]                 │
└────────────────────────────────────────────────────────────┘
________________________________________
484. Candidate Card
Each candidate card contains:
Candidate Name
Formula
Candidate Type
Source
Status
Structure Availability
Example:
Candidate A

LiH
Molecular Candidate

● Eligible
Structure Available
________________________________________
485. Candidate Search
The user can search by:
Name
Formula
Candidate ID
The frontend calls:
GET /api/v1/candidates
with appropriate query parameters.
________________________________________
486. Candidate Selection
When the user clicks a candidate:
Card
 ↓
Selected state
 ↓
Details panel updates
 ↓
Continue enabled
Only one candidate is selected for the initial simulation workflow.
________________________________________
487. Candidate Details Panel
When selected:
Candidate A
─────────────
Formula: LiH
Type: Molecular
Source: ...
Status: Eligible

Structure:
✓ Available

Simulation:
✓ Supported
Do not show fake performance predictions here.
________________________________________
488. Candidate Validation
Before allowing Continue:
Candidate exists       ✓
Candidate eligible     ✓
Structure available    ✓
Simulation supported   ✓
If not:
Continue disabled
________________________________________
489. PAGE 1 — API Flow
Page Load
   ↓
GET /candidates
   ↓
Display candidate library
Then:
Select candidate
   ↓
GET /candidates/{id}
   ↓
Display details
Then:
Continue
   ↓
Navigate to Configuration
No simulation starts yet.
________________________________________
490. PAGE 1 Empty State
If no candidates exist:
No candidates available

There are currently no simulation-ready candidates.

[ Add Candidate ]
________________________________________
491. PAGE 1 Error State
If candidate loading fails:
Unable to load candidates.

Please check the connection and try again.

[ Retry ]
________________________________________
492. PAGE 2 — SIMULATION CONFIGURATION
Purpose
Configure the computational experiment before execution.
The source specifically describes configurable optimizer, iteration limit, backend/simulator, ansatz and noise settings. 
________________________________________
493. Page 2 Layout
┌────────────────────────────────────────────────────────────┐
│ Simulation Configuration                                   │
│ Configure the quantum experiment                           │
├──────────────────────┬─────────────────────────────────────┤
│ Selected Candidate   │ Configuration                       │
│                      │                                     │
│ Candidate A          │ Ansatz                              │
│ LiH                  │ [ EfficientSU2 ▼ ]                 │
│                      │                                     │
│ Structure ✓          │ Optimizer                           │
│                      │ [ COBYLA ▼ ]                        │
│                      │                                     │
│                      │ Maximum Iterations                  │
│                      │ [ 100 ]                             │
│                      │                                     │
│                      │ Convergence Threshold               │
│                      │ [ 0.000001 ]                        │
│                      │                                     │
│                      │ Backend                             │
│                      │ [ Simulator ▼ ]                     │
│                      │                                     │
│                      │ Noise                               │
│                      │ [ Off ○ ]                           │
├──────────────────────┴─────────────────────────────────────┤
│                  [ ← Back ] [ Run Simulation → ]           │
└────────────────────────────────────────────────────────────┘
________________________________________
494. Selected Candidate Summary
Always keep the selected candidate visible.
Why?
Because the user should never accidentally configure:
Candidate A
while believing they are configuring:
Candidate B
________________________________________
495. Ansatz Selector
Dropdown:
Ansatz
────────────
EfficientSU2
Other supported option
Only backend-supported options should appear.
________________________________________
496. Optimizer Selector
Example:
Optimizer
────────────
COBYLA
SLSQP
The source mentions COBYLA and SLSQP as examples of possible classical optimizers. 
The final available list is implementation-dependent.
________________________________________
497. Maximum Iterations
Input:
Maximum iterations
[ 100 ]
Validation:
Must be integer
Must be > 0
Must not exceed configured system limit
________________________________________
498. Convergence Threshold
Input:
Convergence threshold
[ 0.000001 ]
This controls the stopping criterion.
________________________________________
499. Backend
The interface may provide:
Simulator
and, only if actually implemented later:
Real Quantum Backend
We should not display a real quantum backend option if the implementation only supports simulation.
________________________________________
500. Noise Configuration
Optional:
Noise Model
[ Off ]
If enabled:
Noise Model
[ Select Model ▼ ]
The source discusses noise as an optional configuration. 
________________________________________
501. Configuration Summary
Before execution:
┌───────────────────────────────┐
│ Simulation Summary            │
│                               │
│ Candidate    Candidate A      │
│ Ansatz       EfficientSU2     │
│ Optimizer    COBYLA           │
│ Iterations   100              │
│ Backend      Simulator        │
│ Noise        Off              │
└───────────────────────────────┘
________________________________________
502. Run Simulation Button
When clicked:
Validate
   ↓
POST /api/v1/simulations
   ↓
Receive simulation ID
   ↓
Navigate to Running Simulation
Example:
{
  "simulation_id": "sim-001",
  "status": "queued"
}
________________________________________
503. PAGE 2 Validation Errors
Example:
Maximum iterations must be greater than 0.
or:
Selected ansatz is not supported for this configuration.
The frontend should catch obvious validation errors, but the backend remains authoritative.
________________________________________
504. PAGE 3 — RUNNING SIMULATION
Purpose
Show what the backend is actually doing.
This is extremely important for the project because the quantum workflow itself is one of the project's major demonstration points.
________________________________________
505. Page 3 Layout
┌────────────────────────────────────────────────────────────┐
│ Simulation Running                                        │
│ SIM-001                                                   │
├────────────────────────────────────────────────────────────┤
│                                                            │
│ Candidate A                         ● VQE Running          │
│                                                            │
├────────────────────────────────────────────────────────────┤
│ Pipeline                                                   │
│                                                            │
│ ✓ Candidate Preparation                                   │
│ ✓ Chemistry Processing                                    │
│ ✓ Hamiltonian Generation                                  │
│ ✓ Jordan-Wigner Mapping                                   │
│ ● VQE Execution                                           │
│ ○ Post Processing                                         │
│                                                            │
├────────────────────────────────────────────────────────────┤
│ VQE Progress                                               │
│                                                            │
│ Iteration: 42 / 100                                       │
│ ████████████████░░░░                                      │
│                                                            │
│ Current Energy                                             │
│ -7.882 Hartree                                             │
│                                                            │
└────────────────────────────────────────────────────────────┘
The exact values are illustrative.
________________________________________
506. Simulation Status
The page calls:
GET /api/v1/simulations/{id}
and updates the UI according to the returned state.
________________________________________
507. Stage Tracker
The stage tracker follows the actual scientific sequence:
Candidate
   ↓
Chemistry
   ↓
Hamiltonian
   ↓
Jordan-Wigner
   ↓
Qubit Hamiltonian
   ↓
Ansatz
   ↓
VQE
   ↓
Convergence
   ↓
Result
The source explicitly defines this sequence. 
________________________________________
508. Current Iteration
During VQE:
Iteration
42 / 100
The backend may expose current energy as it becomes available.
________________________________________
509. Live Convergence Preview
If supported by the backend:
Energy
 │\
 │ \
 │  \__
 │     \____
 └──────────── Iteration
This is a preview.
The final authoritative convergence chart appears on the Results page.
________________________________________
510. Simulation Failure
If the backend returns:
FAILED
the page changes to:
Simulation failed

Stage:
Hamiltonian Generation

Reason:
[Backend error message]

[Return to Configuration]
Do not pretend that a failed simulation has a valid scientific result.
________________________________________
511. PAGE 4 — QUANTUM PROCESSING
Purpose
This is the page that makes the project's quantum workflow visually understandable.
________________________________________
512. Page 4 Layout
┌────────────────────────────────────────────────────────────┐
│ Quantum Processing                                        │
│ SIM-001                                                   │
├────────────────────────────────────────────────────────────┤
│                                                            │
│ 1. Molecular Representation                               │
│        ↓                                                   │
│ 2. Molecular Integrals                                    │
│        ↓                                                   │
│ 3. Fermionic Hamiltonian                                  │
│        ↓                                                   │
│ 4. Jordan-Wigner Mapping                                  │
│        ↓                                                   │
│ 5. Qubit Hamiltonian                                      │
│        ↓                                                   │
│ 6. Ansatz                                                 │
│        ↓                                                   │
│ 7. VQE                                                    │
│                                                            │
├────────────────────────────────────────────────────────────┤
│ Current Stage: VQE                                        │
└────────────────────────────────────────────────────────────┘
________________________________________
513. Molecular Representation Card
Display:
Atoms
Electron Count
Charge
Spin
Orbitals
Geometry Available
The source explicitly identifies these molecular representation components. 
________________________________________
514. Hamiltonian Card
Show:
Hamiltonian
────────────
Representation: Fermionic
Terms: XX
Electron interaction: Included
Do not overwhelm the user with hundreds of operator terms.
Provide:
[ View Details ]
for technical users.
________________________________________
515. Jordan-Wigner Card
Show:
Jordan-Wigner Mapping

Fermionic Representation
          ↓
     Jordan-Wigner
          ↓
    Qubit Operators

Qubits: 4
The source specifically emphasizes that Jordan-Wigner is a mathematical mapping, not literally transforming electrons into physical qubits. 
________________________________________
516. Qubit Hamiltonian Card
Show:
Qubit Hamiltonian

Qubits: 4
Pauli Terms: XX
Mapping: Jordan-Wigner

[ View Operator ]
________________________________________
517. Ansatz Card
Show:
Ansatz
──────
EfficientSU2

Parameters:
XX

[ View Circuit ]
________________________________________
518. VQE Card
Show the loop visually:
Parameterized Circuit
          ↓
       Measure
          ↓
   Expectation Value
          ↓
         Energy
          ↓
      Optimizer
          ↓
   Updated Parameters
          ↺
This directly communicates the hybrid nature of VQE described in the source. 
________________________________________
519. Technical Detail Drawer
For advanced users, each stage should have:
[ View Technical Details ]
which opens a drawer/modal.
Example:
Fermionic Hamiltonian

Creation operators
Annihilation operators
One-electron terms
Two-electron terms

[ Close ]
This keeps the primary UI clean while preserving technical depth.
________________________________________
520. PAGE 5 — RESULTS
This is the most important output page.
________________________________________
521. Results Layout
┌────────────────────────────────────────────────────────────┐
│ Simulation Results                                        │
│ SIM-001                                                   │
├────────────────────────────────────────────────────────────┤
│                                                            │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        │
│ │ Ground State │ │ Convergence  │ │ Iterations   │        │
│ │ Energy       │ │ ✓ Converged  │ │ 42           │        │
│ │ -7.882 Ha    │ │              │ │              │        │
│ └──────────────┘ └──────────────┘ └──────────────┘        │
│                                                            │
│ ┌──────────────┐                                          │
│ │ Qubits       │                                          │
│ │ 4            │                                          │
│ └──────────────┘                                          │
│                                                            │
├────────────────────────────────────────────────────────────┤
│ Energy Convergence                                        │
│                                                            │
│ Energy                                                     │
│  │\                                                         │
│  │ \                                                        │
│  │  \___                                                     │
│  │      \_____                                               │
│  └──────────────── Iteration                               │
│                                                            │
├────────────────────────────────────────────────────────────┤
│ Simulation Configuration                                   │
│ Candidate | Ansatz | Optimizer | Backend | Iterations     │
│                                                            │
│ [ Compare ]                       [ Explain with AI ]       │
└────────────────────────────────────────────────────────────┘
________________________________________
522. Result Metric 1 — Ground-State Energy
This is the primary computational result.
Display:
Ground-State Energy
-7.882 Hartree
The source identifies ground-state energy as the primary output of the quantum simulation. 
________________________________________
523. Result Metric 2 — Convergence
Display:
✓ Converged
or:
⚠ Maximum iterations reached
Do not represent non-convergence as successful completion.
________________________________________
524. Result Metric 3 — Iterations
Example:
42 iterations
________________________________________
525. Result Metric 4 — Qubits
Example:
4 qubits
This is a property of the computational encoding.
It does not mean:
four electrons became four physical qubits.
________________________________________
526. Convergence Chart
The chart is:
X-axis → Iteration
Y-axis → Energy
The source specifically asks for a convergence graph. 
________________________________________
527. Reference Comparison
If a reference calculation exists:
VQE Result
Reference Result
Difference
If no reference exists:
Reference comparison unavailable
Do not fabricate a benchmark.
________________________________________
528. Scientific Interpretation Panel
Below the chart:
What this result means
Example:
The simulation estimated the ground-state energy of the modeled candidate under the selected computational configuration. This result describes the modeled quantum system and should not by itself be interpreted as a complete measure of battery performance.
This protects the product from the misleading interpretation present in some earlier parts of the source.
________________________________________
529. Results Actions
Buttons:
[ Compare Candidate ]
[ Ask AI ]
[ View Quantum Processing ]
[ View Configuration ]
________________________________________
530. PAGE 6 — CANDIDATE COMPARISON
Purpose
Compare computational evidence, not manufacture a fake universal battery score.
________________________________________
531. Comparison Layout
┌────────────────────────────────────────────────────────────┐
│ Candidate Comparison                                      │
├────────────────────────────────────────────────────────────┤
│ Select simulations                                        │
│                                                            │
│ ☑ Candidate A                                             │
│ ☑ Candidate B                                             │
│ ☐ Candidate C                                             │
│                                                            │
│ [ Compare ]                                               │
├────────────────────────────────────────────────────────────┤
│                                                            │
│ Metric              A              B                      │
│ ───────────────────────────────────────────────────────── │
│ Ground Energy       -7.882         -6.991                 │
│ Converged           Yes            Yes                    │
│ Iterations          42             35                     │
│ Qubits              4              4                      │
│                                                            │
├────────────────────────────────────────────────────────────┤
│ Energy Comparison Chart                                   │
│                                                            │
│ [ chart ]                                                  │
│                                                            │
└────────────────────────────────────────────────────────────┘
Again, numbers are illustrative.
________________________________________
532. Comparison Selection
User selects:
Candidate A
Candidate B
Candidate C
The frontend sends:
POST /api/v1/comparisons
________________________________________
533. Comparison Table
Required columns:
Candidate
Formula
Ground-State Energy
Convergence
Iterations
Qubit Count
Configuration
________________________________________
534. Comparison Visualization
Possible chart:
Candidate
│
├── A ───────── Energy
├── B ─────── Energy
└── C ─────────── Energy
But the visualization must not imply:
lowest energy = automatically best battery
The source requires the scientific distinction between computational quantum properties and actual battery performance. 
________________________________________
535. Comparison Explanation
A small informational panel:
Comparison reflects computational results under the selected simulation configurations. It is not a direct ranking of commercial battery performance.
This should be visible, not buried.
________________________________________
536. PAGE 7 — AI EXPLANATION
Purpose
Translate complex computational information into understandable scientific language.
The source explicitly separates RAG from VQE and describes RAG as retrieving scientific context for the LLM. 
________________________________________
537. Page 7 Layout
┌────────────────────────────────────────────────────────────┐
│ AI Scientific Assistant                                   │
├───────────────────────────┬────────────────────────────────┤
│ Simulation Context        │ Conversation                  │
│                           │                                │
│ Candidate A               │ AI                            │
│ Ground Energy             │ ┌────────────────────────────┐ │
│ Converged                 │ │ What does this result      │ │
│ 42 iterations             │ │ mean?                      │ │
│                           │ └────────────────────────────┘ │
│                           │                                │
│                           │ You                            │
│                           │ ...                            │
│                           │                                │
│                           │ AI                             │
│                           │ Explanation...                 │
│                           │                                │
├───────────────────────────┴────────────────────────────────┤
│ Ask a question...                              [ Send ]    │
└────────────────────────────────────────────────────────────┘
________________________________________
538. AI Context Panel
Always show what the AI is explaining:
Candidate
Simulation
Energy
Convergence
Iterations
Configuration
This prevents the user from forgetting which simulation the answer refers to.
________________________________________
539. AI Question Examples
Suggested prompts:
What does ground-state energy mean?

Why did the VQE converge?

What happened during Jordan-Wigner mapping?

Why are qubits needed?

Explain this result like I'm a beginner.

What are the limitations of this simulation?
________________________________________
540. AI Backend Flow
When the user sends:
"Why did the simulation converge?"
the backend does:
Question
   ↓
Simulation context
   ↓
RAG retrieval
   ↓
Relevant scientific context
   ↓
LLM
   ↓
Grounded explanation
________________________________________
541. Source Display
Where RAG is active:
Sources
───────
Scientific Reference 1
Scientific Reference 2
The exact citation UX depends on the final RAG implementation.
________________________________________
542. AI Safety/Accuracy Panel
Every explanation should have a small footer:
AI-generated scientific explanation. Computational results should be interpreted within the selected model and validated through appropriate scientific methods.
This reinforces the project boundary.
________________________________________
543. COMPLETE FRONTEND JOURNEY
Now the entire user journey is:
PAGE 1
Material Selection
      │
      ▼
PAGE 2
Simulation Configuration
      │
      ▼
POST /simulations
      │
      ▼
PAGE 3
Running Simulation
      │
      ▼
PAGE 4
Quantum Processing
      │
      ▼
PAGE 5
Results
      │
      ├──────────────┐
      ▼              ▼
PAGE 6          PAGE 7
Comparison      AI Explanation
This is the locked frontend flow.
________________________________________
544. Complete User Journey in Plain English
The user opens the platform.
Step 1
They choose a material candidate.
Step 2
They configure how the quantum simulation should run.
Step 3
They click:
Run Simulation
Step 4
The backend retrieves the candidate's structure.
Step 5
The chemistry layer prepares the electronic problem.
Step 6
The Hamiltonian is constructed.
Step 7
Jordan-Wigner maps the fermionic problem into a qubit representation.
Step 8
The ansatz creates a parameterized trial state.
Step 9
VQE begins its quantum-classical optimization loop.
Step 10
The energy is measured repeatedly and the optimizer updates parameters.
Step 11
The system reaches convergence or the iteration limit.
Step 12
The final ground-state energy is displayed.
Step 13
The user can compare candidates.
Step 14
The user can ask the AI to explain the result.
This matches the source's requested complete project flow. 
________________________________________
545. Frontend State Machine
The entire UI can use one application state model:
IDLE
  ↓
CANDIDATE_SELECTED
  ↓
CONFIGURED
  ↓
SUBMITTED
  ↓
RUNNING
  ↓
PROCESSING
  ↓
COMPLETED
  ↓
RESULT_VIEWED
  ↓
COMPARING / EXPLAINING
Failure from processing:
PROCESSING
    ↓
FAILED
________________________________________
546. Navigation Rules
The user can freely navigate backward during:
Material Selection
Configuration
But once execution starts:
Running Simulation
the simulation itself should continue independently of page navigation.
For example:
User starts SIM-001
       ↓
Navigates away
       ↓
SIM-001 continues
       ↓
Returns later
       ↓
GET /simulations/SIM-001
       ↓
Current state shown
This is important because the backend owns execution.
________________________________________
547. Responsive Design
The application should support:
Desktop
Laptop
Tablet
Desktop is the primary target because the dashboard contains technical charts and simulation information.
Mobile can provide a simplified monitoring experience.
________________________________________
548. Visual Hierarchy
The UI should emphasize:
Level 1
Candidate
Simulation status
Ground-state energy
Level 2
Convergence
Iterations
Qubits
Level 3
Hamiltonian
Mapping
Ansatz
Technical metadata
This prevents the interface from looking like a quantum-computing textbook.
________________________________________
549. Scientific Visualization Principle
Every visualization must answer one question.
Examples:
Convergence chart
Is the VQE energy stabilizing?
Pipeline
What stage is the simulation currently in?
Comparison chart
How do the selected computational results differ?
Circuit view
What does the quantum ansatz look like?
No decorative chart should exist merely to make the dashboard look advanced.
________________________________________
550. Final Frontend Architecture
                        APP SHELL
                           │
             ┌─────────────┼─────────────┐
             │             │             │
             ▼             ▼             ▼
        MATERIALS      SIMULATIONS     RESULTS
             │             │             │
             ▼             ▼             ▼
        CANDIDATE       RUNNING       COMPARISON
        SELECTION      SIMULATION         │
             │             │              ▼
             └─────────────┴──────► AI EXPLANATION
                           │
                           ▼
                          API
                           │
                ┌──────────┼───────────┐
                ▼          ▼           ▼
             DATABASE   CHEMISTRY    QUANTUM
________________________________________
551. Frontend Component Architecture
A clean React structure should eventually look approximately like:
src/
│
├── app/
│   ├── router
│   ├── providers
│   └── store
│
├── pages/
│   ├── MaterialSelection
│   ├── SimulationConfiguration
│   ├── RunningSimulation
│   ├── QuantumProcessing
│   ├── Results
│   ├── Comparison
│   └── AIExplanation
│
├── components/
│   ├── layout/
│   ├── candidates/
│   ├── simulation/
│   ├── quantum/
│   ├── charts/
│   ├── comparison/
│   └── ai/
│
├── services/
│   ├── api
│   ├── candidates
│   ├── simulations
│   ├── results
│   └── ai
│
├── hooks/
│
├── types/
│
└── utils/
This is an implementation blueprint, not a claim that the current repository already has this structure.
________________________________________
552. What We Have Now
The PRD is becoming implementation-ready:
PRODUCT
   ↓
SCIENTIFIC FLOW
   ↓
FUNCTIONAL REQUIREMENTS
   ↓
DATABASE
   ↓
API
   ↓
FRONTEND
So we no longer have isolated ideas.
Every major frontend action now maps to:
UI
 ↓
API
 ↓
Database
 ↓
Scientific Service
 ↓
Result
 ↓
UI
PRD — PHASE 13
TECHNICAL SYSTEM ARCHITECTURE
We now lock the implementation architecture behind the seven-page product.
I re-checked the source before continuing because this is the point where it is easy to accidentally turn a technology that was merely discussed into a confirmed decision. The source explicitly requires us to distinguish confirmed, discussed, recommended, optional, and TBD technologies. 
So I will do that here.
________________________________________
553. Architecture Objective
The system must implement this exact computational chain:
USER
 ↓
FRONTEND
 ↓
API
 ↓
MATERIAL / CANDIDATE DATABASE
 ↓
MATERIAL STRUCTURE
 ↓
CHEMISTRY PREPROCESSING
 ↓
MOLECULAR INTEGRALS
 ↓
FERMIONIC HAMILTONIAN
 ↓
JORDAN-WIGNER
 ↓
QUBIT HAMILTONIAN
 ↓
ANSATZ
 ↓
QUANTUM EXECUTION
 ↓
MEASUREMENT
 ↓
EXPECTATION VALUE
 ↓
CLASSICAL OPTIMIZER
 ↺
REPEAT
 ↓
CONVERGENCE
 ↓
GROUND-STATE ENERGY
 ↓
POST-PROCESSING
 ↓
API
 ↓
DASHBOARD
 ↓
USER
This exact data flow is explicitly defined in the source. 
This flow is now locked.
________________________________________
554. High-Level Architecture
┌───────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                     │
│                                                           │
│                  Web Dashboard                            │
│                                                           │
│ Material → Configure → Run → Quantum → Results           │
│                           → Compare → Explain              │
└──────────────────────────┬────────────────────────────────┘
                           │ HTTPS / REST
                           ▼
┌───────────────────────────────────────────────────────────┐
│                     APPLICATION LAYER                     │
│                                                           │
│                    Python API                             │
│                                                           │
│ Authentication                                            │
│ Validation                                                │
│ Candidate Management                                      │
│ Simulation Orchestration                                  │
│ Results                                                   │
│ Comparison                                                │
│ AI/RAG                                                    │
└──────────────────────────┬────────────────────────────────┘
                           │
              ┌────────────┼─────────────┐
              ▼            ▼             ▼
┌──────────────────┐ ┌──────────────┐ ┌───────────────────┐
│   DATA LAYER     │ │ CHEMISTRY    │ │  QUANTUM LAYER   │
│                  │ │    LAYER     │ │                   │
│ Candidate DB     │ │ Chemistry    │ │ Qiskit / VQE      │
│ Simulation DB    │ │ Driver       │ │ Ansatz            │
│ Results          │ │ PySCF        │ │ Mapping           │
│ History          │ │              │ │ Simulator         │
└──────────────────┘ └──────────────┘ └───────────────────┘
                                             │
                                             ▼
                                    Quantum Results
                                             │
                                             ▼
                                    Post Processing
                                             │
                              ┌──────────────┴─────────────┐
                              ▼                            ▼
                         Comparison                    AI / RAG
________________________________________
555. Architectural Layers
We will use seven logical layers.
Layer 1 — Presentation
Web Dashboard
Layer 2 — API
Python REST API
Layer 3 — Application / Orchestration
Simulation Orchestrator
Candidate Service
Result Service
Comparison Service
Layer 4 — Scientific Computation
Chemistry
Hamiltonian
Mapping
VQE
Layer 5 — Data
Candidate
Simulation
Result
History
Layer 6 — Intelligence
AI/ML
RAG
GenAI
Layer 7 — Deployment
Frontend hosting
Backend hosting
Database
The source itself describes frontend, backend, chemistry, quantum, mapping, optimization, data, AI, RAG, visualization, and deployment as the major architectural components. 
________________________________________
556. Technology Status Matrix
This is important.
Layer	Technology	Status from source	PRD decision
Frontend	HTML/CSS/JavaScript	Discussed/recommended	Recommended for MVP
Frontend framework	React	Not established in source	TBD / not required
Charts	Chart.js / Plotly.js	Recommended	Recommended
Backend	Python	Discussed	Confirmed direction
API	FastAPI / Flask	Discussed	FastAPI recommended
Chemistry	PySCF	Repeatedly discussed	Core MVP technology
Quantum	Qiskit	Repeatedly discussed	Core MVP technology
Qiskit Nature	Qiskit Nature	Discussed	Core/strongly recommended
Database	Material/candidate DB	Required conceptually	Required
PostgreSQL	Not explicitly established in this source	—	TBD
RAG	Scientific retrieval	Proposed	Advanced feature
LLM	Not finalized	—	TBD
Deployment frontend	Vercel	Recommended	Recommended
Deployment backend	Render/Railway	Recommended	Recommended
The source specifically recommends lightweight HTML/CSS/vanilla JS, Chart.js/Plotly.js, Python with Flask/FastAPI, and Vercel plus Render/Railway as a possible deployment arrangement. 
Important
We will not pretend React or PostgreSQL are source-confirmed decisions merely because they are common technologies.
If we choose them later, that will be a new implementation decision.
________________________________________
557. Frontend Architecture
For the hackathon MVP, the source recommends a lightweight frontend rather than requiring a heavy framework. 
Therefore the safest source-faithful MVP is:
HTML
CSS
JavaScript
Chart.js / Plotly.js
________________________________________
558. Frontend Structure
frontend/
│
├── index.html
│
├── pages/
│   ├── material.html
│   ├── configure.html
│   ├── running.html
│   ├── quantum.html
│   ├── results.html
│   ├── compare.html
│   └── explain.html
│
├── css/
│   ├── global.css
│   ├── layout.css
│   ├── components.css
│   └── pages.css
│
├── js/
│   ├── api.js
│   ├── state.js
│   ├── candidates.js
│   ├── simulation.js
│   ├── quantum.js
│   ├── results.js
│   ├── comparison.js
│   └── ai.js
│
└── assets/
This is a proposed implementation structure, not something claimed to already exist.
________________________________________
559. Frontend State
The browser should maintain only application/UI state.
Example:
{
  selectedCandidate: "cand-001",
  simulationId: "sim-001",
  simulationStatus: "VQE_RUNNING"
}
It should not store the scientific source of truth.
The backend/database remains authoritative.
________________________________________
560. Frontend API Communication
The source's execution example explicitly describes the frontend sending an asynchronous fetch() request to the Python backend. 
Therefore:
Browser
   ↓
fetch()
   ↓
FastAPI
For example:
fetch("/api/v1/simulations", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
});
________________________________________
561. Backend Architecture
We will use:
Python
   +
FastAPI
Why FastAPI?
The source discusses Flask or FastAPI. 
For our implementation, FastAPI is the better recommended choice because the system has:
•	structured request validation 
•	multiple API endpoints 
•	asynchronous request handling 
•	clear schemas 
•	scientific backend integration. 
This is our implementation recommendation, not a claim that the source explicitly selected FastAPI over Flask.
________________________________________
562. Backend Structure
backend/
│
├── app/
│   │
│   ├── main.py
│   │
│   ├── api/
│   │   ├── auth.py
│   │   ├── candidates.py
│   │   ├── screening.py
│   │   ├── simulations.py
│   │   ├── chemistry.py
│   │   ├── quantum.py
│   │   ├── results.py
│   │   ├── comparisons.py
│   │   └── ai.py
│   │
│   ├── services/
│   │   ├── candidate_service.py
│   │   ├── screening_service.py
│   │   ├── simulation_service.py
│   │   ├── chemistry_service.py
│   │   ├── quantum_service.py
│   │   ├── vqe_service.py
│   │   ├── result_service.py
│   │   └── ai_service.py
│   │
│   ├── quantum/
│   │   ├── hamiltonian.py
│   │   ├── mapping.py
│   │   ├── ansatz.py
│   │   └── vqe.py
│   │
│   ├── chemistry/
│   │   ├── driver.py
│   │   ├── preprocessing.py
│   │   └── integrals.py
│   │
│   ├── models/
│   ├── schemas/
│   ├── repositories/
│   ├── core/
│   └── utils/
│
└── tests/
________________________________________
563. Why Separate Chemistry and Quantum?
Because they perform fundamentally different responsibilities.
CHEMISTRY
─────────
Structure
 ↓
Electronic structure
 ↓
Molecular integrals
 ↓
Hamiltonian
while:
QUANTUM
───────
Hamiltonian
 ↓
Mapping
 ↓
Qubit representation
 ↓
Ansatz
 ↓
VQE
 ↓
Energy
The source explicitly separates the chemistry driver from the Qiskit quantum layer. 
________________________________________
564. Chemistry Layer
The source repeatedly identifies PySCF as the chemistry driver. 
So:
Chemistry Service
        ↓
PySCF / chemistry driver
        ↓
Molecular data
________________________________________
565. Chemistry Input
For the MVP, the chemistry layer can work with simplified molecular examples such as:
H₂
LiH
The source explicitly proposes simple molecules such as H₂/LiH as proof-of-concept benchmarks for the hackathon MVP. 
This is important.
We should not start by claiming arbitrary crystal-scale battery materials are supported.
________________________________________
566. Structure Input Architecture
The source discusses two possible structural formats:
XYZ
CIF
and explains that advanced solid materials may use CIF while the chemistry driver may require coordinates. 
Therefore:
MVP
Predefined candidate
        ↓
Stored coordinates
        ↓
PySCF
Advanced
Material database
        ↓
CIF
        ↓
Structure conversion
        ↓
Quantum chemistry
The second is future/advanced, not required for the first working prototype.
________________________________________
567. Quantum Layer
The quantum layer consists of:
Qiskit
Qiskit Nature
Qiskit Algorithms
as discussed in the source.
The source explicitly describes predefined tools such as PySCFDriver, JordanWignerMapper, and VQE. 
________________________________________
568. Quantum Processing Pipeline
Hamiltonian
      ↓
Fermionic representation
      ↓
JordanWignerMapper
      ↓
Qubit Hamiltonian
      ↓
Ansatz
      ↓
Estimator / quantum execution
      ↓
Expectation value
      ↓
VQE
      ↓
Optimizer
      ↓
Convergence
________________________________________
569. Why We Use Libraries
We are not implementing quantum chemistry mathematics from scratch.
The source explicitly explains that these transformations and algorithms are available through predefined tools/libraries. 
Our engineering responsibility is:
Input
 ↓
Correct library configuration
 ↓
Correct data transformation
 ↓
Execution
 ↓
Validation
 ↓
API result
Not:
write quantum chemistry mathematics from zero
________________________________________
570. VQE Service
The VQE service owns:
Ansatz
Optimizer
Estimator
Iterations
Convergence
Final energy
Conceptually:
vqe_service.py

run_vqe(
    qubit_hamiltonian,
    ansatz,
    optimizer,
    max_iterations
)
It returns a structured result.
________________________________________
571. VQE Result Object
Conceptually:
{
  "energy": -7.882,
  "converged": true,
  "iterations": 42,
  "qubit_count": 4,
  "history": [
    {
      "iteration": 1,
      "energy": -7.10
    }
  ]
}
Again, values are examples.
________________________________________
572. Database Layer
The source requires a material/candidate database but does not establish a specific database engine. 
Therefore:
Required
Persistent candidate data
Persistent simulation data
Persistent results
Engine
TBD
Our earlier PRD proposed PostgreSQL, but that should be classified as a recommended implementation choice, not source-confirmed.
________________________________________
573. Recommended Database
For implementation, I recommend:
PostgreSQL
because our data model contains:
•	relationships 
•	simulations 
•	candidate versions 
•	VQE iterations 
•	comparison records 
•	audit history. 
But again:
PostgreSQL is now a recommended implementation decision, not something the uploaded source says was already selected.
________________________________________
574. Scientific Artifact Storage
Large artifacts should not necessarily be placed directly into relational tables.
Potential architecture:
PostgreSQL
     │
     ├── metadata
     ├── configuration
     ├── status
     └── result summary
     
Object/file storage
     │
     ├── large Hamiltonians
     ├── structures
     ├── raw chemistry output
     └── detailed simulation artifacts
This is a recommended architecture for future scalability.
For the hackathon MVP, these can remain simple.
________________________________________
575. Simulation Orchestrator
This is one of the most important backend components.
The frontend should not call:
chemistry API
then
Hamiltonian API
then
mapping API
then
VQE API
it should call:
POST /simulations
The orchestrator manages the complete workflow.
________________________________________
576. Orchestrator
Simulation Orchestrator
        │
        ├── Validate candidate
        │
        ├── Load structure
        │
        ├── Run chemistry
        │
        ├── Generate Hamiltonian
        │
        ├── Map to qubits
        │
        ├── Build ansatz
        │
        ├── Run VQE
        │
        ├── Store result
        │
        └── Update simulation status
This makes the frontend extremely simple.
________________________________________
577. Background Execution
For the MVP, there are two possible strategies.
Option A — Simple execution
FastAPI
  ↓
Background task
  ↓
Scientific pipeline
Option B — Dedicated job queue
FastAPI
  ↓
Redis / Queue
  ↓
Worker
  ↓
Scientific pipeline
________________________________________
578. Final Decision for MVP
Use:
FastAPI
   +
background execution
rather than introducing a large distributed job architecture immediately.
Why?
Because the source explicitly requires a realistic student hackathon MVP and warns against attempting industrial-scale quantum material simulation. 
A full queue/worker infrastructure can be introduced if actual execution time demands it.
________________________________________
579. Advanced Execution Architecture
Future:
Frontend
    ↓
FastAPI
    ↓
Job Queue
    ↓
Simulation Worker
    ↓
Chemistry
    ↓
Quantum
    ↓
Results
Possible queue technology:
Redis + Celery/RQ
But this is not required for MVP.
________________________________________
580. API → Orchestrator
The actual execution becomes:
POST /api/v1/simulations
             │
             ▼
       Validate Input
             │
             ▼
     Create Simulation
             │
             ▼
     Start Background Job
             │
             ▼
       Return 202
             │
             ▼
       simulation_id
________________________________________
581. Background Job
simulation_id
      │
      ▼
Load candidate
      │
      ▼
Load structure
      │
      ▼
PySCF
      │
      ▼
Hamiltonian
      │
      ▼
Jordan-Wigner
      │
      ▼
Ansatz
      │
      ▼
VQE
      │
      ▼
Result
      │
      ▼
Database
________________________________________
582. Status Updates
At each stage:
simulation.status
simulation.current_stage
is updated.
Example:
PREPARING
CHEMISTRY_PROCESSING
HAMILTONIAN_GENERATION
QUBIT_MAPPING
VQE_RUNNING
POST_PROCESSING
COMPLETED
The frontend reads this information.
________________________________________
583. Frontend Polling
For MVP:
GET /simulations/{id}
every few seconds.
Example:
2 sec
 ↓
GET status
 ↓
2 sec
 ↓
GET status
This is simpler and more reliable for the hackathon than immediately implementing WebSockets.
________________________________________
584. Advanced Real-Time Architecture
Later:
Backend
 ↓
WebSocket
 ↓
Frontend
could stream:
iteration
energy
stage
progress
But this is optional.
________________________________________
585. AI Architecture
AI is not part of the VQE execution path.
The source is very explicit that AI/ML and RAG have separate roles. 
Therefore:
Quantum Pipeline
        │
        ▼
     Results
        │
        ├─────────────► Dashboard
        │
        └─────────────► AI Explanation
________________________________________
586. AI/ML Candidate Architecture
The broader system can eventually use:
AI/ML
 ↓
Candidate Generation
 ↓
Classical Screening
 ↓
Candidate Screening
 ↓
Quantum Chemistry
 ↓
Candidate Ranking
 ↓
Human Laboratory Validation
This exact relationship is specified in the source. 
But:
AI candidate generation is not necessary for the first working VQE MVP.
________________________________________
587. RAG Architecture
RAG remains completely separate:
USER QUESTION
      ↓
RETRIEVER
      ↓
SCIENTIFIC DOCUMENTS
      +
MATERIAL INFORMATION
      ↓
RELEVANT CONTEXT
      ↓
LLM
      ↓
GROUNDED EXPLANATION
The source explicitly defines this architecture. 
________________________________________
588. RAG Technology Status
The source establishes the concept, but not a finalized:
•	vector database 
•	embedding model 
•	LLM 
•	retrieval framework. 
Therefore:
RAG architecture = Proposed
Vector database = TBD
Embedding model = TBD
LLM = TBD
We should decide these only when we reach the AI implementation phase.
________________________________________
589. Deployment Architecture
The source recommends:
Frontend
    ↓
Vercel

Backend
    ↓
Render / Railway
So the hackathon deployment can be:
                    INTERNET
                       │
            ┌──────────┴──────────┐
            ▼                     ▼
        VERCEL                 RENDER
        FRONTEND               BACKEND
            │                     │
            └──────── HTTPS ──────┘
                                  │
                                  ▼
                              DATABASE
                                  │
                                  ▼
                         PYSCF + QISKIT
________________________________________
590. Environment Separation
Use:
.env
for configuration.
Frontend
API_BASE_URL
Backend
DATABASE_URL
SECRET_KEY
CORS_ORIGINS
AI_API_KEY
Do not place secrets in frontend JavaScript.
________________________________________
591. CORS
Because frontend and backend may be hosted separately:
Vercel
   ↓
HTTPS
   ↓
Render API
the backend must explicitly configure allowed origins.
________________________________________
592. Security Architecture
Minimum:
HTTPS
JWT authentication
Input validation
CORS restriction
Environment secrets
Rate limiting where necessary
The scientific execution endpoint must never accept arbitrary executable code from users.
________________________________________
593. Input Validation Boundary
The API validates:
candidate_id
ansatz
optimizer
max_iterations
convergence_threshold
noise configuration
Then the scientific services validate their own domain inputs.
This gives:
API validation
      ↓
Service validation
      ↓
Scientific execution
________________________________________
594. Scientific Error Boundary
Errors should be classified.
API ERROR
   ↓
INPUT ERROR

CHEMISTRY ERROR
   ↓
STRUCTURE / DRIVER

QUANTUM ERROR
   ↓
MAPPING / CIRCUIT / EXECUTION

VQE ERROR
   ↓
OPTIMIZATION / CONVERGENCE

SYSTEM ERROR
   ↓
INFRASTRUCTURE
This allows the frontend to explain failures correctly.
________________________________________
595. Testing Architecture
We should test at four levels.
Level 1 — Unit Tests
Hamiltonian transformation
Mapping
Validation
Result processing
________________________________________
Level 2 — Scientific Integration Tests
PySCF
 ↓
Hamiltonian
 ↓
Jordan-Wigner
 ↓
VQE
using a tiny known molecule.
________________________________________
Level 3 — API Tests
POST /simulations
GET /simulations/{id}
GET /results
________________________________________
Level 4 — End-to-End
Browser
 ↓
API
 ↓
Scientific pipeline
 ↓
Database
 ↓
Dashboard
________________________________________
596. MVP Test Molecule Strategy
The source specifically suggests starting with simple models such as:
H₂
LiH
Therefore our integration test should begin with:
H₂
and then:
LiH
before attempting more complicated candidates.
________________________________________
597. Scientific Validation Strategy
We need a reference calculation.
The source discusses comparing the VQE result with an exact classical reference such as NumPyMinimumEigensolver. 
Therefore:
VQE
 ↓
Energy A

Classical reference
 ↓
Energy B

Compare
 ↓
Difference
This is one of the best ways to prove the MVP actually works.
________________________________________
598. Reference Validation Page
The Results page can show:
VQE Energy
-7.882

Reference Energy
-7.881

Difference
0.001
Illustrative values only.
The point is to demonstrate computational correctness, not battery superiority.
________________________________________
599. Complete Execution Architecture
Now combine everything:
                         USER
                           │
                           ▼
                ┌────────────────────┐
                │      FRONTEND      │
                │ HTML/CSS/JS        │
                │ Chart.js/Plotly    │
                └─────────┬──────────┘
                          │
                       HTTPS
                          │
                          ▼
                ┌────────────────────┐
                │      FASTAPI       │
                │                    │
                │ Auth               │
                │ Validation         │
                │ REST API           │
                └─────────┬──────────┘
                          │
                          ▼
                ┌────────────────────┐
                │    ORCHESTRATOR    │
                └─────────┬──────────┘
                          │
             ┌────────────┼─────────────┐
             │            │             │
             ▼            ▼             ▼
       CANDIDATE      CHEMISTRY      DATABASE
        SERVICE        SERVICE          │
             │            │             │
             │          PySCF           │
             │            │             │
             │            ▼             │
             │      MOLECULAR DATA      │
             │            │             │
             │            ▼             │
             │       HAMILTONIAN        │
             │            │             │
             │            ▼             │
             │      JORDAN-WIGNER       │
             │            │             │
             │            ▼             │
             │      QUBIT PROBLEM       │
             │            │             │
             │            ▼             │
             │         ANSATZ           │
             │            │             │
             │            ▼             │
             │           VQE             │
             │            │             │
             │            ▼             │
             │       OPTIMIZATION       │
             │            │             │
             │            ▼             │
             │        CONVERGENCE       │
             │            │             │
             └────────────┼─────────────┘
                          ▼
                    FINAL RESULT
                          │
              ┌───────────┼────────────┐
              ▼           ▼            ▼
         DASHBOARD    COMPARISON     AI/RAG
________________________________________
600. Architecture Boundary: What Is NOT Inside MVP
This is crucial.
The MVP should not attempt:
❌ Arbitrary large crystal simulation
❌ Thousands of battery materials
❌ Real-time industrial quantum hardware
❌ Full autonomous battery discovery
❌ Automatic battery manufacturing
❌ Complete battery-performance prediction
❌ Universal battery stability score
The source explicitly says a realistic hackathon MVP should demonstrate small molecular examples and label large-scale material discovery as future work. 
________________________________________
601. Core MVP Architecture
The actual build target is:
┌───────────────────────────────────────┐
│              FRONTEND                 │
│                                       │
│ Candidate Selection                   │
│ Simulation Configuration              │
│ Running Status                        │
│ Quantum Processing                    │
│ Results                               │
│ Comparison                            │
│ Explanation                           │
└──────────────────┬────────────────────┘
                   │
                   ▼
┌───────────────────────────────────────┐
│             FASTAPI                   │
└──────────────────┬────────────────────┘
                   │
                   ▼
┌───────────────────────────────────────┐
│       SIMULATION ORCHESTRATOR         │
└──────────────────┬────────────────────┘
                   │
          ┌────────┴────────┐
          ▼                 ▼
       PySCF              Qiskit
          │                 │
          ▼                 ▼
    Hamiltonian       Jordan-Wigner
          │                 │
          └────────┬────────┘
                   ▼
                  VQE
                   │
                   ▼
             Ground Energy
                   │
                   ▼
               Database
________________________________________
602. Advanced Architecture
After MVP:
                         AI/ML
                           │
                    Candidate Generation
                           │
                    Classical Screening
                           │
                           ▼
                      Candidate Pool
                           │
                           ▼
                       Quantum
                           │
                           ▼
                      Evaluation
                           │
                           ▼
                        Ranking
                           │
                           ▼
                  Human Laboratory Test
And separately:
User
 ↓
RAG
 ↓
Scientific Literature
 ↓
LLM
 ↓
Explanation
________________________________________
603. Future Architecture
Eventually:
Material Database
       ↓
Large Candidate Space
       ↓
AI Generation
       ↓
Classical Screening
       ↓
Quantum Chemistry
       ↓
Multi-property Evaluation
       ↓
Candidate Ranking
       ↓
Experimental Validation
       ↓
Feedback
       ↺
AI Model Improvement
This is the long-term research direction, not the hackathon MVP.
________________________________________
604. Final Technology Decisions
For our implementation plan, I recommend locking:
Frontend
HTML
CSS
JavaScript
Chart.js
Backend
Python
FastAPI
Chemistry
PySCF
Qiskit Nature chemistry interfaces
Quantum
Qiskit
Qiskit Algorithms
Qiskit Aer
Database
PostgreSQL
Deployment
Vercel
Render
AI
TBD
RAG
TBD
The first five groups are aligned with technologies explicitly discussed in the source, while PostgreSQL and some exact AI/RAG choices remain implementation recommendations/TBD rather than source-confirmed decisions. 
________________________________________
605. One Important Decision: React
We are not locking React yet.
Why?
Because the source's explicit MVP recommendation is vanilla JavaScript, and the instruction for this PRD is to preserve what the source actually supports. 
React can absolutely be evaluated later, but it should not silently become a "confirmed project technology."
This is exactly the kind of distinction the source itself tells us to maintain. 
________________________________________
606. Dependency Order
The technical build must follow this dependency chain:
1. Python environment
        ↓
2. PySCF
        ↓
3. Qiskit / Qiskit Nature
        ↓
4. Hamiltonian generation
        ↓
5. Jordan-Wigner
        ↓
6. VQE
        ↓
7. FastAPI
        ↓
8. Database
        ↓
9. Frontend
        ↓
10. API integration
        ↓
11. Results visualization
        ↓
12. Comparison
        ↓
13. AI/RAG
        ↓
14. Deployment
This is essentially the staged roadmap in the source: quantum fundamentals → Qiskit → quantum chemistry → PySCF → Hamiltonian → Jordan-Wigner → VQE → backend → dashboard → comparison → AI/RAG → advanced material simulation. 
________________________________________
607. The Most Important Engineering Principle
We are not building seven independent pages.
We are building one scientific execution engine with seven views.
                    ONE SIMULATION
                          │
       ┌──────────────────┼──────────────────┐
       ▼                  ▼                  ▼
 Material             Running             Quantum
 Selection             Status            Processing
       │                  │                  │
       └──────────────────┼──────────────────┘
                          ▼
                       Results
                          │
                  ┌───────┴────────┐
                  ▼                ▼
              Compare            AI
This means the simulation ID is the central object connecting the entire application.
________________________________________
608. Central Object
Everything revolves around:
SIMULATION
which references:
Candidate
Structure
Configuration
Chemistry
Hamiltonian
Mapping
VQE
Iterations
Result
Comparison
Explanation
This connects our:
Database → API → Frontend → Scientific engine
without changing the flow.
________________________________________
609. Final System Architecture — LOCKED
                         ┌─────────────┐
                         │    USER     │
                         └──────┬──────┘
                                │
                                ▼
                   ┌────────────────────────┐
                   │       WEB UI            │
                   │                        │
                   │ Material Selection     │
                   │ Configuration          │
                   │ Running                │
                   │ Quantum Processing     │
                   │ Results                │
                   │ Comparison             │
                   │ AI Explanation          │
                   └────────────┬───────────┘
                                │
                                ▼
                   ┌────────────────────────┐
                   │       FASTAPI          │
                   │       REST API         │
                   └────────────┬───────────┘
                                │
                                ▼
                   ┌────────────────────────┐
                   │ SIMULATION ORCHESTRATOR│
                   └────────────┬───────────┘
                                │
          ┌─────────────────────┼────────────────────┐
          │                     │                    │
          ▼                     ▼                    ▼
   ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
   │ CANDIDATE DB │     │    PySCF     │     │   DATABASE   │
   └──────────────┘     │   CHEMISTRY  │     │   RESULTS    │
                        └──────┬───────┘     └──────────────┘
                               │
                               ▼
                         HAMILTONIAN
                               │
                               ▼
                       JORDAN-WIGNER
                               │
                               ▼
                       QUBIT HAMILTONIAN
                               │
                               ▼
                             ANSATZ
                               │
                               ▼
                             VQE
                               │
                    ┌──────────┴──────────┐
                    │                     │
                    ▼                     ▼
                QUANTUM               CLASSICAL
                EXECUTION             OPTIMIZER
                    │                     │
                    └──────────┬──────────┘
                               ↺
                            ITERATE
                               │
                               ▼
                          CONVERGENCE
                               │
                               ▼
                     GROUND-STATE ENERGY
                               │
                               ▼
                          POST-PROCESS
                               │
                    ┌──────────┴──────────┐
                    ▼                     ▼
               DASHBOARD              AI / RAG
________________________________________
PHASE 13 COMPLETE
We now have the technical implementation architecture.
More importantly, we have resolved a potentially dangerous ambiguity:
Source-supported core
Python
PySCF
Qiskit
Qiskit Nature
VQE
Jordan-Wigner
Web Dashboard
Python API
Candidate Database
Recommended implementation choices
FastAPI
PostgreSQL
Chart.js
Vercel
Render
Not yet decided
React
LLM
Embedding model
Vector database
Advanced AI candidate-generation model
Production job queue
Real quantum hardware
The source explicitly requires this separation instead of treating every technology mentioned during discussion as finalized. 
________________________________________
Next: PHASE 14 — COMPLETE SCIENTIFIC COMPUTATION SPECIFICATION
This is the most technically important phase before coding.
We will go inside the actual computational engine:
Candidate
 ↓
Molecular Structure
 ↓
Born-Oppenheimer / Electronic Structure
 ↓
One-Electron Terms
 ↓
Two-Electron Terms
 ↓
Electron-Electron Interaction
 ↓
Fermionic Operators
 ↓
Fermionic Hamiltonian
 ↓
Jordan-Wigner Transformation
 ↓
Pauli Operators
 ↓
Qubit Hamiltonian
 ↓
Ansatz
 ↓
Quantum Circuit
 ↓
Measurement
 ↓
Expectation Value
 ↓
Classical Optimizer
 ↓
VQE Iteration
 ↓
Convergence
 ↓
Ground-State Energy
 ↓
Reference Comparison
PHASE 14 — COMPLETE SCIENTIFIC COMPUTATION SPECIFICATION
Now we go inside the actual scientific engine.
The goal here is not to make the explanation sound complicated. The goal is to make sure we know exactly what our Python backend must do, what each component receives, what it produces, and where that output goes next.
The source explicitly requires the project to explain the chain from molecular representation → Hamiltonian → electron interactions → fermionic representation → Jordan–Wigner → qubits → ansatz → VQE → ground-state energy. 
________________________________________
610. First: What Are We Actually Building?
Our system is not:
"A computer that builds a battery."
It is:
A computational battery-material screening prototype that uses quantum-chemistry calculations and VQE to evaluate simplified candidate molecular systems, producing scientifically interpretable electronic-energy results that can help researchers decide which candidates deserve further investigation.
The laboratory still has to physically synthesize and test promising candidates. The source explicitly requires this boundary. 
________________________________________
611. The Scientific Pipeline
The complete pipeline is:
Candidate Material
       ↓
Molecular Structure
       ↓
Atomic Coordinates
       ↓
Electronic Structure
       ↓
Molecular Integrals
       ↓
Fermionic Hamiltonian
       ↓
Jordan-Wigner Mapping
       ↓
Qubit Hamiltonian
       ↓
Parameterized Ansatz
       ↓
Quantum Circuit
       ↓
Measurement
       ↓
Expectation Value
       ↓
Classical Optimizer
       ↓
Updated Parameters
       ↺
Repeat
       ↓
Convergence
       ↓
Ground-State Energy
       ↓
Reference Comparison
       ↓
Scientific Interpretation
       ↓
Dashboard
This is the core execution model specified in the project material. 
________________________________________
612. Stage 1 — Candidate Material
What is it?
The candidate is the chemical system we want to investigate.
For the MVP, we should use small systems such as:
H₂
LiH
The source explicitly recommends simple molecules such as H₂/LiH as proof-of-concept benchmarks. 
________________________________________
What does the user see?
The user sees:
Select Candidate

[ H₂                  ▼ ]

or

[ LiH                 ▼ ]
The user should not have to understand quantum chemistry.
________________________________________
613. Stage 2 — Molecular Structure
The selected candidate must have a physical structure.
For a molecule, this can be represented as:
Atom    X       Y       Z
H       0       0       0
H       0       0       0.735
The source explicitly describes XYZ-style atomic coordinates as an input to the chemistry driver. 
So the backend knows:
H
+
H
+
distance
=
molecular geometry
________________________________________
614. Why Geometry Matters
This is extremely important.
Two molecules with the same elements can behave differently if their spatial arrangement changes.
The source explains that the geometry changes distances and therefore the interactions between particles, resulting in a different mathematical representation for the system. 
So:
Chemical identity
+
Geometry
+
Charge
+
Spin
+
Basis set
        ↓
Electronic problem
________________________________________
615. What Does the User Enter?
The user should not manually enter:
❌ XYZ coordinates
❌ bond angles
❌ Hamiltonian coefficients
❌ electron operators
❌ Pauli strings
❌ qubit mappings
Instead:
User
 ↓
Select candidate
 ↓
Backend retrieves structure
The source explicitly says the user interface should remain simple while the backend performs the technical conversion. 
________________________________________
616. Stage 3 — Chemistry Driver
Now the backend gives the molecular structure to the chemistry layer.
Conceptually:
driver = PySCFDriver(...)
The source gives PySCFDriver as the predefined chemistry driver responsible for handling the baseline classical chemistry. 
________________________________________
617. What Does PySCF Do?
Conceptually:
Molecular Structure
        ↓
PySCF
        ↓
Electronic Structure Calculation
        ↓
Molecular Integrals
        ↓
Electronic Hamiltonian
We do not manually implement all the quantum-chemistry mathematics.
The source specifically emphasizes that these complex calculations are handled by predefined scientific libraries. 
________________________________________
618. Stage 4 — Electrons
Now we reach the heart of the problem.
A molecule contains:
Nuclei
+
Electrons
The electrons interact with:
nuclei
+
other electrons
The project must explicitly account for electron-electron interaction rather than skipping it. 
________________________________________
619. The Electronic Hamiltonian
The electronic Hamiltonian represents the energy of the electronic system.
After the Born–Oppenheimer approximation, the nuclei are treated as fixed while the electronic problem is solved.
Conceptually:
H = electronic kinetic energy
  + electron-nucleus interaction
  + electron-electron interaction
The exact mathematical details are handled by the chemistry framework.
The important engineering point is:
Molecule
 ↓
Chemistry calculation
 ↓
Hamiltonian
________________________________________
620. Why Do We Need the Hamiltonian?
Because the quantum computer needs a mathematical description of the problem.
Think of it as:
The Hamiltonian is the mathematical instruction describing what energy the electronic system has for a particular quantum state.
So:
Physical chemistry
      ↓
Mathematical Hamiltonian
      ↓
Quantum computation
________________________________________
621. Stage 5 — Fermionic Representation
Electrons are fermions.
Therefore, the electronic Hamiltonian is initially expressed using fermionic operators.
Conceptually:
Electron occupation
       ↓
Creation operators
Annihilation operators
       ↓
Fermionic Hamiltonian
The source explicitly calls for explaining creation/annihilation operators and occupation representation. 
________________________________________
622. Why Can't We Just Give This Directly to Qubits?
Because quantum computers operate on qubits, while the electronic problem is naturally expressed using fermionic operators.
So we need a translator.
That translator is:
Jordan–Wigner Transformation
________________________________________
623. Stage 6 — Jordan–Wigner
The transformation is:
Fermionic operators
        ↓
Jordan-Wigner
        ↓
Pauli / qubit operators
The source explicitly describes this as the mapping from fermionic operators to Pauli/qubit operators. 
________________________________________
624. Important Correction
Do not say:
"Jordan-Wigner converts physical electrons into physical qubits."
That is scientifically misleading.
The source specifically lists this as a statement that must not appear. 
Correct:
Jordan–Wigner maps the mathematical fermionic representation of the electronic problem into a qubit-operator representation that can be implemented as a quantum circuit.
________________________________________
625. Do We Code Jordan-Wigner Mathematics Ourselves?
No.
We use:
mapper = JordanWignerMapper()
The source explicitly gives JordanWignerMapper() as the predefined mapping tool. 
Therefore:
Our code
    ↓
Create mapper
    ↓
Give Hamiltonian
    ↓
Library performs mapping
________________________________________
626. Stage 7 — Qubit Hamiltonian
After mapping:
Fermionic Hamiltonian
        ↓
Jordan-Wigner
        ↓
Qubit Hamiltonian
The result is expressed using qubit/Pauli operators.
Conceptually:
Hq =
c₁ Z₀
+ c₂ Z₁
+ c₃ Z₀Z₁
+ c₄ X₀X₁
+ ...
The actual coefficients depend on the molecular system.
We should not invent example coefficients as if they came from our battery candidate.
________________________________________
627. Stage 8 — Qubits
Now we have a quantum-computing representation.
A qubit does not literally mean:
"one electron."
Instead, qubits encode the mathematical degrees of freedom required by the mapped electronic problem.
This distinction is important because the source explicitly asks us to explain what the qubits represent. 
________________________________________
628. Stage 9 — Ansatz
Now we need a quantum circuit capable of representing a family of possible quantum states.
That is the:
Ansatz
Conceptually:
Initial quantum state
       ↓
Parameterized gates
       ↓
Trial state |ψ(θ)⟩
The user may select an ansatz such as:
EfficientSU2
which was explicitly discussed in the source. 
________________________________________
629. What Is θ?
θ represents the parameters of the quantum circuit.
For example:
θ₁
θ₂
θ₃
θ₄
...
The optimizer changes these values.
So the circuit becomes:
Ansatz(θ)
________________________________________
630. Why Do We Need an Ansatz?
Because VQE does not simply ask the quantum computer:
"Give me the lowest energy."
Instead it searches through trial quantum states.
Try state
 ↓
Measure energy
 ↓
Change parameters
 ↓
Try again
 ↓
Measure again
 ↓
...
The ansatz provides the family of trial states.
________________________________________
631. Stage 10 — VQE
Now we reach the central algorithm.
Variational Quantum Eigensolver
The complete loop is:
Initial Parameters
        ↓
Parameterized Ansatz
        ↓
Quantum Execution
        ↓
Measurement
        ↓
Expectation Value
        ↓
Energy
        ↓
Classical Optimizer
        ↓
Updated Parameters
        ↓
Repeat
        ↓
Convergence
The source explicitly requires this complete loop. 
________________________________________
632. The VQE Equation
The central quantity is:
Meaning:
Energy
=
Expectation value of Hamiltonian
for the current trial state
The optimizer attempts to find parameters where the energy is minimized.
________________________________________
633. Beginner Explanation of VQE
Imagine a landscape.
Energy
  │
  │ \       /
  │  \     /
  │   \___/
  │      ↑
  │    minimum
  └──────────────
      parameters
The algorithm starts somewhere.
Then:
Try
 ↓
Measure energy
 ↓
Move parameters
 ↓
Try again
 ↓
Measure
 ↓
Move
until the energy stops improving significantly.
________________________________________
634. Stage 11 — Expectation Value
The quantum computer doesn't simply hand us the complete Hamiltonian energy automatically.
We measure observables associated with the Hamiltonian and construct the expectation value.
Conceptually:
Quantum circuit
       ↓
Measurements
       ↓
Expectation values
       ↓
Energy
This energy becomes the objective given to the classical optimizer.
________________________________________
635. Stage 12 — Classical Optimizer
This is one of the most beautiful parts of VQE.
The quantum computer and classical computer cooperate.
CLASSICAL
Optimizer
   │
   │ parameters
   ▼
QUANTUM
Circuit
   │
   │ measurement
   ▼
CLASSICAL
Energy
   │
   └──────► Optimizer
Then repeat.
The source explicitly describes optimizers such as SPSA and COBYLA as possible user-selected options. 
________________________________________
636. What Does the Optimizer Actually Do?
Suppose:
Energy = -7.1
The optimizer changes:
θ₁ θ₂ θ₃ ...
and runs again.
Maybe:
Energy = -7.5
Again:
change θ
run
Eventually:
-7.5
-7.72
-7.81
-7.86
-7.87
-7.87
-7.87
Now we approach convergence.
________________________________________
637. Stage 13 — Convergence
Convergence means the optimization has reached a point where further iterations are no longer producing meaningful improvement according to the chosen stopping criteria.
Dashboard:
Energy
  │
  │\
  │ \
  │  \
  │   \______
  │          ─────
  └────────────────
       iterations
The source specifically recommends plotting Energy vs Evaluation Count to show convergence. 
________________________________________
638. Stage 14 — Ground-State Energy
This is the major output.
The VQE attempts to estimate:
the ground-state energy of the modeled electronic system.
In simple language:
It is the lowest energy that our computational model finds for the electronic system.
The source describes ground-state energy as the lowest possible energy level of the modeled physical system. 
________________________________________
639. The Entire Quantum Pipeline in One Line
Molecule
→ Chemistry
→ Hamiltonian
→ Fermions
→ Jordan-Wigner
→ Qubits
→ Ansatz
→ VQE
→ Optimization
→ Convergence
→ Ground-State Energy
That is the heart of the project.
________________________________________
640. But Now Comes the Most Important Scientific Correction
We must not say:
"Low ground-state energy = good battery."
That is too simplistic.
The source explicitly corrects this.
A single ground-state energy value does not directly determine:
•	capacity 
•	cycle life 
•	charging speed 
•	thermal runaway temperature 
•	complete battery voltage 
•	commercial viability. 
Instead, electronic-energy calculations can contribute to evaluating things such as:
•	molecular stability 
•	relative energies 
•	reaction energetics 
•	binding energies 
•	reaction pathways 
•	material energetics 
depending on the computational setup. 
This correction is locked into the project.
________________________________________
641. So What Is the Battery Connection?
This is where our project becomes scientifically defensible.
We are not saying:
Ground energy
 ↓
Battery score
Instead:
Candidate Material
       ↓
Electronic Structure
       ↓
Energy / Related Properties
       ↓
Scientific Screening Evidence
       ↓
Candidate Comparison
       ↓
Further Investigation
       ↓
Laboratory Validation
The quantum result is therefore evidence for screening, not a complete battery-performance prediction.
________________________________________
642. Candidate Comparison
Suppose we eventually have:
Candidate A
Candidate B
Candidate C
We run appropriate computational analysis on each.
A → Quantum Chemistry → Results
B → Quantum Chemistry → Results
C → Quantum Chemistry → Results
Then:
Results
 ↓
Scientific comparison
 ↓
Candidate ranking
The source explicitly proposes candidate comparison while warning against inventing a fake universal score. 
________________________________________
643. What We Should NOT Build
Do not create:
Candidate A → 92/100
Candidate B → 78/100
Candidate C → 64/100
unless we have actually defined and validated a scientific methodology for that score.
The source explicitly says:
Do not create fake scores.
________________________________________
644. Instead, Show Scientific Metrics
For the MVP:
Ground-State Energy
Energy Convergence
Qubit Count
Iteration Count
Convergence Status
Reference Energy
Energy Difference
These are explicitly supported by the project material. 
________________________________________
645. Example Results Card
The dashboard can show:
┌─────────────────────────────────────┐
│        GROUND-STATE ENERGY           │
│                                     │
│             -7.882 Ha               │
│                                     │
└─────────────────────────────────────┘

┌──────────────┐  ┌──────────────┐
│ Qubits       │  │ Iterations   │
│      4       │  │      42      │
└──────────────┘  └──────────────┘

┌──────────────┐
│ Convergence  │
│    ✓ YES     │
└──────────────┘
Values here are illustrative.
________________________________________
646. Convergence Chart
Energy
  │
  │ -7.1 ●
  │      \
  │ -7.4  ●
  │        \
  │ -7.7    ●
  │          \
  │ -7.8      ●
  │            ●────●────●
  │
  └──────────────────────────
       Evaluation Count
This is one of the strongest visual elements for the hackathon because judges can actually see the optimization process rather than just seeing a final number.
________________________________________
647. Reference Calculation
We should run a classical reference where practical.
The source explicitly mentions an exact classical reference such as:
NumPyMinimumEigensolver
for comparison. 
Therefore:
                  ┌── VQE → E_vqe
Hamiltonian ──────┤
                  └── Classical → E_ref

                         ↓

                    ΔE = |E_vqe - E_ref|
This gives the judges evidence that our VQE implementation is behaving as expected.
________________________________________
648. Simulation Mode
The dashboard can provide:
Simulation Mode

○ Ideal
○ Noisy
The source explicitly discusses a noise toggle using Qiskit Aer to mimic the behavior of real quantum hardware. 
For the MVP:
Ideal
Use first.
Noisy
Add once the ideal pipeline works.
________________________________________
649. Why Noise Comes Later
Because otherwise we have:
Chemistry bug?
Mapping bug?
Ansatz bug?
VQE bug?
Noise effect?
all at once.
Better:
Phase 1
Ideal simulator
 ↓
Validate

Phase 2
Noisy simulator
 ↓
Validate

Phase 3
Optional real hardware
This is much safer for the hackathon.
________________________________________
650. Real Quantum Hardware
This must remain optional.
The source explicitly warns about:
•	limited qubits 
•	noise 
•	circuit depth 
•	simulation cost 
•	hardware limitations. 
Therefore our MVP should be simulator-first.
If we later connect to hardware, it becomes an additional execution backend.
________________________________________
651. Backend Scientific Modules
The final Python implementation should conceptually contain:
quantum/
│
├── chemistry.py
├── hamiltonian.py
├── mapper.py
├── ansatz.py
├── estimator.py
├── optimizer.py
├── vqe.py
├── reference.py
└── validation.py
________________________________________
652. chemistry.py
Responsibility:
Candidate
 ↓
Coordinates
 ↓
PySCF
 ↓
Electronic structure problem
________________________________________
653. hamiltonian.py
Responsibility:
Electronic structure
 ↓
Hamiltonian
________________________________________
654. mapper.py
Responsibility:
Fermionic Hamiltonian
 ↓
Jordan-Wigner
 ↓
Qubit Hamiltonian
________________________________________
655. ansatz.py
Responsibility:
Number of qubits
+
Ansatz configuration
 ↓
Parameterized circuit
________________________________________
656. vqe.py
Responsibility:
Hamiltonian
+
Ansatz
+
Estimator
+
Optimizer
 ↓
VQE
 ↓
Energy
 ↓
Convergence history
________________________________________
657. reference.py
Responsibility:
Hamiltonian
 ↓
Classical exact/reference solver
 ↓
Reference energy
________________________________________
658. validation.py
Responsibility:
VQE result
+
Reference result
 ↓
Difference
 ↓
Validation report
________________________________________
659. Final Simulation Object
A simulation should conceptually contain:
{
  "simulation_id": "SIM-001",
  "candidate_id": "H2",
  "ansatz": "EfficientSU2",
  "optimizer": "COBYLA",
  "max_iterations": 100,
  "noise_enabled": false,
  "status": "COMPLETED",
  "qubit_count": 4,
  "iterations": 42,
  "ground_state_energy": -7.882,
  "reference_energy": -7.881,
  "energy_difference": 0.001
}
Again, this is an API design example, not a claim that these are final experimental values.
________________________________________
660. Exact API Execution
The user's click:
RUN SIMULATION
creates:
POST /api/v1/simulations
Payload:
{
  "candidate_id": "H2",
  "ansatz": "EfficientSU2",
  "optimizer": "COBYLA",
  "max_iterations": 100,
  "noise_enabled": false
}
________________________________________
661. Backend Response
Immediately:
{
  "simulation_id": "SIM-001",
  "status": "QUEUED"
}
Then the frontend follows:
GET /api/v1/simulations/SIM-001
until:
{
  "simulation_id": "SIM-001",
  "status": "COMPLETED"
}
Then:
GET /api/v1/simulations/SIM-001/results
returns the scientific results.
________________________________________
662. Why This Architecture Is Good
It gives us a clean separation:
USER
  │
  ▼
UI
  │
  ▼
API
  │
  ▼
ORCHESTRATOR
  │
  ├── Chemistry
  ├── Quantum
  ├── Reference
  └── Database
  │
  ▼
RESULT
  │
  ▼
UI
The frontend doesn't need to understand Hamiltonians.
The quantum layer doesn't need to know HTML.
The database doesn't perform VQE.
The AI layer doesn't perform quantum simulation.
________________________________________
663. AI + Quantum Separation
This is another critical architecture decision.
Correct:
                 AI/ML
                   │
            Candidate Generation
                   │
            Classical Screening
                   │
                   ▼
             Quantum Chemistry
                   │
             Candidate Evaluation
                   │
                   ▼
                Ranking
                   │
                   ▼
          Laboratory Validation
This is the architecture explicitly required in the source. 
________________________________________
664. RAG Separation
Correct:
User
 ↓
Question
 ↓
Retriever
 ↓
Scientific Knowledge
 ↓
Relevant Context
 ↓
LLM
 ↓
Explanation
Incorrect:
RAG
 ↓
VQE
The source explicitly states:
RAG does not perform VQE. 
________________________________________
665. What Happens After Ground-State Energy?
This is the point where our earlier understanding gets corrected.
The pipeline is not:
Ground Energy
 ↓
Battery Quality
It is:
Ground-State / Electronic Energy
 ↓
Relevant Computational Properties
 ↓
Scientific Interpretation
 ↓
Candidate Comparison
 ↓
Further Investigation
 ↓
Physical Laboratory Validation
The source explicitly requires this distinction. 
________________________________________
666. What Happens in the Laboratory?
After our computational system identifies interesting candidates:
Computational Candidate
        ↓
Researcher reviews evidence
        ↓
Physical synthesis
        ↓
Experimental characterization
        ↓
Battery-cell testing
        ↓
Validation
Our software stops before physical manufacturing.
________________________________________
667. The Real Value Proposition
Therefore the defensible claim is:
Instead of immediately spending experimental resources on every candidate, our system provides a computational screening workflow that can help researchers prioritize candidates for deeper computational and experimental investigation.
Not:
"Our quantum computer creates a finished battery."
________________________________________
668. Complete End-to-End Example
Let's trace one hypothetical H₂ run.
Step 1
User opens dashboard.
Candidate:
[ H₂ ]
Step 2
User selects:
Ansatz:
EfficientSU2

Optimizer:
COBYLA

Noise:
OFF

Iterations:
100
These controls are directly consistent with the dashboard concept in the source. 
________________________________________
Step 3
User clicks:
RUN SIMULATION
________________________________________
Step 4
Frontend:
POST /simulations
________________________________________
Step 5
Backend:
candidate_id = H2
loads the structure.
________________________________________
Step 6
PySCF:
H 0 0 0
H 0 0 0.735
performs the chemistry preprocessing.
________________________________________
Step 7
Electronic structure information is converted into the required Hamiltonian representation.
________________________________________
Step 8
Jordan-Wigner:
Fermionic Hamiltonian
        ↓
Qubit Hamiltonian
________________________________________
Step 9
Ansatz:
Qubit Hamiltonian
+
Parameterized circuit
________________________________________
Step 10
VQE begins.
θ₀
 ↓
Run circuit
 ↓
Measure
 ↓
Energy₀
________________________________________
Step 11
COBYLA changes parameters.
θ₁
 ↓
Run
 ↓
Energy₁
________________________________________
Step 12
Repeat:
θ₂ → E₂
θ₃ → E₃
θ₄ → E₄
...
________________________________________
Step 13
Energy begins stabilizing.
E₁
E₂
E₃
E₄
E₅
...
E₄₂ ≈ E₄₃ ≈ E₄₄
________________________________________
Step 14
VQE reports its final estimated energy.
E_vqe
________________________________________
Step 15
Reference solver gives:
E_reference
________________________________________
Step 16
Backend calculates:
difference = |E_vqe - E_reference|
________________________________________
Step 17
Database stores:
Simulation
Configuration
Energy
Iterations
Convergence
Reference
Difference
________________________________________
Step 18
Frontend receives JSON.
________________________________________
Step 19
Dashboard displays:
GROUND STATE ENERGY
        ↓
CONVERGENCE GRAPH
        ↓
REFERENCE COMPARISON
        ↓
SCIENTIFIC INTERPRETATION
________________________________________
669. What the Judge Sees
The judge doesn't see:
1000 lines of quantum mathematics
They see:
┌──────────────────────────────────────┐
│  QUANTUM BATTERY MATERIAL SCREENING  │
├──────────────────────────────────────┤
│ Candidate: H₂                        │
│ Ansatz: EfficientSU2                 │
│ Optimizer: COBYLA                    │
│                                      │
│ [ RUN SIMULATION ]                   │
└──────────────────────────────────────┘

              ↓

┌──────────────────────────────────────┐
│       QUANTUM PROCESSING             │
│                                      │
│ ✓ Chemistry                         │
│ ✓ Hamiltonian                       │
│ ✓ Qubit Mapping                     │
│ ✓ VQE                               │
│ ✓ Converged                         │
└──────────────────────────────────────┘

              ↓

┌──────────────────────────────────────┐
│      GROUND-STATE ENERGY             │
│                                      │
│             RESULT                   │
└──────────────────────────────────────┘

              ↓

        CONVERGENCE GRAPH

              ↓

      REFERENCE COMPARISON

              ↓

       SCIENTIFIC EXPLANATION
That is the hackathon experience.
________________________________________
670. Scientific Accuracy Rules — LOCKED
From this point forward, our implementation, UI, presentation, README, and pitch should obey these rules:
Never say:
❌ Quantum computer manufactures batteries
❌ VQE creates a battery formula
❌ Ground-state energy alone determines battery quality
❌ Quantum computers test every possible material
❌ Jordan-Wigner converts physical electrons into physical qubits
❌ Quantum replaces laboratory experiments
These are explicitly prohibited by the source. 
Say:
✓ Quantum-assisted material investigation
✓ Computational candidate screening
✓ Electronic-structure evaluation
✓ VQE estimates ground-state energy
✓ Candidate comparison
✓ Further computational investigation
✓ Experimental validation remains necessary
________________________________________
671. PHASE 14 FINAL ARCHITECTURE
The scientific engine is now:
                 USER
                  │
                  ▼
          CANDIDATE SELECTION
                  │
                  ▼
          MOLECULAR STRUCTURE
                  │
                  ▼
              PySCF
                  │
                  ▼
       ELECTRONIC STRUCTURE
                  │
                  ▼
            HAMILTONIAN
                  │
                  ▼
        FERMIONIC OPERATORS
                  │
                  ▼
         JORDAN-WIGNER
                  │
                  ▼
         QUBIT HAMILTONIAN
                  │
                  ▼
               ANSATZ
                  │
                  ▼
         QUANTUM EXECUTION
                  │
                  ▼
             MEASUREMENT
                  │
                  ▼
         EXPECTATION VALUE
                  │
                  ▼
        CLASSICAL OPTIMIZER
                  │
                  └──────────────┐
                                 │
                                 ▼
                            ITERATE
                                 │
                                 ▼
                           CONVERGENCE
                                 │
                                 ▼
                    GROUND-STATE ENERGY
                                 │
                                 ▼
                       REFERENCE CHECK
                                 │
                                 ▼
                     SCIENTIFIC RESULTS
                                 │
                ┌────────────────┼────────────────┐
                ▼                ▼                ▼
             DASHBOARD       COMPARISON         AI/RAG
                │                │                │
                └────────────────┼────────────────┘
                                 ▼
                       HUMAN RESEARCHER
                                 │
                                 ▼
                    LABORATORY VALIDATION
PHASE 15 — DATABASE DESIGN + API CONTRACT
We continue from the locked scientific pipeline. I am not changing the project flow.
The purpose of this phase is to define exactly how the frontend, backend, database, chemistry engine, quantum engine, and results layer communicate.
The source explicitly asks for a proposed API architecture and database design, while requiring proposed items to be clearly distinguished from already-finalized items. 
So everything below is the recommended implementation contract based on the project we have already locked.
________________________________________
672. The Central Principle
The entire application revolves around one object:
Simulation
Everything else connects to it.
Candidate
    │
    ▼
Simulation
    │
    ├── Configuration
    ├── Structure
    ├── Chemistry execution
    ├── Hamiltonian
    ├── Qubit mapping
    ├── VQE iterations
    ├── Reference result
    ├── Final result
    └── Comparison
This prevents the frontend from becoming tightly coupled to the scientific implementation.
________________________________________
673. System Data Flow
┌──────────────┐
│   FRONTEND   │
└──────┬───────┘
       │
       │ JSON
       ▼
┌──────────────┐
│   FASTAPI    │
└──────┬───────┘
       │
       ▼
┌────────────────────┐
│ SIMULATION SERVICE │
└─────────┬──────────┘
          │
     ┌────┼─────────┐
     │    │         │
     ▼    ▼         ▼
  DATABASE PySCF   QISKIT
     │    │         │
     │    └────┬────┘
     │         │
     │         ▼
     │       VQE
     │         │
     │         ▼
     │     RESULTS
     │         │
     └────┬────┘
          ▼
      DATABASE
          │
          ▼
       FASTAPI
          │
          ▼
      FRONTEND
________________________________________
674. Database Philosophy
The database should store metadata and results, not attempt to become the quantum computer.
We store:
Candidate information
Structure information
Simulation configuration
Simulation status
Iteration history
Final results
Reference results
Comparison results
We do not need to store every internal object generated by Qiskit unless there is a clear debugging or reproducibility requirement.
________________________________________
675. Core Database Entities
The recommended MVP database contains:
1. users
2. candidates
3. molecular_structures
4. simulations
5. simulation_iterations
6. quantum_results
7. reference_results
8. comparisons
AI/RAG tables can be added later.
________________________________________
676. Entity Relationship
USER
 │
 └───────────────┐
                 ▼
             SIMULATION
                 │
        ┌────────┼───────────┐
        │        │           │
        ▼        ▼           ▼
   CANDIDATE  STRUCTURE   CONFIGURATION
                 │
                 ▼
          SCIENTIFIC ENGINE
                 │
        ┌────────┴────────┐
        ▼                 ▼
   ITERATIONS          RESULTS
                            │
                   ┌────────┴────────┐
                   ▼                 ▼
              REFERENCE         COMPARISON
________________________________________
677. users
Authentication is optional for the very first local prototype, but if we deploy a multi-user application, we should have a user entity.
Fields
Field	Type	Purpose
id	UUID	Primary key
name	string	User name
email	string	Login identity
password_hash	string	Hashed password
role	enum	user/admin
created_at	timestamp	Account creation
updated_at	timestamp	Last update
________________________________________
678. candidates
This is one of the most important tables.
It represents a scientific candidate, not a simulation.
Candidate
   │
   ├── identity
   ├── description
   ├── chemical formula
   ├── category
   └── structure
Fields
Field	Type	Description
id	UUID	Candidate ID
name	string	Human-readable name
formula	string	Chemical formula
category	string	Candidate category
description	text	Scientific description
structure_id	UUID	Linked structure
source	string	Where candidate data came from
created_at	timestamp	Creation date
________________________________________
679. Example Candidate
{
  "id": "cand_h2",
  "name": "Hydrogen Molecule",
  "formula": "H2",
  "category": "benchmark",
  "description": "Small molecular benchmark system"
}
This is an example data record.
________________________________________
680. Why Candidate ≠ Simulation
This distinction is critical.
Suppose:
H₂
is tested five times:
Simulation 1 → COBYLA
Simulation 2 → SPSA
Simulation 3 → different ansatz
Simulation 4 → noisy
Simulation 5 → ideal
There is still only:
ONE CANDIDATE
but:
FIVE SIMULATIONS
Therefore:
Candidate 1
   │
   ├── Simulation A
   ├── Simulation B
   ├── Simulation C
   ├── Simulation D
   └── Simulation E
________________________________________
681. molecular_structures
This stores the actual structure used by the chemistry engine.
Fields
Field	Type	Purpose
id	UUID	Structure ID
candidate_id	UUID	Parent candidate
format	enum	XYZ / CIF
coordinates	text	Atomic coordinates
charge	integer	Molecular charge
spin	integer	Spin/multiplicity configuration
basis_set	string	Basis set
created_at	timestamp	Creation
The source explicitly identifies atomic coordinates, crystal data, charge, spin and basis-set configuration as chemistry inputs. 
________________________________________
682. MVP Structure
For H₂:
format:
XYZ

coordinates:

H 0.0 0.0 0.0
H 0.0 0.0 0.735
The user does not type this.
The backend retrieves it.
________________________________________
683. CIF Support
The source discusses CIF because real solid-state battery materials are commonly represented as crystal structures. 
Therefore:
MVP
XYZ
Advanced
CIF
 ↓
Structure conversion
 ↓
Quantum chemistry
We should not claim full CIF-to-quantum workflow is part of the MVP unless we implement it.
________________________________________
684. simulations
This is the central table.
Fields
Field	Type	Description
id	UUID	Simulation ID
candidate_id	UUID	Candidate being evaluated
user_id	UUID	User
status	enum	Current execution status
ansatz	string	Ansatz selected
optimizer	string	Classical optimizer
max_iterations	integer	Maximum iterations
noise_enabled	boolean	Noise setting
created_at	timestamp	Start
started_at	timestamp	Execution start
completed_at	timestamp	Execution finish
error_message	text	Failure reason
________________________________________
685. Simulation Status
We should lock the following status values:
CREATED
QUEUED
PREPARING
CHEMISTRY_PROCESSING
HAMILTONIAN_GENERATION
QUBIT_MAPPING
VQE_RUNNING
POST_PROCESSING
COMPLETED
FAILED
CANCELLED
The frontend uses this status to display the correct stage.
________________________________________
686. Why Status Matters
Without status, the UI only knows:
Loading...
That's poor.
Instead:
✓ Candidate loaded

✓ Chemistry preprocessing

✓ Hamiltonian generated

✓ Qubit mapping

● VQE running

○ Results
This creates a much stronger demonstration.
________________________________________
687. simulation_configurations
We can either store configuration fields directly in simulations or create a separate table.
For the MVP, I recommend keeping them directly in simulations to reduce complexity.
Conceptually:
Simulation
│
├── ansatz
├── optimizer
├── max_iterations
└── noise_enabled
No unnecessary abstraction.
________________________________________
688. simulation_iterations
This stores the VQE convergence history.
Fields
Field	Type
id	UUID
simulation_id	UUID
iteration_number	integer
energy	float
evaluation_count	integer
parameters	JSON
timestamp	timestamp
The source explicitly expects a convergence history such as energy against evaluation count. 
________________________________________
689. Why Store Iterations?
Because the chart needs them.
Example:
[
  {
    "iteration": 1,
    "energy": -7.10
  },
  {
    "iteration": 2,
    "energy": -7.42
  },
  {
    "iteration": 3,
    "energy": -7.65
  }
]
The frontend turns this into:
Energy
  │
  │\
  │ \
  │  \
  │   \____
  └──────────
    Iterations
________________________________________
690. Do We Store Ansatz Parameters?
For reproducibility, yes, but carefully.
The full parameter vector can become large.
For the MVP:
parameters JSON
is sufficient.
If this becomes large later, it can be stored separately.
________________________________________
691. quantum_results
This contains the final VQE result.
Fields
Field	Type
id	UUID
simulation_id	UUID
ground_state_energy	float
energy_unit	string
qubit_count	integer
iteration_count	integer
converged	boolean
final_parameter_count	integer
execution_backend	string
created_at	timestamp
________________________________________
692. Why Store Energy Unit?
Because:
-7.882
without a unit is ambiguous.
For molecular quantum chemistry, the output may be expressed in:
Hartree
The source's example explicitly discusses ground-state energy in Hartrees. 
Therefore:
{
  "ground_state_energy": -7.882,
  "energy_unit": "Hartree"
}
________________________________________
693. reference_results
This stores the classical comparison.
Fields
Field	Type
id	UUID
simulation_id	UUID
method	string
reference_energy	float
energy_unit	string
created_at	timestamp
Example:
{
  "method": "NumPyMinimumEigensolver",
  "reference_energy": -7.881
}
Again, the value is illustrative.
________________________________________
694. comparisons
This contains calculated differences.
Fields
Field	Type
id	UUID
simulation_id	UUID
vqe_energy	float
reference_energy	float
absolute_difference	float
relative_difference	float
interpretation	text
created_at	timestamp
________________________________________
695. Comparison Formula
Absolute difference:
Relative difference:
This should be presented as a numerical validation comparison, not a battery-performance score.
________________________________________
696. Complete Database Relationship
users
  │
  │ 1:N
  ▼
simulations
  │
  ├──────── N:1 ───────► candidates
  │                         │
  │                         ▼
  │                    structures
  │
  ├──────── 1:N ───────► iterations
  │
  ├──────── 1:1 ───────► quantum_results
  │
  ├──────── 1:1 ───────► reference_results
  │
  └──────── 1:1 ───────► comparisons
________________________________________
697. API Design Principles
The API follows REST-style principles.
The frontend should never directly execute Python scientific code.
Instead:
Frontend
 ↓
API
 ↓
Service
 ↓
Scientific Engine
________________________________________
698. API Version
Use:
/api/v1
from the beginning.
Therefore:
/api/v1/candidates
/api/v1/simulations
rather than:
/api/candidates
This makes future API evolution easier.
________________________________________
699. Candidate APIs
GET /api/v1/candidates
Returns available candidates.
Example:
{
  "items": [
    {
      "id": "cand_h2",
      "name": "Hydrogen Molecule",
      "formula": "H2",
      "category": "benchmark"
    },
    {
      "id": "cand_lih",
      "name": "Lithium Hydride",
      "formula": "LiH",
      "category": "benchmark"
    }
  ]
}
________________________________________
700. GET /api/v1/candidates/{candidate_id}
Returns:
{
  "id": "cand_h2",
  "name": "Hydrogen Molecule",
  "formula": "H2",
  "structure": {
    "format": "XYZ",
    "charge": 0,
    "spin": 0
  }
}
The frontend can use this to populate the candidate detail screen.
________________________________________
701. Simulation Creation API
POST /api/v1/simulations
This is the most important API.
Request:
{
  "candidate_id": "cand_h2",
  "ansatz": "EfficientSU2",
  "optimizer": "COBYLA",
  "max_iterations": 100,
  "noise_enabled": false
}
________________________________________
702. Validation Rules
Backend checks:
candidate_id exists
ansatz supported
optimizer supported
max_iterations > 0
max_iterations <= allowed maximum
noise_enabled is boolean
If invalid:
400 Bad Request
________________________________________
703. Successful Creation
Return:
202 Accepted
with:
{
  "simulation_id": "sim_123",
  "status": "QUEUED"
}
Why 202?
Because the scientific computation is not necessarily completed when the API request returns.
________________________________________
704. Simulation Status API
GET /api/v1/simulations/{simulation_id}
Returns:
{
  "id": "sim_123",
  "candidate_id": "cand_h2",
  "status": "VQE_RUNNING",
  "current_stage": "VQE optimization",
  "progress": 62
}
________________________________________
705. Progress API
We can either use the previous endpoint or expose:
GET /api/v1/simulations/{id}/progress
For the MVP, I recommend:
Do not create a separate endpoint unless necessary.
Keep:
GET /simulations/{id}
as the primary status endpoint.
Simpler architecture.
________________________________________
706. Results API
GET /api/v1/simulations/{simulation_id}/results
Returns:
{
  "simulation_id": "sim_123",
  "status": "COMPLETED",
  "ground_state_energy": {
    "value": -7.882,
    "unit": "Hartree"
  },
  "qubits": 4,
  "iterations": 42,
  "converged": true,
  "reference": {
    "method": "NumPyMinimumEigensolver",
    "energy": -7.881,
    "unit": "Hartree"
  },
  "comparison": {
    "absolute_difference": 0.001
  }
}
________________________________________
707. Convergence API
We could create:
GET /api/v1/simulations/{id}/iterations
But for the MVP I recommend including iterations in the results response.
Example:
{
  "convergence": [
    {
      "evaluation": 1,
      "energy": -7.10
    },
    {
      "evaluation": 2,
      "energy": -7.42
    },
    {
      "evaluation": 3,
      "energy": -7.65
    }
  ]
}
One request gives the complete result page.
________________________________________
708. Comparison API
When we eventually compare candidates:
POST /api/v1/comparisons
Request:
{
  "simulation_ids": [
    "sim_123",
    "sim_456",
    "sim_789"
  ]
}
Response:
{
  "comparison_id": "cmp_001",
  "items": [
    {
      "candidate_id": "cand_h2",
      "energy": -7.882
    }
  ]
}
________________________________________
709. Important Scientific Constraint
The comparison endpoint must not automatically return:
"best battery"
Instead:
"lowest modeled energy"
or whatever scientifically meaningful metric the specific calculation actually supports.
This preserves the scientific boundary.
________________________________________
710. AI API
Later:
POST /api/v1/ai/explain
Request:
{
  "simulation_id": "sim_123",
  "question": "What does this convergence result mean?"
}
Response:
{
  "answer": "...",
  "sources": []
}
But:
This API is not required for the core quantum MVP.
________________________________________
711. RAG API
If RAG is implemented later:
POST /api/v1/ai/ask
The architecture becomes:
Question
 ↓
Retriever
 ↓
Scientific documents
 ↓
Context
 ↓
LLM
 ↓
Answer + sources
The source explicitly defines RAG as a knowledge-grounding mechanism rather than the computational quantum engine. 
________________________________________
712. API Error Format
All errors should follow one structure.
{
  "error": {
    "code": "INVALID_CANDIDATE",
    "message": "Candidate not found.",
    "details": {}
  }
}
This makes frontend error handling consistent.
________________________________________
713. Scientific Error Example
If PySCF fails:
{
  "error": {
    "code": "CHEMISTRY_EXECUTION_FAILED",
    "message": "Unable to construct the electronic structure problem.",
    "details": {
      "simulation_id": "sim_123"
    }
  }
}
The UI can then display:
Chemistry processing failed.

Please review the candidate structure or
simulation configuration.
________________________________________
714. VQE Error Example
{
  "error": {
    "code": "VQE_FAILED",
    "message": "VQE did not complete successfully.",
    "details": {
      "simulation_id": "sim_123"
    }
  }
}
________________________________________
715. API → Service Boundary
FastAPI endpoint:
@router.post("/simulations")
def create_simulation(request):
    ...
should not contain:
PySCF
Qiskit
VQE
Hamiltonian construction
Instead:
API
 ↓
SimulationService
 ↓
ScientificPipeline
________________________________________
716. Service Architecture
api/
│
├── candidates.py
├── simulations.py
├── results.py
└── comparisons.py

services/
│
├── candidate_service.py
├── simulation_service.py
├── scientific_pipeline.py
├── result_service.py
└── comparison_service.py
________________________________________
717. Scientific Pipeline Service
Conceptually:
run_simulation(config):
    
    candidate = load_candidate()

    structure = load_structure(candidate)

    chemistry_problem = run_chemistry(structure)

    hamiltonian = build_hamiltonian(chemistry_problem)

    qubit_hamiltonian = map_to_qubits(hamiltonian)

    ansatz = build_ansatz(...)

    result = run_vqe(
        qubit_hamiltonian,
        ansatz,
        optimizer
    )

    reference = run_reference(...)

    comparison = compare(result, reference)

    save_results(...)

    return result
This is the central implementation function.
________________________________________
718. But We Should Not Make It One Giant Function
Internally:
ScientificPipeline
       │
       ├── ChemistryService
       ├── HamiltonianService
       ├── MappingService
       ├── VQEService
       ├── ReferenceService
       └── ValidationService
This keeps debugging manageable.
________________________________________
719. Frontend API Client
Frontend should have one centralized API module:
js/api.js
Conceptually:
getCandidates()

getCandidate(id)

createSimulation(payload)

getSimulation(id)

getSimulationResults(id)

createComparison(payload)

askAI(payload)
Pages should call these functions rather than writing raw fetch() calls everywhere.
________________________________________
720. Frontend State Flow
Candidate Page
      │
      ▼
selectedCandidate
      │
      ▼
Configuration Page
      │
      ▼
simulationPayload
      │
      ▼
POST /simulations
      │
      ▼
simulationId
      │
      ▼
Running Page
      │
      ▼
poll status
      │
      ▼
Results Page
This is now locked.
________________________________________
721. Page-to-API Mapping
Page	Main API
Candidate Selection	GET /candidates
Candidate Details	GET /candidates/{id}
Configure	no execution yet
Running	GET /simulations/{id}
Quantum Processing	GET /simulations/{id}
Results	GET /simulations/{id}/results
Comparison	POST /comparisons
AI Explanation	POST /ai/explain
________________________________________
722. Candidate Selection Page
Frontend receives:
GET /candidates
and displays:
┌───────────────────────────────┐
│ SELECT CANDIDATE               │
│                               │
│ H₂                            │
│ Small benchmark molecule      │
│                               │
│ [ Select ]                    │
└───────────────────────────────┘
________________________________________
723. Configuration Page
User selects:
Candidate
Ansatz
Optimizer
Iterations
Noise
The frontend builds:
{
  "candidate_id": "...",
  "ansatz": "...",
  "optimizer": "...",
  "max_iterations": 100,
  "noise_enabled": false
}
________________________________________
724. Running Page
Immediately after the API returns:
Simulation ID:
SIM-001
The page enters monitoring mode.
✓ Preparing
✓ Chemistry
✓ Hamiltonian
● VQE
○ Results
________________________________________
725. Results Page
When:
status = COMPLETED
the frontend requests:
GET /simulations/SIM-001/results
and renders:
Ground-State Energy
Convergence
Reference
Difference
Configuration
Execution metadata
________________________________________
726. Comparison Page
The comparison page takes multiple completed simulations.
Candidate A
Candidate B
Candidate C
and displays comparable scientific metrics.
Not:
"AI says A is definitely the best battery."
But:
"Candidate A produced the lowest modeled
value under the selected computational setup."
________________________________________
727. Database vs API vs Scientific Engine
This boundary is now fixed:
Database
STORE
API
COMMUNICATE
Services
ORCHESTRATE
Scientific Engine
COMPUTE
Frontend
PRESENT
________________________________________
728. Complete Software Architecture
                         USER
                          │
                          ▼
                ┌──────────────────┐
                │    FRONTEND      │
                │                  │
                │ Candidate        │
                │ Configure        │
                │ Running          │
                │ Quantum          │
                │ Results          │
                │ Compare          │
                │ AI               │
                └────────┬─────────┘
                         │
                       REST
                         │
                         ▼
                ┌──────────────────┐
                │     FASTAPI      │
                │                  │
                │ Routes           │
                │ Validation       │
                │ Serialization    │
                └────────┬─────────┘
                         │
                         ▼
                ┌──────────────────┐
                │ APPLICATION      │
                │ SERVICES         │
                │                  │
                │ Candidate        │
                │ Simulation       │
                │ Results          │
                │ Comparison       │
                └────────┬─────────┘
                         │
              ┌──────────┼───────────┐
              │          │           │
              ▼          ▼           ▼
         PostgreSQL    SCIENTIFIC   AI/RAG
                         ENGINE
                           │
                    ┌──────┴──────┐
                    │             │
                  PySCF         Qiskit
                    │             │
                    └──────┬──────┘
                           ▼
                          VQE
                           │
                           ▼
                        RESULTS
                           │
                           ▼
                       PostgreSQL
________________________________________
729. What Is Confirmed vs Proposed?
This distinction remains important.
Source-supported
✓ Python backend
✓ PySCF
✓ Qiskit
✓ Qiskit Nature
✓ VQE
✓ Jordan-Wigner
✓ Candidate database concept
✓ REST/API concept
✓ Dashboard
✓ Simulation configuration
✓ Convergence results
✓ Reference comparison
These are supported by the uploaded source. 
Recommended implementation decisions
→ FastAPI
→ PostgreSQL
→ /api/v1 structure
→ UUID identifiers
→ Background execution
→ Centralized API client
→ Simulation-centric data model
Still TBD
→ Authentication implementation
→ Exact hosting configuration
→ React vs vanilla JS
→ RAG vector database
→ LLM
→ Embedding model
→ Real quantum hardware
→ Large-scale material database
We will not silently turn TBD items into "implemented."
________________________________________
730. MVP Database — Simplified Version
If time becomes extremely tight, the actual hackathon MVP can start with only:
candidates
simulations
simulation_iterations
results
Relationship:
Candidate
   │
   ▼
Simulation
   │
   ├── Iterations
   │
   └── Result
Reference comparison can be stored inside results initially.
Then we normalize it further only if needed.
This is the version I recommend for the first implementation.
________________________________________
731. MVP API — Simplified Version
Only five endpoints are truly necessary:
GET  /api/v1/candidates
GET  /api/v1/candidates/{id}

POST /api/v1/simulations
GET  /api/v1/simulations/{id}

GET  /api/v1/simulations/{id}/results
That's enough to build:
Selection
 ↓
Configuration
 ↓
Run
 ↓
Progress
 ↓
Results
________________________________________
732. Advanced APIs
Later:
POST /comparisons
GET  /comparisons/{id}

POST /ai/explain
POST /ai/ask

GET /materials
POST /materials
But these should not block the core system.
________________________________________
733. The Most Important API
If we build only one endpoint correctly, it is:
POST /api/v1/simulations
because it triggers:
Candidate
 ↓
Chemistry
 ↓
Hamiltonian
 ↓
Mapping
 ↓
Ansatz
 ↓
VQE
 ↓
Result
Everything else is support around this.
________________________________________
734. Final API Contract
                         FRONTEND
                             │
                             │
             ┌───────────────┼────────────────┐
             │               │                │
             ▼               ▼                ▼
        CANDIDATES       SIMULATION         RESULTS
             │               │                │
             │               ▼                │
             │        SCIENTIFIC ENGINE       │
             │               │                │
             │               ▼                │
             │             VQE                │
             │               │                │
             │               ▼                │
             │           DATABASE             │
             │               │                │
             └───────────────┴────────────────┘
                             │
                             ▼
                          RESPONSE
________________________________________
PHASE 15 COMPLETE
At this point we have locked three critical layers:
1. Product flow
Candidate
→ Configure
→ Run
→ Quantum Processing
→ Results
→ Compare
→ Explain
2. Scientific flow
Structure
→ PySCF
→ Hamiltonian
→ Jordan-Wigner
→ Qubits
→ Ansatz
→ VQE
→ Ground-State Energy
3. Software flow
Frontend
→ FastAPI
→ Simulation Service
→ Scientific Engine
→ Database
→ API
→ Frontend
These three flows now fit together without changing the project's original direction.
PHASE 16 — FRONTEND PRODUCT SPECIFICATION
The Actual 7-Page Application
Before continuing, I checked the source again because I noticed the previous phase mentioned a possible 14-screen expansion. We are not doing that.
The source explicitly locks the dashboard to 7 pages, and it says to include only pages actually supported by the discussion. 
So from this point, the canonical frontend is:
PAGE 1 → Material Selection
PAGE 2 → Simulation Configuration
PAGE 3 → Running Simulation
PAGE 4 → Quantum Processing
PAGE 5 → Results
PAGE 6 → Candidate Comparison
PAGE 7 → AI Explanation
No extra Home page, History page, separate Candidate Detail page, etc. will be added unless we later explicitly decide they are necessary.
This keeps the product focused and prevents the flow from changing.
________________________________________
735. Overall Frontend Flow
┌──────────────────────────┐
│ PAGE 1                   │
│ Material Selection       │
└────────────┬─────────────┘
             │ Continue
             ▼
┌──────────────────────────┐
│ PAGE 2                   │
│ Simulation Configuration │
└────────────┬─────────────┘
             │ Run Simulation
             ▼
┌──────────────────────────┐
│ PAGE 3                   │
│ Running Simulation       │
└────────────┬─────────────┘
             │ Processing
             ▼
┌──────────────────────────┐
│ PAGE 4                   │
│ Quantum Processing       │
└────────────┬─────────────┘
             │ Complete
             ▼
┌──────────────────────────┐
│ PAGE 5                   │
│ Results                  │
└──────────┬───────────────┘
           │
     ┌─────┴──────┐
     ▼            ▼
┌───────────┐ ┌──────────────┐
│ PAGE 6    │ │ PAGE 7       │
│ Comparison│ │ AI Explanation│
└───────────┘ └──────────────┘
This follows the source's exact dashboard execution flow: candidate selection → settings → Run Simulation → Python backend → chemistry → Hamiltonian → Jordan-Wigner → qubit Hamiltonian → ansatz → VQE → measurement → optimization → convergence → ground-state energy → post-processing → JSON → dashboard. 
________________________________________
736. GLOBAL APPLICATION SHELL
All seven pages share the same shell.
┌─────────────────────────────────────────────────────────────┐
│  PROJECT LOGO / NAME                 Simulation ●  User ▾   │
├───────────────┬─────────────────────────────────────────────┤
│               │                                             │
│  01 Materials │                                             │
│               │                                             │
│  02 Configure │               PAGE CONTENT                  │
│               │                                             │
│  03 Running   │                                             │
│               │                                             │
│  04 Quantum   │                                             │
│               │                                             │
│  05 Results   │                                             │
│               │                                             │
│  06 Compare   │                                             │
│               │                                             │
│  07 AI        │                                             │
│               │                                             │
└───────────────┴─────────────────────────────────────────────┘
________________________________________
737. Sidebar Navigation
The sidebar contains exactly:
01  Material Selection
02  Simulation Configuration
03  Running Simulation
04  Quantum Processing
05  Results
06  Candidate Comparison
07  AI Explanation
However, the navigation should behave intelligently.
For example, before a simulation exists:
Results
Comparison
AI Explanation
can appear disabled.
After simulation completion:
Results
Comparison
AI Explanation
become available.
________________________________________
738. Global Progress Indicator
At the top of the application:
Material
   →
Configure
   →
Run
   →
Quantum
   →
Results
   →
Compare
   →
Explain
Current stage is highlighted.
This gives the user constant orientation.
________________________________________
739. Global Simulation Context
Once a simulation starts, the top bar should show:
SIM-001
Candidate A
● VQE Running
So even if the user moves between pages, they know which simulation they are viewing.
________________________________________
740. PAGE 1 — MATERIAL SELECTION
Objective
The user chooses which candidate should be evaluated.
The source explicitly gives:
•	H₂ 
•	LiH 
•	candidate materials 
as examples, while stating that simple molecules such as H₂/LiH may be used as proof-of-concept benchmarks for the MVP. 
________________________________________
741. Page 1 Visual Structure
┌─────────────────────────────────────────────────────────────┐
│ MATERIAL SELECTION                                          │
│ Select a candidate material to investigate                  │
│                                                             │
│ Search candidates...                         Filter ▾       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ ┌─────────────────┐  ┌─────────────────┐  ┌───────────────┐ │
│ │ H₂              │  │ LiH             │  │ Candidate C   │ │
│ │                 │  │                 │  │               │ │
│ │ Benchmark       │  │ Benchmark       │  │ Candidate     │ │
│ │ ✓ Available     │  │ ✓ Available     │  │ Review        │ │
│ │                 │  │                 │  │               │ │
│ │ [ Select ]      │  │ [ Select ]      │  │ [ Select ]    │ │
│ └─────────────────┘  └─────────────────┘  └───────────────┘ │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ SELECTED CANDIDATE                                          │
│                                                             │
│ H₂                                                          │
│ Benchmark molecular system                                  │
│                                                             │
│ Structure: Available                                        │
│ Simulation: Supported                                       │
│                                                             │
│                         [ Continue → ]                       │
└─────────────────────────────────────────────────────────────┘
________________________________________
742. Page 1 — API Interaction
When the page opens:
GET /api/v1/candidates
Backend returns candidate records.
Frontend renders cards.
________________________________________
743. Candidate Card
Each card should show:
Candidate Name
Chemical Formula
Category
Availability
Simulation Eligibility
Example:
H₂

Benchmark
Structure Available
Simulation Ready
________________________________________
744. Selecting a Candidate
When user clicks:
[ Select ]
the card changes:
┌─────────────────┐
│ ✓ H₂            │
│                 │
│ SELECTED        │
└─────────────────┘
The selected candidate is stored in frontend state.
________________________________________
745. Candidate Detail
We don't create a separate page.
Instead, the selected candidate appears in a lower panel:
SELECTED CANDIDATE
─────────────────

Name: H₂
Formula: H₂

Structure
✓ Available

Simulation Support
✓ Supported
This preserves the source's seven-page architecture.
________________________________________
746. Continue Button
Initially:
[ Continue ]
is disabled.
After valid selection:
[ Continue → ]
becomes active.
Click:
Page 1
 ↓
Page 2
No simulation is started.
________________________________________
747. Page 1 Empty State
If no candidates exist:
No simulation-ready candidates found.

Candidate library is currently empty.
For the MVP, however, we can seed H₂/LiH.
________________________________________
748. Page 1 Error State
Unable to load candidates.

Please retry.

[ Retry ]
________________________________________
749. PAGE 2 — SIMULATION CONFIGURATION
This page contains the simulation controls explicitly identified by the source:
Optimizer
Ansatz
Iterations
Simulator / Hardware option
Noise option
The source says to include only controls actually planned. 
Therefore we will not add random configuration options.
________________________________________
750. Page 2 Layout
┌─────────────────────────────────────────────────────────────┐
│ SIMULATION CONFIGURATION                                    │
│ Configure the quantum experiment                            │
├──────────────────────┬──────────────────────────────────────┤
│ SELECTED CANDIDATE   │ SIMULATION SETTINGS                  │
│                      │                                      │
│ H₂                   │ Optimizer                            │
│ Benchmark            │ [ COBYLA ▼ ]                         │
│                      │                                      │
│ Structure ✓          │ Ansatz                               │
│                      │ [ EfficientSU2 ▼ ]                   │
│                      │                                      │
│                      │ Iterations                           │
│                      │ [ 100 ]                              │
│                      │                                      │
│                      │ Execution Backend                    │
│                      │ [ Simulator ▼ ]                      │
│                      │                                      │
│                      │ Noise                                │
│                      │ [ OFF ]                              │
├──────────────────────┴──────────────────────────────────────┤
│                                                             │
│ [ ← Back ]                         [ Run Simulation → ]      │
└─────────────────────────────────────────────────────────────┘
________________________________________
751. Optimizer
Example:
Optimizer
──────────────
COBYLA
SPSA
The source discusses COBYLA and SPSA as possible choices. 
The actual dropdown should only contain optimizers we have implemented.
________________________________________
752. Ansatz
Example:
Ansatz
──────────────
EfficientSU2
Again:
If only one ansatz is implemented, show one option rather than pretending multiple ansätze are supported.
________________________________________
753. Iterations
Maximum Iterations

[ 100 ]
Validation:
Minimum: 1
Maximum: system-defined limit
________________________________________
754. Simulator / Hardware
The source mentions a simulator/hardware option. 
But our implementation strategy is simulator-first.
Therefore the MVP UI should show:
Execution Backend

● Simulator
○ Quantum Hardware
with hardware disabled if it has not actually been integrated.
Do not show a fake working hardware backend.
________________________________________
755. Noise
Noise Model

[ OFF ]
If implemented:
[ ON ]

Noise Model:
[ Select Model ▼ ]
The source discusses noise as an optional simulation setting.
________________________________________
756. Configuration Summary
Before the user runs:
┌──────────────────────────────────────┐
│ SIMULATION SUMMARY                   │
│                                      │
│ Candidate     H₂                     │
│ Optimizer     COBYLA                 │
│ Ansatz        EfficientSU2           │
│ Iterations    100                    │
│ Backend       Simulator              │
│ Noise         Off                    │
└──────────────────────────────────────┘
This prevents accidental configuration mistakes.
________________________________________
757. Run Simulation
When clicked:
Validate
 ↓
POST /api/v1/simulations
 ↓
Receive simulation ID
 ↓
Navigate to Page 3
Request:
{
  "candidate_id": "cand_h2",
  "optimizer": "COBYLA",
  "ansatz": "EfficientSU2",
  "max_iterations": 100,
  "backend": "simulator",
  "noise_enabled": false
}
________________________________________
758. PAGE 3 — RUNNING SIMULATION
This is the execution monitoring page.
The source defines the entire backend execution chain and requires the dashboard to visualize the output after processing. 
________________________________________
759. Page 3 Layout
┌─────────────────────────────────────────────────────────────┐
│ SIMULATION RUNNING                                         │
│ SIM-001 · H₂                                               │
│                                                             │
│ Status: ● VQE Running                                      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ PIPELINE                                                    │
│                                                             │
│ ✓ Candidate Loaded                                         │
│       ↓                                                     │
│ ✓ Chemistry Processing                                     │
│       ↓                                                     │
│ ✓ Hamiltonian Generation                                   │
│       ↓                                                     │
│ ✓ Fermionic Representation                                 │
│       ↓                                                     │
│ ✓ Jordan-Wigner Mapping                                    │
│       ↓                                                     │
│ ✓ Qubit Hamiltonian                                        │
│       ↓                                                     │
│ ● Ansatz / VQE                                              │
│       ↓                                                     │
│ ○ Convergence                                               │
│       ↓                                                     │
│ ○ Final Result                                              │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ VQE PROGRESS                                                │
│                                                             │
│ Iteration                                                   │
│ 42 / 100                                                    │
│                                                             │
│ █████████████████░░░░                                      │
│                                                             │
│ Current Energy: —                                           │
└─────────────────────────────────────────────────────────────┘
________________________________________
760. Backend Interaction
Frontend repeatedly calls:
GET /api/v1/simulations/{simulation_id}
Example:
{
  "id": "sim_001",
  "status": "VQE_RUNNING",
  "current_stage": "VQE",
  "iteration": 42,
  "max_iterations": 100
}
________________________________________
761. Why This Page Exists
We don't want the user to see:
Loading...
for 30 seconds.
Instead they see:
✓ Chemistry
✓ Hamiltonian
✓ Mapping
● VQE
This demonstrates the actual scientific pipeline.
________________________________________
762. Stage Definitions
The stages should correspond exactly to the source:
Material information retrieved
 ↓
PySCF / chemistry driver
 ↓
Hamiltonian generation
 ↓
Fermionic representation
 ↓
Jordan-Wigner mapping
 ↓
Qubit Hamiltonian
 ↓
Ansatz
 ↓
VQE
 ↓
Quantum measurement
 ↓
Classical optimization
 ↓
Convergence
 ↓
Ground-state energy
 ↓
Post-processing
________________________________________
763. Simulation Failure
If a stage fails:
┌──────────────────────────────────────┐
│ ⚠ SIMULATION FAILED                  │
│                                      │
│ Stage: Hamiltonian Generation        │
│                                      │
│ Unable to construct the required     │
│ Hamiltonian for this configuration.  │
│                                      │
│ [ Back to Configuration ]            │
└──────────────────────────────────────┘
No fake result should be displayed.
________________________________________
764. PAGE 4 — QUANTUM PROCESSING
This page explains what happened scientifically.
It should not merely duplicate Page 3.
Page 3
What is the system doing right now?
Page 4
How did the quantum computation work?
________________________________________
765. Page 4 Layout
┌─────────────────────────────────────────────────────────────┐
│ QUANTUM PROCESSING                                         │
│ SIM-001 · H₂                                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ MOLECULAR REPRESENTATION                                   │
│                                                             │
│ H ───────── H                                               │
│                                                             │
│ Electrons: ...                                             │
│ Orbitals: ...                                              │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ FERMIONIC HAMILTONIAN                                      │
│                                                             │
│ Molecular electronic problem                               │
│                     ↓                                      │
│             Fermionic operators                            │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ JORDAN-WIGNER MAPPING                                      │
│                                                             │
│ Fermionic representation                                   │
│          ↓                                                  │
│    Jordan-Wigner                                           │
│          ↓                                                  │
│    Qubit operators                                         │
│                                                             │
│ Qubits: 4                                                  │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ ANSATZ                                                     │
│                                                             │
│ EfficientSU2                                               │
│                                                             │
│ [ Quantum Circuit Visualization ]                          │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ VQE                                                        │
│                                                             │
│ Circuit → Measurement → Energy → Optimizer → Repeat        │
└─────────────────────────────────────────────────────────────┘
________________________________________
766. Molecular Representation Card
Show only information actually available:
Formula
Charge
Spin
Number of electrons
Number of orbitals
Structure
The source identifies these chemistry inputs as relevant. 
________________________________________
767. Fermionic Hamiltonian Card
The primary UI should explain:
Electronic problem
       ↓
Fermionic representation
Technical users can click:
[ View Operator Details ]
to see the mathematical representation.
________________________________________
768. Jordan-Wigner Card
This card should contain an explicit educational statement:
Jordan-Wigner maps the mathematical fermionic representation to a qubit-operator representation.
Not:
Electrons are converted into qubits.
This distinction is part of the source's required scientific framing.
________________________________________
769. Qubit Card
Display:
Qubit Count
4
and:
Qubit Hamiltonian
Generated ✓
________________________________________
770. Ansatz Card
Show:
Ansatz
EfficientSU2

Parameters
XX

[ View Circuit ]
If actual circuit rendering is implemented, display it here.
If not, show the textual configuration rather than a fake circuit.
________________________________________
771. VQE Card
The most visually important section:
PARAMETERIZED CIRCUIT
          │
          ▼
      MEASUREMENT
          │
          ▼
   EXPECTATION VALUE
          │
          ▼
        ENERGY
          │
          ▼
      OPTIMIZER
          │
          ▼
 UPDATED PARAMETERS
          │
          └───────────────↺
This is the hybrid quantum-classical loop.
________________________________________
772. PAGE 5 — RESULTS
This is the main scientific output page.
The source defines the primary outputs as:
•	ground-state energy 
•	energy convergence 
•	number of qubits 
•	number of iterations 
•	convergence status 
and comparative outputs such as candidate comparison, reference calculation, and energy difference. 
________________________________________
773. Results Page
┌─────────────────────────────────────────────────────────────┐
│ SIMULATION RESULTS                                         │
│ SIM-001 · H₂                                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ ┌────────────────┐ ┌────────────────┐ ┌─────────────────┐  │
│ │ Ground-State   │ │ Convergence    │ │ Iterations      │  │
│ │ Energy         │ │                │ │                 │  │
│ │                │ │ ✓ CONVERGED    │ │ 42 / 100        │  │
│ │ -7.882 Ha      │ │                │ │                 │  │
│ └────────────────┘ └────────────────┘ └─────────────────┘  │
│                                                             │
│ ┌────────────────┐                                          │
│ │ Qubits        │                                          │
│ │ 4             │                                          │
│ └────────────────┘                                          │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ ENERGY CONVERGENCE                                          │
│                                                             │
│ Energy                                                      │
│  │                                                          │
│  │\                                                         │
│  │ \                                                        │
│  │  \____                                                    │
│  │       \________                                           │
│  └────────────────────────── Evaluation Count               │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ REFERENCE COMPARISON                                       │
│                                                             │
│ VQE Energy       -7.882 Ha                                 │
│ Reference       -7.881 Ha                                 │
│ Difference       0.001 Ha                                 │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ SCIENTIFIC INTERPRETATION                                  │
│                                                             │
│ Explanation...                                              │
│                                                             │
│ [ Compare Candidate ]       [ Explain with AI ]            │
└─────────────────────────────────────────────────────────────┘
Values shown are illustrative.
________________________________________
774. Ground-State Energy
This is the primary result.
GROUND-STATE ENERGY

-7.882 Hartree
The unit must be shown.
________________________________________
775. Convergence
Two valid states:
✓ CONVERGED
or:
⚠ MAXIMUM ITERATIONS REACHED
The second must not be presented as equivalent to successful convergence.
________________________________________
776. Number of Qubits
Qubits
4
This describes the computational representation.
It is not a battery metric.
________________________________________
777. Number of Iterations
Iterations
42 / 100
This shows how far the optimization progressed.
________________________________________
778. Convergence Graph
The source specifically asks for:
Energy vs Evaluation Count
Therefore the graph should have:
X-axis:
Evaluation Count

Y-axis:
Energy
________________________________________
779. Reference Calculation
If a reference calculation exists:
VQE Result
Reference Result
Absolute Difference
This is valuable because it gives us an actual validation mechanism.
________________________________________
780. Scientific Interpretation
The result should explain:
What was calculated?
What does the energy represent?
Did the optimization converge?
How close was it to the reference?
What does it NOT prove?
The source explicitly asks for scientific interpretation and warns against automatically converting energy into a 1–100 stability score. 
________________________________________
781. Important Results Disclaimer
We should display a concise statement:
This computational result describes the modeled electronic system. Ground-state energy alone does not directly determine complete battery performance or commercial viability. Experimental validation remains necessary.
This directly follows the source's required distinction. 
________________________________________
782. Results Page Actions
Compare
[ Compare Candidate ]
→ Page 6
Explain
[ Explain with AI ]
→ Page 7
Quantum Processing
[ View Quantum Processing ]
→ Page 4
________________________________________
783. PAGE 6 — CANDIDATE COMPARISON
Purpose:
Compare computational results across candidates.
Not:
Automatically decide which battery is commercially best.
The source explicitly identifies candidate comparison and reference calculation as comparative outputs. 
________________________________________
784. Page 6 Layout
┌─────────────────────────────────────────────────────────────┐
│ CANDIDATE COMPARISON                                       │
│ Compare completed computational results                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ SELECT CANDIDATES                                           │
│                                                             │
│ ☑ H₂                                                       │
│ ☑ LiH                                                      │
│ ☐ Candidate C                                              │
│                                                             │
│                         [ Compare ]                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ COMPARISON TABLE                                            │
│                                                             │
│ Metric              H₂              LiH                     │
│ ────────────────────────────────────────────────────────── │
│ Ground Energy       ...             ...                    │
│ Converged           ✓               ✓                      │
│ Iterations          ...             ...                    │
│ Qubits              ...             ...                    │
│ Reference Diff.     ...             ...                    │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ COMPARATIVE VISUALIZATION                                  │
│                                                             │
│ [ Energy Comparison Chart ]                                 │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ SCIENTIFIC NOTE                                            │
│ Computational comparison ≠ complete battery-performance    │
│ ranking.                                                   │
└─────────────────────────────────────────────────────────────┘
________________________________________
785. Candidate Selection
Only completed simulations should be selectable.
If:
Simulation A → Completed
Simulation B → Running
Simulation C → Failed
then only A should be available for final comparison.
________________________________________
786. Comparison Table
Required metrics:
Candidate
Formula
Ground-State Energy
Convergence
Iterations
Qubits
Reference Difference
________________________________________
787. Comparison Interpretation
Use language such as:
Candidate A produced a lower modeled ground-state energy than Candidate B under the selected computational configurations.
Avoid:
Candidate A is definitely the better battery.
________________________________________
788. If a Scientific Score Is Added Later
The source explicitly states:
If a stability score is proposed, label it PROPOSED METRIC — REQUIRES VALIDATION. 
So until a valid methodology exists:
NO 1–100 BATTERY SCORE
________________________________________
789. PAGE 7 — AI EXPLANATION
This is the final page.
Its purpose is:
Make the computational result understandable and provide grounded scientific explanation.
It is not the quantum computation itself.
The source explicitly separates RAG from VQE. 
________________________________________
790. Page 7 Layout
┌─────────────────────────────────────────────────────────────┐
│ AI SCIENTIFIC EXPLANATION                                  │
│ SIM-001 · H₂                                               │
├──────────────────────────────┬──────────────────────────────┤
│ SIMULATION CONTEXT           │ AI ASSISTANT                │
│                              │                              │
│ Candidate: H₂                │ AI                           │
│ Energy: ...                  │ What does the result mean?  │
│ Converged: Yes               │                              │
│ Iterations: 42               │ ┌──────────────────────────┐ │
│ Qubits: 4                    │ │ Explanation...            │ │
│                              │ └──────────────────────────┘ │
│                              │                              │
│                              │ Suggested questions:         │
│                              │ • What is VQE?               │
│                              │ • Why did it converge?       │
│                              │ • What does energy mean?     │
│                              │ • What are limitations?      │
├──────────────────────────────┴──────────────────────────────┤
│ Ask a question...                            [ Send ]       │
└─────────────────────────────────────────────────────────────┘
________________________________________
791. Simulation Context
Always show:
Candidate
Simulation ID
Ground-State Energy
Convergence
Iterations
Qubits
Configuration
This prevents the AI from becoming detached from the actual calculation.
________________________________________
792. Suggested Questions
We can provide:
What does the ground-state energy mean?

Why did the VQE converge?

Explain Jordan-Wigner in simple terms.

What happened during the quantum simulation?

What are the limitations of this result?

Does this result prove that the material is a better battery?
The last question is especially useful because the correct answer must reinforce the scientific boundary.
________________________________________
793. AI Response Architecture
The source specifies:
User Question
      ↓
Retriever
      ↓
Scientific papers /
material information /
knowledge base
      ↓
Relevant Context
      ↓
LLM
      ↓
Grounded Response
Therefore:
AI
≠
VQE engine
________________________________________
794. AI Source Panel
When RAG is implemented, the UI can show:
Sources

1. Scientific Reference
2. Material Reference
3. Methodology Reference
The answer should be grounded in retrieved material where applicable.
________________________________________
795. AI Disclaimer
At the bottom:
AI-generated explanation. Computational results should be interpreted within the assumptions and limitations of the underlying model.
________________________________________
796. Page 7 Empty State
If AI/RAG is not configured:
Scientific AI explanation is not available yet.

The simulation results are still available on
the Results page.
This means AI does not block the core product.
________________________________________
797. Page 7 Failure State
Unable to generate explanation.

The simulation result is still available.

[ Back to Results ]
________________________________________
798. Complete Page-to-API Matrix
Page	Load	Main Action	API
1 Material	Candidates	Select	GET /candidates
2 Configuration	Selected candidate	Run	POST /simulations
3 Running	Simulation status	Monitor	GET /simulations/{id}
4 Quantum	Simulation details	Inspect	GET /simulations/{id}
5 Results	Results	Compare / Explain	GET /simulations/{id}/results
6 Comparison	Completed simulations	Compare	POST /comparisons
7 AI	Simulation context	Ask	POST /ai/explain
________________________________________
799. Complete Page State Model
Every page needs four basic states.
Loading
Skeleton / Spinner
Success
Actual content
Empty
No data
Error
What happened
Retry / Back
This should be consistent throughout the application.
________________________________________
800. Navigation Rules
Page 1 → Page 2
Requires:
Candidate selected
Page 2 → Page 3
Requires:
Valid configuration
Simulation successfully created
Page 3 → Page 4
Available once scientific processing has begun.
Page 3 → Page 5
Only after:
COMPLETED
Page 5 → Page 6
Requires:
At least two comparable completed simulations
Page 5 → Page 7
Requires:
Simulation result exists
________________________________________
801. Back Navigation
The user can go:
Page 2 → Page 1
before running.
But once:
Page 3
has started execution, going back should not cancel the computation.
The simulation belongs to the backend.
________________________________________
802. Simulation Persistence
Example:
User starts SIM-001
        ↓
Closes browser
        ↓
Returns later
        ↓
Opens SIM-001
        ↓
Backend returns status
The simulation isn't lost because it is stored server-side.
________________________________________
803. Global Scientific Status
The application should distinguish:
Application status
● System Operational
from:
Simulation status
● VQE Running
from:
Scientific result
✓ Converged
These are three different concepts.
________________________________________
804. Visual Hierarchy
The interface should prioritize:
Primary
Candidate
Simulation Status
Ground-State Energy
Secondary
Convergence
Iterations
Qubits
Reference Difference
Technical
Hamiltonian
Fermionic Representation
Jordan-Wigner
Ansatz
Circuit
This prevents the dashboard from becoming an unreadable scientific textbook.
________________________________________
805. Design Language
The source describes the project as a professional research-oriented dashboard.
So our visual direction should be:
Clean
Scientific
Modern
Minimal
Technical
High information density
Avoid:
❌ Gaming UI
❌ Excessive neon
❌ Random 3D elements
❌ Decorative charts
❌ Fake futuristic quantum graphics
Every visual element should communicate something.
________________________________________
806. Dashboard Visual Hierarchy
The main screen should feel like:
RESEARCH CONTROL PANEL
not:
SCI-FI MOVIE INTERFACE
________________________________________
807. Chart Rules
Convergence chart
X → Evaluation Count
Y → Energy
Comparison chart
X → Candidate
Y → Selected computational metric
No decorative metrics
Do not add:
Battery Intelligence Score
Quantum Power Index
AI Confidence Score
unless scientifically defined.
________________________________________
808. Responsive Layout
Desktop
Primary target.
Sidebar + Main Content
Tablet
Collapsible Sidebar
Mobile
Top navigation
Single-column cards
Horizontal chart scrolling
But desktop remains the primary experience because the dashboard contains scientific charts and technical information.
________________________________________
809. Accessibility
Minimum:
Keyboard navigation
Visible focus
Readable typography
Accessible contrast
Labels for controls
Chart descriptions
________________________________________
810. Frontend Component Structure
The seven pages can share components.
components/
│
├── Layout
├── Sidebar
├── Topbar
├── ProgressStepper
│
├── CandidateCard
├── CandidateSelector
│
├── SimulationConfig
├── OptimizerSelector
├── AnsatzSelector
│
├── SimulationPipeline
├── StageIndicator
├── ProgressBar
│
├── HamiltonianCard
├── MappingCard
├── AnsatzCard
├── VQELoop
│
├── MetricCard
├── ConvergenceChart
├── ReferenceComparison
│
├── ComparisonTable
├── ComparisonChart
│
└── AIChat
________________________________________
811. Page Component Mapping
Page 1
 ├── CandidateSearch
 ├── CandidateGrid
 └── SelectedCandidatePanel

Page 2
 ├── CandidateSummary
 ├── SimulationConfig
 └── RunButton

Page 3
 ├── SimulationHeader
 ├── PipelineTracker
 └── ProgressPanel

Page 4
 ├── MolecularCard
 ├── HamiltonianCard
 ├── MappingCard
 ├── AnsatzCard
 └── VQECard

Page 5
 ├── MetricCards
 ├── ConvergenceChart
 ├── ReferenceComparison
 └── InterpretationPanel

Page 6
 ├── CandidateSelector
 ├── ComparisonTable
 └── ComparisonChart

Page 7
 ├── SimulationContext
 ├── ChatWindow
 └── SourcePanel
________________________________________
812. The Seven Pages as One Product
This is the most important frontend principle:
                    MATERIAL
                       │
                       ▼
                  CONFIGURE
                       │
                       ▼
                     RUN
                       │
                       ▼
                   PROCESS
                       │
                       ▼
                   QUANTUM
                       │
                       ▼
                    RESULT
                  /       \
                 /         \
                ▼           ▼
           COMPARE       EXPLAIN
There is one journey, not seven disconnected pages.
________________________________________
813. Exact User Journey
User enters Page 1
"What material should I investigate?"
Page 2
"How should I run the computational experiment?"
Page 3
"What is the system doing?"
Page 4
"How is the quantum computation working?"
Page 5
"What did we calculate?"
Page 6
"How do candidates compare?"
Page 7
"What does all of this mean?"
This is a very strong product narrative.
________________________________________
814. Exact Judge Demo Flow
For a hackathon demo, we should use this sequence:
1. Open Material Selection
        ↓
2. Select H₂ / LiH
        ↓
3. Configure VQE
        ↓
4. Click Run Simulation
        ↓
5. Show live scientific pipeline
        ↓
6. Show Jordan-Wigner / qubit representation
        ↓
7. Show VQE convergence
        ↓
8. Show ground-state energy
        ↓
9. Show reference comparison
        ↓
10. Compare candidates
        ↓
11. Ask AI to explain result
That demonstrates the entire project without requiring the judge to understand every mathematical detail.
________________________________________
815. Critical Product Boundary
The dashboard should never imply:
Quantum calculation
       ↓
Finished battery
Instead:
Quantum calculation
       ↓
Computational material evidence
       ↓
Candidate screening
       ↓
Human research decision
       ↓
Laboratory validation
The source explicitly requires the distinction that there is no physical "quantum Li-ion battery" in this project; the battery remains a chemical battery, while quantum computing assists material investigation/design. 
________________________________________
816. FINAL FRONTEND SPECIFICATION
Our frontend is now:
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION SHELL                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  PAGE 1 — MATERIAL SELECTION                               │
│       ↓                                                     │
│  PAGE 2 — SIMULATION CONFIGURATION                         │
│       ↓                                                     │
│  PAGE 3 — RUNNING SIMULATION                               │
│       ↓                                                     │
│  PAGE 4 — QUANTUM PROCESSING                               │
│       ↓                                                     │
│  PAGE 5 — RESULTS                                           │
│       │                                                     │
│       ├───────────────→ PAGE 6 — CANDIDATE COMPARISON      │
│       │                                                     │
│       └───────────────→ PAGE 7 — AI EXPLANATION            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
And each page is connected to the backend through the API contract from Phase 15.
________________________________________
PHASE 16 COMPLETE
We now have a page-level frontend specification, not just a list of screens.
More importantly, I have corrected the earlier accidental expansion back to the exact seven pages supported by the source. 
Locked:
✓ 7 pages
✓ Exact user journey
✓ Page responsibilities
✓ Page layouts
✓ Inputs
✓ Buttons
✓ API interactions
✓ Loading states
✓ Error states
✓ Empty states
✓ Scientific outputs
✓ Navigation rules
✓ Visualization requirements
✓ AI separation
✓ Scientific boundaries
PHASE 17 — COMPLETE PRODUCT, SCIENTIFIC & DATA REQUIREMENTS
We now enter the first of the final three phases.
The objective is to turn everything we have already decided into a formal requirements specification without changing the established flow.
I’ll keep a strict distinction between:
•	Source-supported requirements — directly supported by the uploaded project material. 
•	Implementation decisions — decisions we have already made for this PRD. 
•	Future/TBD — things the source does not establish and therefore should not be presented as already implemented. 
________________________________________
817. PRODUCT REQUIREMENTS OVERVIEW
The product is a quantum-assisted battery-material screening and investigation platform.
The core product journey remains:
Material Selection
        ↓
Simulation Configuration
        ↓
Running Simulation
        ↓
Quantum Processing
        ↓
Results
        ↓
Candidate Comparison
        ↓
AI Explanation
The scientific engine remains:
Molecular Structure
        ↓
Chemistry Driver
        ↓
Electronic Structure
        ↓
Hamiltonian
        ↓
Fermionic Representation
        ↓
Jordan-Wigner Mapping
        ↓
Qubit Hamiltonian
        ↓
Ansatz
        ↓
VQE
        ↓
Measurement
        ↓
Classical Optimization
        ↓
Convergence
        ↓
Ground-State Energy
The software architecture remains:
React Frontend
      ↓
FastAPI
      ↓
Application Services
      ↓
Scientific Engine
      ↓
PySCF + Qiskit / Qiskit Nature
      ↓
PostgreSQL
________________________________________
818. REQUIREMENT PRIORITY SYSTEM
We will use four priority levels.
Priority	Meaning
P0	Absolutely required for MVP/demo
P1	Important and should be implemented if possible
P2	Enhancement
P3	Future research/production feature
This prevents scope creep.
________________________________________
819. FUNCTIONAL REQUIREMENTS
FR-001 — Candidate Retrieval
Priority: P0
The system shall retrieve available computational candidates from the backend.
Input
GET /api/v1/candidates
Output
Candidate records containing:
ID
Name
Formula
Category
Description
Structure availability
Simulation support
Acceptance Criteria
•	Candidate list loads successfully. 
•	H₂/LiH benchmark candidates can be represented. 
•	Invalid backend responses produce an appropriate error state. 
The source explicitly discusses candidate selection and simple H₂/LiH systems as proof-of-concept benchmarks. 
________________________________________
820. FR-002 — Candidate Selection
Priority: P0
The user shall be able to select one candidate for simulation.
Requirements
•	Only supported candidates can be selected. 
•	Selected candidate must be visually identifiable. 
•	Continue remains disabled until a candidate is selected. 
Acceptance
No candidate
→ Continue disabled

Candidate selected
→ Continue enabled
________________________________________
821. FR-003 — Candidate Structure Retrieval
Priority: P0
The backend shall retrieve the molecular structure associated with the selected candidate.
Structure may include:
Atomic coordinates
Charge
Spin
Basis set
Structure format
The source identifies atomic coordinates, charge, spin and basis-set configuration as chemistry inputs. 
________________________________________
822. FR-004 — Simulation Configuration
Priority: P0
The user shall configure the computational experiment.
Supported configuration categories:
Optimizer
Ansatz
Maximum iterations
Execution backend
Noise option
The source specifically discusses these configuration controls. 
________________________________________
823. FR-005 — Configuration Validation
Priority: P0
The backend shall validate configuration before execution.
Examples:
Candidate exists
Optimizer supported
Ansatz supported
Iterations valid
Backend supported
Noise configuration valid
Invalid configuration must prevent simulation execution.
________________________________________
824. FR-006 — Simulation Creation
Priority: P0
The system shall create a simulation record when the user clicks Run Simulation.
POST /api/v1/simulations
The system shall return a unique simulation ID.
Example:
{
  "simulation_id": "SIM-001",
  "status": "QUEUED"
}
________________________________________
825. FR-007 — Simulation Lifecycle
Priority: P0
A simulation shall progress through defined states.
CREATED
→ QUEUED
→ PREPARING
→ CHEMISTRY_PROCESSING
→ HAMILTONIAN_GENERATION
→ QUBIT_MAPPING
→ VQE_RUNNING
→ POST_PROCESSING
→ COMPLETED
Failure states:
FAILED
CANCELLED
________________________________________
826. FR-008 — Chemistry Processing
Priority: P0
The scientific engine shall construct the electronic-structure problem from the selected molecular structure.
The project material identifies PySCF through PySCFDriver as the chemistry driver for the baseline classical chemistry workflow. 
________________________________________
827. FR-009 — Electronic Hamiltonian Generation
Priority: P0
The system shall generate the electronic Hamiltonian corresponding to the selected computational problem.
Conceptually:
Molecular Structure
        ↓
Electronic Structure
        ↓
Electronic Hamiltonian
________________________________________
828. FR-010 — Fermionic Representation
Priority: P0
The system shall represent the electronic problem using the appropriate fermionic operator formulation.
The source explicitly requires explanation of creation/annihilation operators and occupation representation. 
________________________________________
829. FR-011 — Jordan-Wigner Mapping
Priority: P0
The system shall map the fermionic operator representation to a qubit-operator representation using Jordan-Wigner.
Implementation concept:
JordanWignerMapper()
The source explicitly identifies this mapper. 
________________________________________
830. FR-012 — Qubit Hamiltonian
Priority: P0
The system shall generate a qubit Hamiltonian after mapping.
The resulting representation shall be available to the quantum/VQE execution layer.
________________________________________
831. FR-013 — Ansatz Construction
Priority: P0
The system shall construct a parameterized quantum circuit using the configured ansatz.
Example supported configuration:
EfficientSU2
The source explicitly discusses EfficientSU2 as a possible ansatz. 
________________________________________
832. FR-014 — VQE Execution
Priority: P0
The system shall execute the Variational Quantum Eigensolver against the generated qubit Hamiltonian.
The core loop is:
Initial parameters
        ↓
Parameterized circuit
        ↓
Quantum execution
        ↓
Measurement
        ↓
Expectation value
        ↓
Energy
        ↓
Classical optimizer
        ↓
Updated parameters
        ↺
This is explicitly required by the source. 
________________________________________
833. FR-015 — Quantum Measurement
Priority: P0
The system shall obtain measurements necessary to calculate the expectation value of the Hamiltonian.
________________________________________
834. FR-016 — Classical Optimization
Priority: P0
The VQE execution shall use a classical optimizer to update circuit parameters.
Potential supported optimizers include:
COBYLA
SPSA
provided they are implemented in the final engine. 
________________________________________
835. FR-017 — Iteration Tracking
Priority: P0
The system shall record the energy obtained during optimization.
Example:
[
  {
    "evaluation": 1,
    "energy": -7.10
  },
  {
    "evaluation": 2,
    "energy": -7.42
  }
]
The values above are illustrative.
________________________________________
836. FR-018 — Convergence Detection
Priority: P0
The system shall determine whether the optimization converged according to its configured stopping criteria.
Possible outcomes:
CONVERGED
MAX_ITERATIONS_REACHED
FAILED
________________________________________
837. FR-019 — Ground-State Energy
Priority: P0
The system shall return the estimated ground-state energy from VQE.
Output:
Value
Unit
Convergence status
The project material identifies ground-state energy as a central output. 
________________________________________
838. FR-020 — Qubit Count
Priority: P0
The system shall report the number of qubits used by the mapped problem.
________________________________________
839. FR-021 — Iteration Count
Priority: P0
The system shall report:
Completed evaluations
Maximum evaluations
________________________________________
840. FR-022 — Reference Calculation
Priority: P1
The system should perform a classical reference calculation where applicable.
The source explicitly proposes an exact classical reference such as NumPyMinimumEigensolver. 
________________________________________
841. FR-023 — Reference Difference
Priority: P1
The system should calculate:
This is a validation metric.
It is not a battery-performance score.
________________________________________
842. FR-024 — Convergence Visualization
Priority: P0
The Results page shall display energy convergence.
Required axes:
X → Evaluation Count
Y → Energy
The source specifically identifies this visualization. 
________________________________________
843. FR-025 — Results Dashboard
Priority: P0
The dashboard shall display at minimum:
Ground-State Energy
Energy Unit
Qubit Count
Iteration Count
Convergence Status
Energy Convergence
These outputs are explicitly specified in the source. 
________________________________________
844. FR-026 — Scientific Interpretation
Priority: P0
The results interface shall explain what the calculated result represents.
The interpretation must distinguish:
Electronic-energy result
from:
Complete battery performance
________________________________________
845. FR-027 — Candidate Comparison
Priority: P1
The system shall allow completed candidate simulations to be compared.
Comparison can include:
Ground-state energy
Convergence
Iterations
Qubit count
Reference difference
________________________________________
846. FR-028 — Candidate Ranking
Priority: P2
If ranking is implemented, it must be based on clearly defined computational metrics.
The system shall not automatically label a candidate:
"Best Battery"
based solely on ground-state energy.
The source explicitly warns against treating a single energy value as a complete battery-performance metric. 
________________________________________
847. FR-029 — AI Explanation
Priority: P1
The system should provide an AI-assisted explanation of simulation results.
The AI may explain:
VQE
Hamiltonian
Jordan-Wigner
Convergence
Ground-state energy
Limitations
________________________________________
848. FR-030 — RAG Grounding
Priority: P1
Where RAG is implemented, the AI explanation should use retrieved scientific information as grounding context.
Architecture:
Question
 ↓
Retriever
 ↓
Scientific Knowledge
 ↓
Relevant Context
 ↓
LLM
 ↓
Answer
The source explicitly defines RAG as a grounding mechanism rather than the VQE engine. 
________________________________________
849. FR-031 — AI Source Attribution
Priority: P1
Where source retrieval is used, the interface should expose the supporting sources used for the explanation.
________________________________________
850. FR-032 — AI Scientific Boundary
Priority: P0
AI shall not claim:
"Candidate X is guaranteed to be a better battery."
unless such a conclusion is supported by an explicitly validated methodology.
________________________________________
851. FR-033 — Simulation Persistence
Priority: P0
Completed simulations shall remain retrievable by their simulation ID.
________________________________________
852. FR-034 — Simulation Reproducibility
Priority: P1
The system should retain enough configuration information to reproduce a simulation:
Candidate
Structure
Charge
Spin
Basis set
Ansatz
Optimizer
Iteration limit
Backend
Noise configuration
________________________________________
853. FR-035 — Error Reporting
Priority: P0
If a scientific stage fails, the system shall expose:
Failed stage
Error code
Human-readable explanation
Simulation ID
________________________________________
854. FR-036 — No Fake Results
Priority: P0
If a simulation fails or has not completed, the UI shall not display fabricated energy values, convergence charts, or success states.
This is especially important for a scientific application.
________________________________________
855. FR-037 — Simulation Progress
Priority: P0
The running page shall communicate the current processing stage.
Example:
✓ Chemistry
✓ Hamiltonian
✓ Mapping
● VQE
○ Results
________________________________________
856. FR-038 — No Physical Battery Claim
Priority: P0
The product shall describe itself as a computational screening/investigation platform.
It shall not claim to physically manufacture or test batteries.
The source explicitly establishes this boundary. 
________________________________________
857. FUNCTIONAL REQUIREMENTS SUMMARY
We now have:
FR-001 → Candidate retrieval
FR-002 → Candidate selection
FR-003 → Structure retrieval
FR-004 → Configuration
FR-005 → Validation
FR-006 → Simulation creation
FR-007 → Simulation lifecycle
FR-008 → Chemistry
FR-009 → Hamiltonian
FR-010 → Fermionic representation
FR-011 → Jordan-Wigner
FR-012 → Qubit Hamiltonian
FR-013 → Ansatz
FR-014 → VQE
FR-015 → Measurement
FR-016 → Optimization
FR-017 → Iteration tracking
FR-018 → Convergence
FR-019 → Ground-state energy
FR-020 → Qubit count
FR-021 → Iteration count
FR-022 → Reference calculation
FR-023 → Reference difference
FR-024 → Convergence visualization
FR-025 → Results
FR-026 → Scientific interpretation
FR-027 → Candidate comparison
FR-028 → Ranking constraints
FR-029 → AI explanation
FR-030 → RAG
FR-031 → Source attribution
FR-032 → AI boundaries
FR-033 → Persistence
FR-034 → Reproducibility
FR-035 → Error handling
FR-036 → No fake results
FR-037 → Progress
FR-038 → Physical-battery boundary
This becomes the formal functional baseline.
________________________________________
858. NON-FUNCTIONAL REQUIREMENTS
Now we define how well the system must work.
________________________________________
NFR-001 — Reliability
Priority: P0
A failed scientific calculation must not crash the entire web application.
Scientific Failure
       ↓
Simulation = FAILED
       ↓
Application remains operational
________________________________________
859. NFR-002 — Scientific Reproducibility
Priority: P0
A simulation must retain its configuration and input information.
At minimum:
Candidate
Structure
Ansatz
Optimizer
Iterations
Backend
Noise
________________________________________
860. NFR-003 — API Consistency
Priority: P0
All API responses shall use consistent JSON structures.
Errors shall follow the standard:
{
  "error": {
    "code": "...",
    "message": "...",
    "details": {}
  }
}
________________________________________
861. NFR-004 — Performance
Priority: P0
The frontend shall remain responsive while scientific computation runs.
The quantum computation must not block normal browser interaction.
________________________________________
862. NFR-005 — Asynchronous Scientific Execution
Priority: P0
Long-running simulation jobs should execute independently of the normal HTTP request lifecycle.
Conceptually:
POST /simulations
        ↓
202 Accepted
        ↓
Background scientific job
        ↓
Frontend polls status
________________________________________
863. NFR-006 — Scalability
Priority: P1
The architecture should permit multiple simulations to exist without coupling them together.
SIM-001
SIM-002
SIM-003
should be independent jobs.
________________________________________
864. NFR-007 — Maintainability
Priority: P0
Scientific logic must be separated into modular services.
Avoid one giant backend file containing:
API
database
PySCF
Qiskit
VQE
AI
________________________________________
865. NFR-008 — Security
Priority: P1
The system shall protect:
Credentials
API keys
Database credentials
LLM credentials
Quantum backend credentials
Secrets must never be hardcoded into frontend source code.
________________________________________
866. NFR-009 — Input Validation
Priority: P0
All user-provided configuration must be validated server-side.
Frontend validation alone is insufficient.
________________________________________
867. NFR-010 — Accessibility
Priority: P1
The frontend should provide:
Keyboard navigation
Readable contrast
Accessible labels
Visible focus states
Meaningful error messages
________________________________________
868. NFR-011 — Explainability
Priority: P0
A technically complex result must be understandable to a non-expert user.
Therefore the UI should provide two layers:
Simple explanation
        ↓
Technical details
________________________________________
869. NFR-012 — Scientific Transparency
Priority: P0
The system shall clearly distinguish:
Calculated
Estimated
Referenced
Proposed
Not yet validated
This is particularly important for the AI and candidate-ranking components.
________________________________________
870. NFR-013 — No Unsupported Claims
Priority: P0
The application shall not represent unsupported scientific assumptions as established facts.
________________________________________
871. NFR-014 — Observability
Priority: P1
Backend logs should identify:
Simulation ID
Stage
Start time
End time
Failure stage
Exception
________________________________________
872. NFR-015 — Auditability
Priority: P1
A researcher should be able to determine:
What candidate was used?
What configuration was used?
What result was obtained?
Which reference was used?
________________________________________
873. NFR-016 — Graceful Failure
Examples:
Invalid candidate
Missing structure
Chemistry failure
Mapping failure
VQE failure
Reference failure
AI failure
Each should have a controlled response.
________________________________________
874. NFR-017 — Browser Compatibility
The frontend should support modern desktop browsers.
Primary development target:
Chrome
Edge
Firefox
________________________________________
875. NFR-018 — Responsive UI
The application should remain usable on:
Desktop
Tablet
Mobile
Desktop remains the primary target for the scientific dashboard.
________________________________________
876. NFR-019 — Data Integrity
A completed simulation must not be saved as:
FAILED
or vice versa due to partial database updates.
________________________________________
877. NFR-020 — Versioning
The application should retain software/configuration version information where practical.
Example:
simulation_engine_version
This improves reproducibility.
________________________________________
878. SCIENTIFIC REQUIREMENTS
Now we lock the scientific constraints.
________________________________________
879. SCI-001 — Electronic Structure
The system shall formulate the selected molecular system as an electronic-structure problem.
________________________________________
880. SCI-002 — Electron Interactions
The model shall account for relevant electron-electron interactions in the electronic Hamiltonian rather than treating electrons as completely independent.
The source explicitly requires this. 
________________________________________
881. SCI-003 — Fermionic Representation
The electronic problem shall be represented using fermionic operators before qubit mapping.
________________________________________
882. SCI-004 — Jordan-Wigner
Jordan-Wigner shall be used as the baseline fermion-to-qubit mapping.
________________________________________
883. SCI-005 — Qubit Representation
The mapped problem shall be represented using qubit/Pauli operators suitable for quantum-circuit execution.
________________________________________
884. SCI-006 — Variational Ansatz
The VQE shall use a parameterized ansatz.
________________________________________
885. SCI-007 — VQE Objective
The optimization objective is:
with the optimizer attempting to minimize the estimated energy.
________________________________________
886. SCI-008 — Hybrid Optimization
The VQE workflow shall explicitly use:
Quantum
+
Classical
components.
________________________________________
887. SCI-009 — Ground-State Interpretation
Ground-state energy shall be described as the lowest-energy solution targeted by the modeled electronic calculation, not as a direct battery-performance score.
________________________________________
888. SCI-010 — Reference Validation
Where feasible, the VQE result should be compared with an appropriate classical reference.
________________________________________
889. SCI-011 — Noise
Noise simulation is an optional enhancement.
The baseline MVP should first establish an ideal simulation path.
________________________________________
890. SCI-012 — Hardware
Real quantum hardware is not required for the core MVP.
If hardware is later integrated, it must be clearly labeled as an actual hardware execution backend.
________________________________________
891. SCI-013 — Benchmark Scope
The MVP may use simple systems such as:
H₂
LiH
as computational proof-of-concept benchmarks.
The source explicitly supports this strategy. 
________________________________________
892. SCI-014 — Battery Interpretation
The project shall not infer complete battery performance from one ground-state energy.
Battery properties such as:
Capacity
Cycle life
Charging speed
Thermal behavior
Commercial viability
require additional analysis and/or experimentation.
The source explicitly makes this distinction. 
________________________________________
893. SCI-015 — Experimental Boundary
The software provides computational evidence for candidate screening.
Physical synthesis and experimental validation remain outside the software system.
________________________________________
894. AI / ML REQUIREMENTS
Now we define the AI boundary very carefully.
________________________________________
895. AI-001 — AI Is Not the VQE Engine
The AI system shall not perform the actual VQE calculation.
VQE
→ Scientific/Qiskit pipeline

AI
→ Explanation / knowledge assistance
________________________________________
896. AI-002 — AI Explanation
The AI can translate technical outputs into understandable language.
Example:
Technical:
Energy converged after 42 evaluations.

AI:
The optimizer progressively adjusted the circuit
parameters until additional iterations produced
little improvement in the calculated energy.
________________________________________
897. AI-003 — RAG
RAG may provide grounded scientific explanations using:
Scientific papers
Methodology documentation
Material information
Project documentation
The source identifies RAG as a grounding layer. 
________________________________________
898. AI-004 — No Hallucinated Scientific Results
AI must never invent:
Energy values
Qubit counts
Convergence
Experimental results
Material properties
References
If data isn't available:
"The simulation did not provide this information."
________________________________________
899. AI-005 — Simulation Context
AI explanations should receive structured simulation context.
Example:
{
  "candidate": "H2",
  "energy": -7.882,
  "unit": "Hartree",
  "converged": true,
  "iterations": 42,
  "qubits": 4
}
________________________________________
900. AI-006 — Scientific Disclaimer
AI should clearly distinguish:
Computed result
Scientific interpretation
Inference
Limitation
________________________________________
901. AI-007 — Candidate Recommendation
The AI may help summarize computational comparisons.
It must not present a definitive commercial battery recommendation from insufficient evidence.
________________________________________
902. DATA REQUIREMENTS
Now we lock the data pipeline.
________________________________________
903. DATA-001 — Candidate Data
Every candidate needs:
Candidate ID
Name
Formula
Description
Category
Source
Structure
________________________________________
904. DATA-002 — Molecular Structure
Minimum structure information:
Atoms
Coordinates
Charge
Spin
Basis set
________________________________________
905. DATA-003 — Structure Format
MVP:
XYZ
Potential future:
CIF
The source discusses both molecular-coordinate input and crystal-structure CIF representation. 
________________________________________
906. DATA-004 — Simulation Configuration
Store:
Candidate
Ansatz
Optimizer
Iteration limit
Backend
Noise
________________________________________
907. DATA-005 — Scientific Execution Data
Store enough metadata to understand the calculation:
Number of qubits
Number of evaluations
Convergence
Energy
Energy unit
Execution backend
________________________________________
908. DATA-006 — Convergence History
Store:
Evaluation number
Energy
Optional parameter vector
Timestamp
________________________________________
909. DATA-007 — Reference Data
Where applicable:
Reference method
Reference energy
Energy unit
Difference
________________________________________
910. DATA-008 — Provenance
Each candidate should identify where its scientific input originated.
Example:
source_type
source_name
source_reference
We should not fabricate provenance.
________________________________________
911. DATA-009 — Versioning
Where practical:
software version
simulation engine version
configuration version
should be associated with the result.
________________________________________
912. DATA-010 — No Fabricated Dataset
If we do not have a validated large battery-material dataset, we will not pretend that the MVP contains one.
The MVP can legitimately operate on a small benchmark candidate set.
________________________________________
913. DATA PIPELINE
The final data pipeline becomes:
Candidate Data
      ↓
Structure Validation
      ↓
Chemistry Driver
      ↓
Electronic Structure
      ↓
Hamiltonian
      ↓
Qubit Mapping
      ↓
VQE
      ↓
Iteration History
      ↓
Final Result
      ↓
Reference Comparison
      ↓
Database
      ↓
Frontend
      ↓
AI Explanation
________________________________________
914. DATA FLOW — COMPLETE
                   ┌──────────────┐
                   │  CANDIDATE   │
                   │    DATA      │
                   └──────┬───────┘
                          ↓
                   ┌──────────────┐
                   │  STRUCTURE   │
                   │ VALIDATION   │
                   └──────┬───────┘
                          ↓
                   ┌──────────────┐
                   │    PySCF     │
                   └──────┬───────┘
                          ↓
                   ┌──────────────┐
                   │ HAMILTONIAN  │
                   └──────┬───────┘
                          ↓
                   ┌──────────────┐
                   │ JORDAN-WIGNER│
                   └──────┬───────┘
                          ↓
                   ┌──────────────┐
                   │   QUBITS     │
                   └──────┬───────┘
                          ↓
                   ┌──────────────┐
                   │    ANSATZ    │
                   └──────┬───────┘
                          ↓
                   ┌──────────────┐
                   │     VQE      │
                   └──────┬───────┘
                          ↓
                   ┌──────────────┐
                   │   RESULTS    │
                   └──────┬───────┘
                          ↓
                   ┌──────────────┐
                   │  VALIDATION  │
                   └──────┬───────┘
                          ↓
                   ┌──────────────┐
                   │   DATABASE   │
                   └──────┬───────┘
                          ↓
                 ┌────────┴────────┐
                 ↓                 ↓
             DASHBOARD           AI
________________________________________
915. PHASE 17 SCOPE LOCK
At the end of this phase, the following are now locked requirements:
✓ Candidate workflow
✓ Simulation workflow
✓ Scientific pipeline
✓ VQE requirements
✓ Jordan-Wigner
✓ Chemistry requirements
✓ Results
✓ Reference validation
✓ Comparison
✓ AI/RAG boundary
✓ Data model requirements
✓ Non-functional requirements
✓ Scientific limitations
✓ MVP boundaries
And importantly:
We are NOT adding:
❌ Fake battery score
❌ Fake quantum hardware
❌ Fake large-scale dataset
❌ AI-controlled VQE
❌ RAG performing quantum computation
❌ "Quantum battery" physical claims
❌ Extra frontend pages
PHASE 18 — COMPLETE ENGINEERING SPECIFICATION
We now turn the locked requirements into the actual software blueprint.
I am keeping the architecture already established. This phase does not introduce a new product flow.
The implementation target remains:
React Frontend
      ↓
FastAPI
      ↓
Application Services
      ↓
Scientific Pipeline
      ↓
PySCF + Qiskit / Qiskit Nature
      ↓
PostgreSQL
And the seven-page frontend remains unchanged.
________________________________________
916. FINAL TECHNOLOGY STACK
Frontend
React
Vite
React Router
Axios / Fetch API
Charting library
CSS / Tailwind CSS
The exact styling library can remain an implementation choice, but the architecture must remain component-based.
________________________________________
Backend
Python
FastAPI
Pydantic
SQLAlchemy
PostgreSQL
________________________________________
Scientific Layer
PySCF
Qiskit
Qiskit Nature
The source explicitly identifies Python, Qiskit, Qiskit Nature, and PySCF as the main computational technologies. 
________________________________________
Optional AI Layer
LLM
Embedding model
Vector database / vector index
RAG pipeline
These remain secondary to the core scientific engine.
________________________________________
917. FINAL REPOSITORY STRUCTURE
The repository should be organized approximately as follows:
quantum-battery-screening/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── store/
│   │   ├── utils/
│   │   ├── types/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── scientific/
│   │   ├── repositories/
│   │   ├── workers/
│   │   └── main.py
│   │
│   ├── tests/
│   ├── requirements.txt
│   └── alembic/
│
├── data/
│   ├── candidates/
│   ├── structures/
│   └── knowledge/
│
├── docs/
│
├── .env.example
├── docker-compose.yml
└── README.md
________________________________________
918. WHY THIS STRUCTURE?
We separate four fundamentally different responsibilities.
API
↓
receives requests

SERVICES
↓
orchestrate application logic

SCIENTIFIC
↓
perform chemistry/quantum computation

REPOSITORIES
↓
read/write database
Therefore the FastAPI endpoint does not become a giant scientific script.
________________________________________
919. BACKEND ARCHITECTURE
                         FASTAPI
                            │
            ┌───────────────┼────────────────┐
            │               │                │
            ▼               ▼                ▼
       Candidates       Simulations       Results
            │               │                │
            └───────────────┼────────────────┘
                            ▼
                    APPLICATION SERVICES
                            │
             ┌──────────────┼──────────────┐
             │              │              │
             ▼              ▼              ▼
       CandidateService SimulationService ResultService
                            │
                            ▼
                    SCIENTIFIC PIPELINE
                            │
          ┌─────────────────┼──────────────────┐
          │                 │                  │
          ▼                 ▼                  ▼
      Chemistry          Quantum           Validation
          │                 │                  │
        PySCF             Qiskit            Reference
________________________________________
920. API ROUTER STRUCTURE
backend/app/api/
│
├── router.py
│
├── candidates.py
├── simulations.py
├── results.py
├── comparisons.py
└── ai.py
________________________________________
921. Main API Router
Conceptually:
api_router.include_router(
    candidates.router,
    prefix="/candidates"
)

api_router.include_router(
    simulations.router,
    prefix="/simulations"
)

api_router.include_router(
    results.router,
    prefix="/results"
)

api_router.include_router(
    comparisons.router,
    prefix="/comparisons"
)

api_router.include_router(
    ai.router,
    prefix="/ai"
)
The public prefix becomes:
/api/v1/...
________________________________________
922. CANDIDATE SERVICE
CandidateService
│
├── list_candidates()
├── get_candidate()
├── validate_candidate()
└── get_structure()
Its responsibility is candidate management, not VQE.
________________________________________
923. SIMULATION SERVICE
This is the central application service.
SimulationService
│
├── create_simulation()
├── get_simulation()
├── start_simulation()
├── update_status()
├── fail_simulation()
└── complete_simulation()
________________________________________
924. SCIENTIFIC PIPELINE
The scientific pipeline should be broken into explicit stages:
ScientificPipeline
│
├── prepare_problem()
├── build_electronic_structure()
├── build_hamiltonian()
├── map_to_qubits()
├── build_ansatz()
├── run_vqe()
├── run_reference()
├── validate()
└── build_result()
________________________________________
925. CHEMISTRY SERVICE
scientific/
└── chemistry/
    ├── driver.py
    ├── structure.py
    └── problem.py
Responsibility:
Structure
 ↓
Chemistry Driver
 ↓
Electronic Structure Problem
________________________________________
926. QUANTUM SERVICE
scientific/
└── quantum/
    ├── mapper.py
    ├── ansatz.py
    ├── estimator.py
    ├── optimizer.py
    ├── vqe.py
    └── backend.py
________________________________________
927. VALIDATION SERVICE
scientific/
└── validation/
    ├── reference.py
    ├── comparison.py
    └── metrics.py
This prevents validation logic from becoming mixed with VQE execution.
________________________________________
928. BACKGROUND EXECUTION
This is important.
A VQE simulation can take substantially longer than a normal API request.
Therefore:
POST /simulations
should not wait for the entire scientific calculation.
Instead:
POST
 ↓
Create database record
 ↓
Queue job
 ↓
Return simulation ID
Then:
Worker
 ↓
Scientific Pipeline
 ↓
Update database
________________________________________
929. JOB LIFECYCLE
User
 │
 │ POST /simulations
 ▼
FastAPI
 │
 ▼
Create SIM-001
 │
 ▼
QUEUED
 │
 ▼
Worker
 │
 ▼
Scientific Pipeline
 │
 ├── Chemistry
 ├── Hamiltonian
 ├── Mapping
 ├── VQE
 └── Validation
 │
 ▼
COMPLETED
________________________________________
930. MVP WORKER STRATEGY
We should not over-engineer this initially.
For the MVP, a simple background-task/job mechanism can be used.
If scaling becomes necessary later:
Celery
Redis
RQ
or another dedicated queue can be introduced.
This is an implementation decision, not a source-established requirement.
________________________________________
931. DATABASE LAYER
Use SQLAlchemy models:
models/
│
├── candidate.py
├── structure.py
├── simulation.py
├── iteration.py
├── result.py
├── reference.py
└── comparison.py
________________________________________
932. CANDIDATE MODEL
Conceptual schema:
Candidate
──────────────
id              UUID PK
name            VARCHAR
formula         VARCHAR
category        VARCHAR
description     TEXT
source          VARCHAR
structure_id    UUID FK
created_at      TIMESTAMP
updated_at      TIMESTAMP
________________________________________
933. STRUCTURE MODEL
MolecularStructure
────────────────────────
id                  UUID PK
candidate_id        UUID FK
format              VARCHAR
coordinates         TEXT
charge              INTEGER
spin                INTEGER
basis_set           VARCHAR
created_at          TIMESTAMP
________________________________________
934. SIMULATION MODEL
Simulation
────────────────────────
id                  UUID PK
candidate_id        UUID FK
status              VARCHAR
ansatz              VARCHAR
optimizer           VARCHAR
max_iterations      INTEGER
backend             VARCHAR
noise_enabled       BOOLEAN
created_at          TIMESTAMP
started_at          TIMESTAMP
completed_at        TIMESTAMP
error_message       TEXT
________________________________________
935. ITERATION MODEL
SimulationIteration
────────────────────────
id                  UUID PK
simulation_id       UUID FK
evaluation_count    INTEGER
energy              FLOAT
parameters          JSON
created_at          TIMESTAMP
________________________________________
936. RESULT MODEL
QuantumResult
────────────────────────
id                  UUID PK
simulation_id       UUID FK
ground_state_energy FLOAT
energy_unit         VARCHAR
qubit_count         INTEGER
iteration_count     INTEGER
converged           BOOLEAN
backend              VARCHAR
created_at          TIMESTAMP
________________________________________
937. REFERENCE MODEL
ReferenceResult
────────────────────────
id                  UUID PK
simulation_id       UUID FK
method              VARCHAR
energy              FLOAT
energy_unit         VARCHAR
created_at          TIMESTAMP
________________________________________
938. COMPARISON MODEL
Comparison
────────────────────────
id                  UUID PK
simulation_id       UUID FK
reference_difference FLOAT
relative_difference  FLOAT
created_at           TIMESTAMP
For multiple-candidate comparisons, a separate comparison relationship can be added later.
________________________________________
939. DATABASE RELATIONSHIP
Candidate
    │
    └────── Structure
    │
    └──────< Simulation
                 │
                 ├──────< Iteration
                 │
                 ├──────── Result
                 │
                 ├──────── Reference
                 │
                 └──────── Comparison
________________________________________
940. DATABASE CONSTRAINTS
Important constraints:
Candidate
name NOT NULL
formula NOT NULL
Simulation
candidate_id NOT NULL
status NOT NULL
ansatz NOT NULL
optimizer NOT NULL
Result
simulation_id UNIQUE
A simulation should have at most one final result.
________________________________________
941. INDEXES
At minimum:
Simulation(candidate_id)
Simulation(status)
Simulation(created_at)

Iteration(simulation_id)
This makes simulation retrieval and status queries efficient.
________________________________________
942. API CONTRACT — COMPLETE
Now we lock the endpoint list.
GET    /api/v1/candidates
GET    /api/v1/candidates/{candidate_id}

POST   /api/v1/simulations
GET    /api/v1/simulations/{simulation_id}

GET    /api/v1/simulations/{simulation_id}/results

POST   /api/v1/comparisons

POST   /api/v1/ai/explain
This is the MVP API surface.
________________________________________
943. GET /candidates
Response:
{
  "items": [
    {
      "id": "cand_h2",
      "name": "Hydrogen Molecule",
      "formula": "H2",
      "category": "benchmark",
      "simulation_supported": true
    }
  ],
  "total": 1
}
________________________________________
944. GET /candidates/{id}
Response:
{
  "id": "cand_h2",
  "name": "Hydrogen Molecule",
  "formula": "H2",
  "category": "benchmark",
  "description": "Small molecular benchmark system",
  "structure": {
    "format": "XYZ",
    "charge": 0,
    "spin": 0,
    "basis_set": "..."
  }
}
________________________________________
945. POST /simulations
Request:
{
  "candidate_id": "cand_h2",
  "ansatz": "EfficientSU2",
  "optimizer": "COBYLA",
  "max_iterations": 100,
  "backend": "simulator",
  "noise_enabled": false
}
Response:
202 Accepted
{
  "simulation_id": "sim_001",
  "status": "QUEUED"
}
________________________________________
946. GET /simulations/{id}
During execution:
{
  "id": "sim_001",
  "status": "VQE_RUNNING",
  "current_stage": "VQE optimization",
  "progress": 42,
  "iteration": 42,
  "max_iterations": 100
}
________________________________________
947. Completed Simulation
{
  "id": "sim_001",
  "status": "COMPLETED",
  "current_stage": "Finished",
  "progress": 100
}
________________________________________
948. Failed Simulation
{
  "id": "sim_001",
  "status": "FAILED",
  "current_stage": "Hamiltonian generation",
  "error": {
    "code": "CHEMISTRY_EXECUTION_FAILED",
    "message": "..."
  }
}
________________________________________
949. Results Endpoint
GET /api/v1/simulations/{id}/results
Response:
{
  "simulation_id": "sim_001",

  "candidate": {
    "id": "cand_h2",
    "name": "Hydrogen Molecule",
    "formula": "H2"
  },

  "configuration": {
    "ansatz": "EfficientSU2",
    "optimizer": "COBYLA",
    "max_iterations": 100,
    "backend": "simulator",
    "noise_enabled": false
  },

  "result": {
    "ground_state_energy": -7.882,
    "energy_unit": "Hartree",
    "qubit_count": 4,
    "iteration_count": 42,
    "converged": true
  },

  "convergence": [
    {
      "evaluation": 1,
      "energy": -7.10
    }
  ],

  "reference": {
    "method": "NumPyMinimumEigensolver",
    "energy": -7.881,
    "unit": "Hartree"
  },

  "comparison": {
    "absolute_difference": 0.001
  }
}
Values are illustrative.
________________________________________
950. Comparison API
Request:
{
  "simulation_ids": [
    "sim_001",
    "sim_002"
  ]
}
Response:
{
  "comparison_id": "cmp_001",
  "items": [
    {
      "candidate": "H2",
      "energy": -7.882,
      "converged": true,
      "iterations": 42,
      "qubits": 4
    },
    {
      "candidate": "LiH",
      "energy": -7.9,
      "converged": true,
      "iterations": 51,
      "qubits": 6
    }
  ]
}
The frontend decides how to visualize this.
________________________________________
951. AI API
Request:
{
  "simulation_id": "sim_001",
  "question": "What does the convergence result mean?"
}
The backend constructs AI context from the actual simulation.
Simulation Result
+
Scientific Knowledge
+
Question
        ↓
RAG
        ↓
LLM
________________________________________
952. AI RESPONSE
{
  "answer": "The VQE energy stabilized after...",
  "sources": [
    {
      "title": "Reference document",
      "reference": "..."
    }
  ]
}
If no source-backed answer is available:
The available information is insufficient to answer this reliably.
________________________________________
953. PYDANTIC SCHEMAS
We should create:
schemas/
│
├── candidate.py
├── structure.py
├── simulation.py
├── result.py
├── comparison.py
└── ai.py
________________________________________
954. SimulationCreateRequest
Conceptually:
class SimulationCreateRequest(BaseModel):
    candidate_id: UUID
    ansatz: str
    optimizer: str
    max_iterations: int
    backend: str
    noise_enabled: bool
Validation occurs here and again where necessary in the service layer.
________________________________________
955. Scientific Pipeline Interface
The application layer should call something like:
result = scientific_pipeline.run(
    candidate=candidate,
    configuration=config
)
It should return a structured object:
ScientificResult(
    energy=...,
    energy_unit=...,
    qubit_count=...,
    iterations=...,
    converged=...,
    convergence_history=...,
    reference=...
)
________________________________________
956. Chemistry Interface
problem = chemistry_driver.build_problem(
    structure=structure
)
Output:
ElectronicStructureProblem
________________________________________
957. Mapping Interface
qubit_hamiltonian = mapper.map(
    fermionic_hamiltonian
)
________________________________________
958. VQE Interface
result = vqe_runner.run(
    hamiltonian=qubit_hamiltonian,
    ansatz=ansatz,
    optimizer=optimizer,
    max_iterations=max_iterations
)
________________________________________
959. Reference Interface
reference = reference_solver.run(
    hamiltonian=qubit_hamiltonian
)
________________________________________
960. Validation Interface
comparison = validator.compare(
    vqe_result=result,
    reference=reference
)
________________________________________
961. FRONTEND ARCHITECTURE
Now we connect the exact seven pages to React.
frontend/src/
│
├── pages/
│   ├── MaterialSelection.jsx
│   ├── SimulationConfiguration.jsx
│   ├── RunningSimulation.jsx
│   ├── QuantumProcessing.jsx
│   ├── Results.jsx
│   ├── CandidateComparison.jsx
│   └── AIExplanation.jsx
│
├── components/
├── services/
├── hooks/
├── store/
└── types/
________________________________________
962. ROUTES
The routes should map directly to the seven-page product.
/materials
/configure
/simulation/:id/running
/simulation/:id/quantum
/simulation/:id/results
/compare
/simulation/:id/ai
________________________________________
963. Route Protection
Some routes require a valid simulation ID.
For example:
/simulation/abc/results
must verify that abc exists.
If not:
Simulation not found.
________________________________________
964. FRONTEND STATE
Global state should minimally contain:
selectedCandidate
simulationId
simulationStatus
simulationProgress
simulationResult
comparisonData
________________________________________
965. Candidate Selection State
selectedCandidate = {
    id,
    name,
    formula
}
________________________________________
966. Configuration State
simulationConfig = {
    ansatz,
    optimizer,
    maxIterations,
    backend,
    noiseEnabled
}
________________________________________
967. Simulation State
simulation = {
    id,
    status,
    currentStage,
    progress,
    iteration
}
________________________________________
968. Result State
result = {
    energy,
    energyUnit,
    qubitCount,
    iterationCount,
    converged,
    convergence,
    reference,
    comparison
}
________________________________________
969. API SERVICE
Instead of calling the backend everywhere:
fetch(...)
create:
services/api.js
with:
getCandidates()
getCandidate(id)
createSimulation(config)
getSimulation(id)
getSimulationResults(id)
createComparison(ids)
explainSimulation(id, question)
________________________________________
970. POLLING
While simulation is running:
GET /simulations/{id}
is periodically called.
Example logic:
if status != COMPLETED
    continue polling

if status == COMPLETED
    navigate to results

if status == FAILED
    show failure
Polling frequency should be chosen to avoid unnecessary API traffic.
________________________________________
971. FRONTEND ERROR HANDLING
Every API call should map backend errors to user-friendly messages.
Example:
Backend:
CHEMISTRY_EXECUTION_FAILED

Frontend:
"Chemistry processing could not be completed
for this structure."
The raw stack trace should never be shown to the user.
________________________________________
972. COMPONENT RESPONSIBILITIES
CandidateCard
Displays:
Name
Formula
Category
Status
Select button
SimulationConfig
Displays:
Optimizer
Ansatz
Iterations
Backend
Noise
PipelineTracker
Displays:
Current scientific stage
Completed stages
Remaining stages
MetricCard
Displays:
Energy
Qubits
Iterations
Convergence
ConvergenceChart
Displays:
Energy vs Evaluation Count
________________________________________
973. QUANTUM VISUALIZATION
The Quantum Processing page should show the computational transformation:
Molecular System
      ↓
Fermionic Representation
      ↓
Jordan-Wigner
      ↓
Qubit Hamiltonian
      ↓
Parameterized Circuit
      ↓
VQE
This is more valuable than a random animated "quantum" background.
________________________________________
974. FRONTEND → BACKEND FLOW
Complete:
PAGE 1
   │
   │ GET candidates
   ▼
FastAPI
   │
   ▼
Candidate list
   │
   ▼
PAGE 2
   │
   │ POST simulation
   ▼
FastAPI
   │
   ▼
Simulation ID
   │
   ▼
PAGE 3
   │
   │ GET status
   ▼
FastAPI
   │
   ▼
Scientific Worker
   │
   ▼
Database
   │
   ▼
PAGE 4
   │
   ▼
PAGE 5
   │
   ├──────────► PAGE 6
   │
   └──────────► PAGE 7
________________________________________
975. SECURITY ARCHITECTURE
For the MVP:
Frontend
   ↓ HTTPS
FastAPI
   ↓
PostgreSQL
Secrets:
.env
Never:
React source
Git repository
README
________________________________________
976. AI SECURITY
AI requests should never blindly expose:
database credentials
system prompts
API keys
internal stack traces
Only the required scientific context should be provided to the model.
________________________________________
977. INPUT SANITIZATION
Inputs such as:
candidate_id
optimizer
ansatz
iterations
question
must be validated.
The backend should reject unsupported values rather than passing arbitrary values into the scientific engine.
________________________________________
978. SCIENTIFIC EXECUTION SAFETY
The backend should enforce:
Maximum iterations
Allowed candidates
Allowed ansätze
Allowed optimizers
Allowed backend
This prevents users from accidentally launching an extremely expensive computation.
________________________________________
979. LOGGING
Each simulation should generate structured logs:
SIM-001
[INFO] Simulation created
[INFO] Chemistry started
[INFO] Hamiltonian generated
[INFO] Mapping completed
[INFO] VQE started
[INFO] VQE converged
[INFO] Reference completed
[INFO] Results saved
________________________________________
980. ERROR LOGGING
Example:
SIM-001
[ERROR]
Stage: VQE
Code: VQE_EXECUTION_FAILED
Message: ...
The frontend receives a sanitized version.
________________________________________
981. DEPLOYMENT ARCHITECTURE
Recommended conceptual deployment:
                    INTERNET
                       │
                       ▼
                FRONTEND HOST
                       │
                       ▼
                  FASTAPI API
                       │
          ┌────────────┼────────────┐
          ▼            ▼            ▼
      PostgreSQL     Worker     AI Service
                         │
                         ▼
                 Scientific Engine
                    PySCF/Qiskit
________________________________________
982. DEVELOPMENT ENVIRONMENT
Local:
Frontend
localhost:5173

Backend
localhost:8000

PostgreSQL
localhost:5432
________________________________________
983. Environment Variables
Example:
DATABASE_URL=
SECRET_KEY=
AI_API_KEY=
VECTOR_DB_URL=
Only variables actually needed should be defined.
________________________________________
984. .env.example
The repository should include:
DATABASE_URL=postgresql://...
SECRET_KEY=change-me
AI_API_KEY=
but never the real credentials.
________________________________________
985. DOCKER STRATEGY
For reproducibility, we can provide:
docker-compose.yml
with:
frontend
backend
postgres
For the scientific environment, the backend image contains:
PySCF
Qiskit
Qiskit Nature
________________________________________
986. DEPLOYMENT PRIORITY
For the hackathon:
1. Local development
2. Local end-to-end demo
3. Cloud deployment
Do not spend the majority of development time on deployment before the scientific pipeline works.
________________________________________
987. MVP ENGINEERING SCOPE
The MVP must have:
✓ React frontend
✓ Seven pages
✓ FastAPI
✓ Candidate API
✓ Simulation API
✓ PostgreSQL
✓ PySCF
✓ Qiskit/Qiskit Nature
✓ Jordan-Wigner
✓ Ansatz
✓ VQE
✓ Convergence history
✓ Results
✓ Reference comparison
________________________________________
988. P1 ENGINEERING SCOPE
After the core works:
✓ Candidate comparison
✓ Noise simulation
✓ AI explanation
✓ RAG
✓ Better visualizations
✓ Simulation persistence/history improvements
________________________________________
989. P2 / FUTURE
○ Large material datasets
○ More advanced quantum chemistry
○ More sophisticated material-property calculations
○ Hardware execution
○ Large-scale candidate screening
○ Advanced ML candidate generation
These should not block the MVP.
________________________________________
990. ENGINEERING BOUNDARY
The single most important engineering boundary is:
FRONTEND
      ↓
API
      ↓
APPLICATION SERVICE
      ↓
SCIENTIFIC PIPELINE
      ↓
RESULT
Never:
Frontend
   ↓
Direct PySCF
and never:
AI
 ↓
Direct VQE
________________________________________
991. FINAL ENGINEERING ARCHITECTURE
                         USER
                          │
                          ▼
                 ┌────────────────┐
                 │ REACT FRONTEND │
                 └───────┬────────┘
                         │
                       REST
                         │
                         ▼
                 ┌────────────────┐
                 │    FASTAPI     │
                 └───────┬────────┘
                         │
                 ┌───────┴────────┐
                 │ APPLICATION     │
                 │ SERVICES        │
                 └───────┬────────┘
                         │
        ┌────────────────┼─────────────────┐
        │                │                 │
        ▼                ▼                 ▼
   PostgreSQL      Scientific Engine     AI/RAG
                         │
                  ┌──────┴───────┐
                  │              │
                PySCF          Qiskit
                  │              │
                  └──────┬───────┘
                         ▼
                        VQE
                         │
                         ▼
                      RESULTS
                         │
                         ▼
                    PostgreSQL
                         │
                         ▼
                      API
                         │
                         ▼
                     FRONTEND
________________________________________
992. PHASE 18 COMPLETE
We have now specified the engineering implementation down to:
✓ Repository structure
✓ Technology stack
✓ Backend modules
✓ Scientific modules
✓ Database models
✓ Relationships
✓ API endpoints
✓ Request schemas
✓ Response schemas
✓ Job lifecycle
✓ Frontend routes
✓ Frontend state
✓ Components
✓ Polling
✓ Error handling
✓ Security
✓ Logging
✓ Deployment
✓ MVP/P1/P2 boundaries
Most importantly, we have not changed the product flow.
PHASE 19 — VALIDATION, TESTING, ACCEPTANCE & IMPLEMENTATION ROADMAP
This is the final PRD phase.
After this phase, we will consider the PRD locked and move to implementation rather than continuing to redesign the product.
The architecture remains exactly as established:
Material Selection
        ↓
Simulation Configuration
        ↓
Running Simulation
        ↓
Quantum Processing
        ↓
Results
        ↓
Candidate Comparison
        ↓
AI Explanation
And the scientific pipeline remains:
Molecular Structure
        ↓
PySCF / Chemistry
        ↓
Electronic Hamiltonian
        ↓
Fermionic Representation
        ↓
Jordan-Wigner Mapping
        ↓
Qubit Hamiltonian
        ↓
Ansatz
        ↓
VQE
        ↓
Measurement
        ↓
Classical Optimization
        ↓
Convergence
        ↓
Ground-State Energy
        ↓
Reference Validation
________________________________________
993. TESTING STRATEGY
The project needs five levels of testing.
Level 1 → Unit Testing
Level 2 → API Testing
Level 3 → Scientific Testing
Level 4 → Integration Testing
Level 5 → End-to-End Testing
We should not consider the project complete simply because the frontend loads.
________________________________________
994. LEVEL 1 — UNIT TESTING
Unit tests verify individual components independently.
Backend
Test:
CandidateService
SimulationService
ResultService
ValidationService
Scientific layer
Test:
Structure parser
Hamiltonian generation
Jordan-Wigner mapping
Ansatz construction
VQE configuration
Convergence detection
Reference calculation
Frontend
Test:
CandidateCard
SimulationConfig
PipelineTracker
MetricCard
ConvergenceChart
ComparisonTable
AIChat
________________________________________
995. UNIT TEST — CANDIDATE
Test
Given:
A valid H₂ candidate

When:
CandidateService.get_candidate()

Then:
Correct candidate information is returned.
Failure
Unknown candidate ID
→ CandidateNotFound
________________________________________
996. UNIT TEST — CONFIGURATION
Given:
Optimizer = COBYLA
Ansatz = EfficientSU2
Iterations = 100
Backend = simulator
Expected:
Validation = PASS
Invalid:
Iterations = -10
Expected:
Validation = FAIL
________________________________________
997. UNIT TEST — JORDAN-WIGNER
Input:
Valid fermionic operator
Expected:
Valid qubit operator
The test should verify that the mapper executes successfully and produces the expected representation type.
________________________________________
998. UNIT TEST — CONVERGENCE
Given a synthetic energy sequence:
E1
E2
E3
...
where the change becomes smaller than the configured tolerance:
|E(n) - E(n-1)| < tolerance
Expected:
converged = true
________________________________________
999. UNIT TEST — REFERENCE DIFFERENCE
Given:
VQE = -7.882
Reference = -7.881
Expected:
absolute_difference = 0.001
Again, these numbers are test examples, not project results.
________________________________________
1000. LEVEL 2 — API TESTING
Every API endpoint should be tested independently.
Endpoint	Test
GET /candidates	Returns candidates
GET /candidates/{id}	Returns candidate
POST /simulations	Creates simulation
GET /simulations/{id}	Returns status
GET /simulations/{id}/results	Returns result
POST /comparisons	Compares simulations
POST /ai/explain	Returns grounded explanation
________________________________________
1001. API SUCCESS TEST
Example:
POST /api/v1/simulations
with valid configuration.
Expected:
202 Accepted
and:
{
  "simulation_id": "...",
  "status": "QUEUED"
}
________________________________________
1002. API VALIDATION TEST
Send:
{
  "candidate_id": "invalid",
  "optimizer": "INVALID",
  "ansatz": "INVALID",
  "max_iterations": -1
}
Expected:
400 / 422
depending on the validation layer.
No scientific computation should start.
________________________________________
1003. API NOT-FOUND TEST
Request:
GET /api/v1/simulations/nonexistent
Expected:
404 Not Found
________________________________________
1004. API FAILURE TEST
If the scientific worker fails:
GET /simulations/{id}
must return:
{
  "status": "FAILED",
  "current_stage": "...",
  "error": {
    "code": "...",
    "message": "..."
  }
}
________________________________________
1005. LEVEL 3 — SCIENTIFIC VALIDATION
This is the most important testing category.
The project should not merely demonstrate that code runs.
We need to demonstrate that the scientific pipeline produces internally consistent results.
________________________________________
1006. SCIENTIFIC VALIDATION PRINCIPLE
For a small benchmark:
Classical Reference
        ↕
VQE Result
We evaluate:
The source explicitly identifies reference comparison as a useful validation mechanism. 
________________________________________
1007. SCIENTIFIC TEST — H₂
H₂ should be one of the baseline proof-of-concept systems.
Test:
H₂
 ↓
Electronic structure
 ↓
Hamiltonian
 ↓
Jordan-Wigner
 ↓
Qubit Hamiltonian
 ↓
VQE
Then compare with the appropriate classical reference.
The source explicitly identifies H₂ as an appropriate small benchmark. 
________________________________________
1008. SCIENTIFIC TEST — LiH
LiH can serve as a second benchmark if the computational environment supports it within acceptable runtime.
Purpose:
H₂
→ simplest benchmark

LiH
→ more complex demonstration
This gives the demo greater depth without requiring an enormous material dataset.
________________________________________
1009. SCIENTIFIC VALIDATION CHECKLIST
For each benchmark:
□ Structure valid
□ Chemistry calculation succeeds
□ Hamiltonian generated
□ Fermionic representation generated
□ Jordan-Wigner succeeds
□ Qubit Hamiltonian generated
□ Ansatz constructed
□ VQE executes
□ Optimization history captured
□ Convergence detected
□ Ground-state energy returned
□ Reference calculated
□ Difference calculated
□ Result stored
□ Result visualized
________________________________________
1010. SCIENTIFIC REPRODUCIBILITY TEST
Run the same configuration twice:
Candidate
Ansatz
Optimizer
Iterations
Backend
Noise
Then compare:
Energy
Convergence
Iteration history
If stochastic components are used, document expected variation rather than pretending the results must be numerically identical.
________________________________________
1011. SCIENTIFIC ERROR TEST
Intentionally provide invalid input:
Missing coordinates
Invalid charge
Unsupported basis set
Unsupported candidate
Expected:
Controlled failure
Not:
Application crash
________________________________________
1012. LEVEL 4 — INTEGRATION TESTING
Integration verifies that separate components work together.
________________________________________
Integration Test 1
Frontend
 ↓
GET /candidates
 ↓
FastAPI
 ↓
PostgreSQL
 ↓
Frontend
Expected:
Candidate cards appear.
________________________________________
1013. Integration Test 2
Frontend
 ↓
POST /simulations
 ↓
FastAPI
 ↓
Database
 ↓
Worker
Expected:
Simulation appears as:
QUEUED
then:
RUNNING
________________________________________
1014. Integration Test 3
Worker
 ↓
Scientific Engine
 ↓
Result
 ↓
PostgreSQL
 ↓
Results API
 ↓
Frontend
Expected:
Results page displays the actual stored result.
________________________________________
1015. Integration Test 4 — AI
Results
 ↓
AI question
 ↓
Backend
 ↓
Simulation context
 ↓
RAG
 ↓
LLM
 ↓
Response
 ↓
Frontend
The AI must use the actual simulation context.
________________________________________
1016. LEVEL 5 — END-TO-END TEST
This is the most important final test.
The entire application should be tested exactly as a user would use it.
________________________________________
1017. E2E TEST — COMPLETE FLOW
Step 1
Open:
Material Selection
Expected:
Candidates visible
________________________________________
Step 2
Select:
H₂
Expected:
Candidate highlighted
Continue enabled
________________________________________
Step 3
Continue.
Expected:
Simulation Configuration
________________________________________
Step 4
Configure:
Optimizer
Ansatz
Iterations
Simulator
Noise
________________________________________
Step 5
Click:
Run Simulation
Expected:
Simulation ID created
________________________________________
Step 6
Running page appears.
Expected:
Candidate Loaded
✓
Chemistry
✓
Hamiltonian
✓
Mapping
✓
VQE
●
________________________________________
Step 7
Quantum Processing page.
Expected:
Fermionic representation
Jordan-Wigner
Qubit Hamiltonian
Ansatz
VQE loop
________________________________________
Step 8
Results page.
Expected:
Ground-State Energy
Qubits
Iterations
Convergence
Energy graph
Reference
________________________________________
Step 9
Comparison.
Expected:
Candidate comparison works when enough completed simulations exist.
________________________________________
Step 10
AI explanation.
Expected:
AI explains the actual simulation result without inventing values.
________________________________________
1018. PERFORMANCE EVALUATION
We should measure—not simply claim—performance.
Key metrics:
API response time
Simulation startup time
Scientific execution time
Database query time
Frontend initial load
Chart rendering time
AI response time
________________________________________
1019. SCIENTIFIC RUNTIME
Scientific execution is inherently dependent on:
Molecule size
Basis set
Number of qubits
Ansatz
Optimizer
Iteration count
Hardware
Therefore we should not promise a universal runtime in the PRD.
Instead:
Runtime shall be measured for supported benchmark configurations.
________________________________________
1020. FRONTEND PERFORMANCE
Target:
Initial page load
→ responsive

Simulation running
→ UI remains interactive

Chart rendering
→ no visible freezing
________________________________________
1021. ACCEPTANCE CRITERIA
Now we convert the requirements into pass/fail criteria.
________________________________________
AC-001 — Candidate Selection
PASS if:
•	candidate list loads; 
•	candidate can be selected; 
•	selected state is visible; 
•	user can continue. 
________________________________________
AC-002 — Configuration
PASS if:
•	valid configuration is accepted; 
•	invalid configuration is rejected; 
•	configuration is persisted with simulation. 
________________________________________
AC-003 — Simulation
PASS if:
•	clicking Run creates a unique simulation; 
•	simulation receives a status; 
•	background execution begins. 
________________________________________
AC-004 — Scientific Pipeline
PASS if:
Chemistry
→ Hamiltonian
→ Mapping
→ VQE
executes without manual intervention for the supported benchmark.
________________________________________
AC-005 — VQE
PASS if:
•	VQE executes; 
•	iteration history is generated; 
•	energy is returned; 
•	convergence status is available. 
________________________________________
AC-006 — Results
PASS if:
Results page displays:
Energy
Qubits
Iterations
Convergence
Chart
________________________________________
AC-007 — Validation
PASS if:
A supported benchmark can be compared with a reference calculation where implemented.
________________________________________
AC-008 — Comparison
PASS if:
Two completed simulations can be compared using defined metrics.
________________________________________
AC-009 — AI
PASS if:
AI can explain a completed simulation using the actual result context.
________________________________________
AC-010 — Failure Handling
PASS if:
A failed scientific computation:
does not crash the application
and displays:
failed stage
error message
recovery path
________________________________________
1022. MVP DEFINITION
This is where we become strict.
The MVP is not everything in the vision.
The MVP is:
Candidate Selection
        ↓
Configuration
        ↓
Simulation
        ↓
PySCF
        ↓
Hamiltonian
        ↓
Jordan-Wigner
        ↓
Qubit Hamiltonian
        ↓
Ansatz
        ↓
VQE
        ↓
Results
        ↓
Reference Comparison
        ↓
Dashboard
________________________________________
1023. MVP FRONTEND
Exactly:
1. Material Selection
2. Simulation Configuration
3. Running Simulation
4. Quantum Processing
5. Results
6. Candidate Comparison
7. AI Explanation
No additional pages.
________________________________________
1024. MVP SCIENTIFIC CANDIDATES
Baseline:
H₂
Then:
LiH
if computationally practical.
This gives us a reliable scientific demonstration before expanding to larger candidate systems.
________________________________________
1025. MVP AI
AI should initially do only:
Explain results
Explain VQE
Explain quantum chemistry pipeline
Explain limitations
Answer grounded questions
It does not generate or control the quantum computation.
________________________________________
1026. EXPLICITLY OUT OF MVP
❌ Large-scale material discovery
❌ Autonomous material generation
❌ Guaranteed battery-performance prediction
❌ Physical battery testing
❌ Commercial battery ranking
❌ Large quantum hardware deployment
❌ Fully autonomous AI research agent
These may be future directions.
________________________________________
1027. PROJECT RISKS
Now we identify what can actually go wrong.
________________________________________
RISK 1 — Quantum Chemistry Runtime
Probability: Medium
Impact: High
Large calculations can become expensive.
Mitigation
Start with:
H₂
↓
LiH
↓
Larger systems only if practical
________________________________________
1028. RISK 2 — Library Compatibility
Probability: Medium
Impact: High
PySCF/Qiskit/Qiskit Nature APIs may change.
Mitigation
Pin versions
Use virtual environment
Document versions
Create scientific integration tests
________________________________________
1029. RISK 3 — VQE Convergence
Probability: Medium
Impact: High
Some configurations may fail to converge.
Mitigation
Benchmark known systems
Use appropriate ansatz
Configure optimizer
Set iteration limits
Show honest convergence status
________________________________________
1030. RISK 4 — AI Hallucination
Probability: Medium
Impact: High
AI may generate scientifically incorrect explanations.
Mitigation
RAG
Structured simulation context
Source attribution
Strict prompts
Scientific disclaimers
No fabricated values
________________________________________
1031. RISK 5 — Overclaiming
Probability: High
Impact: High
The biggest product risk is claiming:
"We found the best battery material."
when the computation does not justify that conclusion.
Mitigation
Always frame the system as:
Quantum-assisted computational screening
rather than:
Automated battery discovery oracle
________________________________________
1032. RISK 6 — Scope Explosion
Probability: Very High
Impact: High
Trying to simultaneously implement:
Quantum
AI
RAG
ML
Large datasets
Hardware
3D
Cloud
could prevent completion.
Mitigation
The architecture is now locked.
Build:
Scientific MVP
        ↓
Dashboard
        ↓
Validation
        ↓
AI
        ↓
Enhancements
________________________________________
1033. RISK 7 — Fake Visualization
Probability: Medium
Impact: High
A visually impressive dashboard could accidentally display animations that don't correspond to actual computation.
Mitigation
Every scientific visualization must be generated from actual simulation data.
________________________________________
1034. RISK 8 — Insufficient Validation
Probability: Medium
Impact: High
A VQE result without reference comparison is difficult to demonstrate convincingly.
Mitigation
Use small benchmark systems with classical reference calculations.
________________________________________
1035. RISK 9 — Hardware Availability
Probability: Medium
Impact: Medium
Real quantum hardware may have queue limits, noise, or access restrictions.
Mitigation
Simulator is the MVP backend.
Hardware is an optional extension.
________________________________________
1036. RISK 10 — Dataset Limitations
Probability: High
Impact: Medium
We may not have a sufficiently rich battery-material dataset.
Mitigation
Do not pretend we do.
Build the MVP around validated benchmark systems and make the candidate architecture extensible.
________________________________________
1037. IMPLEMENTATION ROADMAP
Now we turn the PRD into an actual build sequence.
________________________________________
1038. MILESTONE 1 — FOUNDATION
Goal
Get the application skeleton working.
Build:
Repository
Frontend
Backend
PostgreSQL
Environment configuration
Basic API
Basic routing
Database migrations
Deliverable:
React ↔ FastAPI ↔ PostgreSQL
working locally.
________________________________________
1039. MILESTONE 2 — CANDIDATE SYSTEM
Build:
Candidate model
Structure model
Candidate API
Material Selection page
Candidate selection
Deliverable:
Select H₂
→ Continue
→ Configuration
________________________________________
1040. MILESTONE 3 — SIMULATION CONFIGURATION
Build:
Simulation model
Configuration schema
Validation
POST /simulations
Simulation lifecycle
Deliverable:
Configure
→ Run
→ Simulation ID
________________________________________
1041. MILESTONE 4 — CHEMISTRY ENGINE
This is the first major scientific milestone.
Build:
Structure parser
PySCF driver
Electronic structure
Hamiltonian
Deliverable:
H₂
→ valid electronic Hamiltonian
________________________________________
1042. MILESTONE 5 — QUANTUM PIPELINE
Build:
Fermionic representation
Jordan-Wigner
Qubit Hamiltonian
Ansatz
VQE
Deliverable:
H₂
→ VQE
→ energy
________________________________________
1043. MILESTONE 6 — VALIDATION
Build:
Reference calculation
Energy difference
Convergence history
Deliverable:
VQE result
+
Reference result
+
Difference
________________________________________
1044. MILESTONE 7 — RUNNING PAGE
Connect:
Worker
+
Simulation status
+
Frontend polling
Deliverable:
Live pipeline visualization.
________________________________________
1045. MILESTONE 8 — QUANTUM PROCESSING PAGE
Build:
Hamiltonian visualization
Jordan-Wigner representation
Qubit information
Ansatz
VQE loop
Deliverable:
Judge can understand what the quantum system actually did.
________________________________________
1046. MILESTONE 9 — RESULTS PAGE
Build:
Metric cards
Energy chart
Reference comparison
Scientific interpretation
Deliverable:
Complete scientific result dashboard.
________________________________________
1047. MILESTONE 10 — COMPARISON
Build:
Multiple simulations
Comparison API
Comparison table
Comparison chart
Deliverable:
Candidate A
vs
Candidate B
________________________________________
1048. MILESTONE 11 — AI/RAG
Only after the core scientific pipeline works.
Build:
Simulation context builder
Knowledge retrieval
LLM integration
Source attribution
AI interface
Deliverable:
Grounded scientific explanation.
________________________________________
1049. MILESTONE 12 — HARDENING
Final:
Testing
Error handling
Logging
Performance
Security
UI polish
Documentation
Deployment
________________________________________
1050. RECOMMENDED BUILD ORDER
This is the exact order I recommend:
1. Repository
        ↓
2. Database
        ↓
3. Backend skeleton
        ↓
4. Frontend shell
        ↓
5. Candidate API
        ↓
6. Material page
        ↓
7. Configuration page
        ↓
8. Simulation API
        ↓
9. PySCF
        ↓
10. Hamiltonian
        ↓
11. Jordan-Wigner
        ↓
12. VQE
        ↓
13. Reference
        ↓
14. Worker/status
        ↓
15. Running page
        ↓
16. Quantum page
        ↓
17. Results page
        ↓
18. Comparison
        ↓
19. AI/RAG
        ↓
20. Testing
        ↓
21. Deployment
________________________________________
1051. DEVELOPMENT PRINCIPLE
There is one important rule:
Never build the UI around a scientific feature that hasn't been validated in Python first.
For example:
Wrong:

Design beautiful VQE page
        ↓
Later discover VQE doesn't work
Instead:
Python VQE
        ↓
Validate
        ↓
Expose API
        ↓
Build UI
This will save enormous amounts of time.
________________________________________
1052. SCIENTIFIC-FIRST DEVELOPMENT
The actual development dependency graph is:
PySCF
 ↓
Hamiltonian
 ↓
Jordan-Wigner
 ↓
Qubit Hamiltonian
 ↓
VQE
 ↓
Reference
 ↓
API
 ↓
Frontend
The visual frontend can be developed in parallel, but the scientific pipeline must be validated before final integration.
________________________________________
1053. DEMO STRATEGY
The final demo should tell one coherent story.
________________________________________
Demo — 0:00–0:30
Problem
Explain:
Battery material discovery is computationally expensive and requires understanding electronic structure.
________________________________________
Demo — 0:30–1:00
Material Selection
Select:
H₂
Explain that this is a benchmark used to demonstrate the computational pipeline.
________________________________________
Demo — 1:00–1:30
Configuration
Show:
Ansatz
Optimizer
Iterations
Simulator
________________________________________
Demo — 1:30–2:00
Running Simulation
Show:
Chemistry
 ↓
Hamiltonian
 ↓
Mapping
 ↓
VQE
________________________________________
Demo — 2:00–2:45
Quantum Processing
Explain:
Fermions
 ↓
Jordan-Wigner
 ↓
Qubits
 ↓
Parameterized circuit
________________________________________
Demo — 2:45–3:30
Results
Show:
Ground-State Energy
Convergence
Iterations
Qubits
Reference Difference
________________________________________
Demo — 3:30–4:00
Comparison
Show two computational candidates if available.
________________________________________
Demo — 4:00–4:30
AI
Ask:
"What does this result actually mean, and what can we conclude from it?"
AI explains the result and its limitations.
________________________________________
1054. DEMO'S MOST IMPORTANT LINE
The final explanation should be:
We are not claiming that quantum computing has built or physically tested a battery. We use quantum-assisted electronic-structure calculations to investigate candidate molecular systems and provide computational evidence that can support future material research.
This keeps the project scientifically defensible.
________________________________________
1055. FINAL PRD ACCEPTANCE CHECKLIST
Before we declare the PRD complete:
PRODUCT
□ Problem defined
□ Objective defined
□ Scope defined
□ User flow locked

FRONTEND
□ Seven pages defined
□ Navigation defined
□ States defined
□ Components defined

BACKEND
□ Architecture defined
□ Services defined
□ API defined
□ Worker defined

DATABASE
□ Tables defined
□ Relationships defined
□ Constraints defined

SCIENCE
□ Chemistry defined
□ Hamiltonian defined
□ Jordan-Wigner defined
□ Ansatz defined
□ VQE defined
□ Reference validation defined

AI
□ AI role defined
□ RAG role defined
□ Grounding defined
□ AI limitations defined

TESTING
□ Unit tests
□ API tests
□ Scientific tests
□ Integration tests
□ E2E tests

SECURITY
□ Secrets
□ Validation
□ Error handling
□ Logging

DELIVERY
□ MVP defined
□ Risks defined
□ Milestones defined
□ Demo flow defined
________________________________________
1056. FINAL PROJECT DEFINITION
After all three final phases, our project can now be defined in one precise statement:
A quantum-assisted computational platform for investigating candidate molecular systems through electronic-structure modeling and VQE, providing transparent quantum-processing visualization, validated computational results, candidate comparison, and grounded AI-assisted scientific explanation.
________________________________________
1057. WHAT WE ARE ACTUALLY BUILDING
                  QUANTUM-ASSISTED
               MATERIAL INVESTIGATION
                         │
                         ▼
              ┌─────────────────────┐
              │ Candidate Selection │
              └──────────┬──────────┘
                         ▼
              ┌─────────────────────┐
              │ Simulation Config   │
              └──────────┬──────────┘
                         ▼
              ┌─────────────────────┐
              │ Chemistry / PySCF   │
              └──────────┬──────────┘
                         ▼
              ┌─────────────────────┐
              │ Hamiltonian         │
              └──────────┬──────────┘
                         ▼
              ┌─────────────────────┐
              │ Jordan-Wigner       │
              └──────────┬──────────┘
                         ▼
              ┌─────────────────────┐
              │ Qubit Hamiltonian   │
              └──────────┬──────────┘
                         ▼
              ┌─────────────────────┐
              │ Ansatz + VQE        │
              └──────────┬──────────┘
                         ▼
              ┌─────────────────────┐
              │ Validated Results   │
              └──────────┬──────────┘
                         ▼
              ┌─────────────────────┐
              │ Candidate Comparison│
              └──────────┬──────────┘
                         ▼
              ┌─────────────────────┐
              │ AI / RAG Explanation│
              └─────────────────────┘

