export type Branch = {name:string; area:string; icon:string; description:string; topics:string[]}
export const branches:Branch[] = [
{name:'Mechanical Engineering',area:'Core engineering',icon:'⚙️',description:'Design, analyse and manufacture machines, mechanisms and energy systems.',topics:['Mechanics','Thermodynamics','Fluid dynamics','Manufacturing']},
{name:'Civil & Structural',area:'Built environment',icon:'🏗️',description:'Shape resilient infrastructure, buildings, transport and water systems.',topics:['Structural analysis','Geotechnics','Concrete','Transportation']},
{name:'Electrical Engineering',area:'Electrification',icon:'⚡',description:'Understand power, machines, grids, control and energy conversion.',topics:['Circuit theory','Power systems','Electrical machines','Renewables']},
{name:'Electronics & Communication',area:'Digital systems',icon:'📡',description:'Build the circuits, devices and networks connecting the digital world.',topics:['Semiconductors','Signal processing','Embedded systems','Communication']},
{name:'Computer Science',area:'Computing',icon:'⌘',description:'Explore computation, algorithms, software, data and intelligent systems.',topics:['Algorithms','AI & ML','Computer systems','Cybersecurity']},
{name:'Chemical Engineering',area:'Process industries',icon:'⚗️',description:'Transform matter and energy through safe, efficient industrial processes.',topics:['Transport phenomena','Reaction engineering','Separations','Process design']},
{name:'Aerospace Engineering',area:'Advanced mobility',icon:'🚀',description:'Design aircraft, spacecraft, propulsion and flight systems.',topics:['Aerodynamics','Propulsion','Orbital mechanics','Flight control']},
{name:'Biomedical Engineering',area:'Human systems',icon:'🧬',description:'Connect engineering with medicine, biology and human health technologies.',topics:['Biomechanics','Medical imaging','Biomaterials','Bioinstrumentation']},
{name:'Materials Science',area:'Matter & making',icon:'💎',description:'Discover how structure, processing and properties shape materials.',topics:['Metallurgy','Polymers','Ceramics','Nanomaterials']},
{name:'Environmental Engineering',area:'Planetary systems',icon:'🌱',description:'Develop technologies for water, air, waste and ecological resilience.',topics:['Water treatment','Air quality','Circular systems','Life-cycle analysis']},
{name:'Agricultural Engineering',area:'Food systems',icon:'🌾',description:'Engineer productive, precise and sustainable agricultural systems.',topics:['Farm machinery','Irrigation','Post-harvest','Precision agriculture']},
{name:'Energy & Nuclear',area:'Future energy',icon:'☀️',description:'Study energy conversion, storage, nuclear systems and emerging technologies.',topics:['Energy storage','Nuclear systems','Fusion','Hydrogen']}
]
export const principles = [
{title:'Newton’s laws of motion',field:'Mechanics',equation:'F = ma',note:'Relates net force, mass and acceleration in an inertial frame.'},
{title:'Conservation of energy',field:'Physics',equation:'E_total = constant',note:'Energy changes form; system boundaries and losses matter.'},
{title:'First law of thermodynamics',field:'Thermal sciences',equation:'ΔU = Q − W',note:'Energy balance for a closed system under the stated sign convention.'},
{title:'Ohm’s law',field:'Electrical',equation:'V = IR',note:'A linear constitutive relation for ohmic elements under suitable conditions.'},
{title:'Fourier transform',field:'Signals & systems',equation:'X(f) = ∫ x(t)e⁻²πift dt',note:'Represents a signal in terms of its frequency components.'},
{title:'Bernoulli equation',field:'Fluid mechanics',equation:'p + ½ρv² + ρgh = constant',note:'An ideal-flow energy relation along a streamline under assumptions.'}
]
export const institutions = [
{name:'MIT OpenCourseWare',kind:'Open learning',url:'https://ocw.mit.edu/',detail:'Course materials from a broad range of MIT subjects.'},
{name:'Stanford Engineering Everywhere',kind:'Lectures & courses',url:'https://see.stanford.edu/',detail:'Selected Stanford engineering courses and lecture materials.'},
{name:'NPTEL',kind:'India · Courses',url:'https://nptel.ac.in/',detail:'Online courses from IITs and IISc.'},
{name:'IIT Bombay Virtual Labs',kind:'Virtual laboratories',url:'https://iitb.vlabs.co.in/',detail:'Remote and simulation-based laboratory experiences.'},
{name:'IISc Bengaluru',kind:'Research institution',url:'https://iisc.ac.in/',detail:'Research, education and academic programmes.'},
{name:'ETH Zürich',kind:'Research & education',url:'https://ethz.ch/en.html',detail:'Science, technology and engineering research.'}
]
export const cases = [
{title:'Electric vehicle',tag:'Mobility',description:'A systems-level study of batteries, power electronics, motors, control, materials, thermal management and charging infrastructure.',links:['Electrochemistry','Circuit theory','Thermodynamics','Control systems','Life-cycle analysis']},
{title:'Suspension bridge',tag:'Infrastructure',description:'Connect structural mechanics with materials, wind engineering, geotechnics, corrosion science and public infrastructure economics.',links:['Statics','Elasticity','Fluid dynamics','Geotechnics','Materials durability']},
{title:'MRI scanner',tag:'Biomedical',description:'Explore magnetism, radio-frequency systems, signal processing, superconducting materials and medical imaging.',links:['Electromagnetism','RF engineering','Fourier analysis','Cryogenics','Human physiology']},
{title:'Semiconductor chip',tag:'Computing',description:'Trace the path from quantum physics and materials processing to lithography, circuits, architecture and software.',links:['Quantum physics','Solid-state materials','Electronics','Computer architecture','Manufacturing']}
]