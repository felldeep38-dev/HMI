
import React, { useState, useEffect } from 'react';
import { 
  Play, Square, LogOut, Hand, RefreshCw, 
  Home, User, TriangleAlert, Settings, Wrench, Info,
  ArrowRight
} from 'lucide-react';

// Interfaces for type safety
interface Diagnostic {
  id: number;
  name: string;
  status: boolean;
  type?: 'estop' | 'door' | 'mag';
  detail?: string;
}

interface TrayData {
  id: string;
  status: string;
  amount: number;
  action: 'Keep' | 'Clear';
}

interface TrayInputs {
  b2: number;
  b1: number;
  a2: number;
  a1: number;
}

interface LedProps {
  active: boolean;
  size?: string;
  color?: 'green' | 'red';
}

const LED: React.FC<LedProps> = ({ active, size = 'w-4 h-4', color = 'green' }) => (
  <div
    className={`rounded-full border border-gray-600 shadow-sm ${size} ${
      active
        ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]'
        : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]' 
    } ${!active && color === 'red' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]' : ''}`}
  ></div>
);

const MachineDiagramSVG = () => (
  <svg viewBox="0 0 800 350" className="w-full h-full bg-gray-100" preserveAspectRatio="none">
    {/* Definitions for gradients/patterns */}
    <defs>
      <pattern id="diagonalHatch" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="10" style={{stroke: '#e5e7eb', strokeWidth: 1}} />
      </pattern>
      <linearGradient id="metalGradient" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0%" stopColor="#d1d5db" />
        <stop offset="50%" stopColor="#f3f4f6" />
        <stop offset="100%" stopColor="#d1d5db" />
      </linearGradient>
      <linearGradient id="windowGradient" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="#e5e7eb" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.6" />
      </linearGradient>
    </defs>

    {/* Main Frame Background */}
    <rect x="0" y="0" width="800" height="350" fill="url(#metalGradient)" />
    
    {/* -- SECTION 1: Output Side (Left) -- */}
    <g transform="translate(10, 10)">
      <rect x="0" y="0" width="200" height="330" fill="#f9fafb" stroke="#6b7280" strokeWidth="2" />
      {/* Window */}
      <path d="M20,40 L180,40 L180,200 L120,250 L20,250 Z" fill="url(#windowGradient)" stroke="#9ca3af" strokeWidth="2" />
      {/* Internal Mech */}
      <rect x="40" y="150" width="100" height="10" fill="#4b5563" />
      <rect x="50" y="130" width="20" height="40" fill="#9ca3af" />
      <rect x="130" y="130" width="20" height="40" fill="#9ca3af" />
    </g>

    {/* -- SECTION 2: Sorter B (Column 1) -- */}
    <g transform="translate(210, 10)">
      <rect x="0" y="0" width="100" height="330" fill="#e5e7eb" stroke="#4b5563" strokeWidth="2" />
      {/* Vertical Track */}
      <rect x="30" y="20" width="40" height="200" fill="#374151" />
      <rect x="35" y="25" width="30" height="190" fill="#1f2937" />
      {/* Carriage */}
      <rect x="25" y="60" width="50" height="40" fill="#d1d5db" stroke="#4b5563" />
      {/* Blue Bin */}
      <rect x="15" y="260" width="70" height="60" fill="#3b82f6" opacity="0.8" stroke="#2563eb" strokeWidth="2" />
      <path d="M15,260 L85,260 L85,270 L15,270 Z" fill="#60a5fa" />
    </g>

    {/* -- SECTION 3: Middle (E-Stop 3) -- */}
    <g transform="translate(310, 10)">
      <rect x="0" y="0" width="180" height="330" fill="#f9fafb" stroke="#6b7280" strokeWidth="2" />
      {/* Window with V cut */}
      <path d="M20,40 L160,40 L160,200 L90,250 L20,200 Z" fill="url(#windowGradient)" stroke="#9ca3af" strokeWidth="2" />
      {/* Internal Mech */}
      <rect x="60" y="100" width="60" height="80" fill="none" stroke="#d1d5db" strokeWidth="2" />
      <circle cx="90" cy="140" r="20" fill="#e5e7eb" stroke="#9ca3af" />
    </g>

    {/* -- SECTION 4: Sorter A (Column 2) -- */}
    <g transform="translate(490, 10)">
      <rect x="0" y="0" width="100" height="330" fill="#e5e7eb" stroke="#4b5563" strokeWidth="2" />
      {/* Vertical Track */}
      <rect x="30" y="20" width="40" height="200" fill="#374151" />
      <rect x="35" y="25" width="30" height="190" fill="#1f2937" />
      {/* Carriage */}
      <rect x="25" y="60" width="50" height="40" fill="#d1d5db" stroke="#4b5563" />
      {/* Blue Bin */}
      <rect x="15" y="260" width="70" height="60" fill="#3b82f6" opacity="0.8" stroke="#2563eb" strokeWidth="2" />
      <path d="M15,260 L85,260 L85,270 L15,270 Z" fill="#60a5fa" />
    </g>

    {/* -- SECTION 5: Input Side (Right) -- */}
    <g transform="translate(590, 10)">
      <rect x="0" y="0" width="200" height="330" fill="#f9fafb" stroke="#6b7280" strokeWidth="2" />
      {/* Window */}
      <path d="M20,40 L180,40 L180,250 L80,250 L20,200 Z" fill="url(#windowGradient)" stroke="#9ca3af" strokeWidth="2" />
      {/* Internal Mech */}
      <rect x="40" y="180" width="120" height="20" fill="#e5e7eb" stroke="#9ca3af" />
      <rect x="140" y="160" width="20" height="20" fill="#4b5563" />
    </g>

    {/* Floor Line */}
    <line x1="0" y1="340" x2="800" y2="340" stroke="#374151" strokeWidth="4" />
    
    {/* Hinges/Handles */}
    <rect x="190" y="150" width="4" height="20" fill="#1f2937" /> {/* Door 1 Handle */}
    <rect x="470" y="150" width="4" height="20" fill="#1f2937" /> {/* Door Middle Handle */}
    <rect x="770" y="150" width="4" height="20" fill="#1f2937" /> {/* Door Right Handle */}

  </svg>
);

const IndustrialHMI: React.FC = () => {
  // State for the machine
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [mode, setMode] = useState<'Auto' | 'Manual'>('Auto');
  const [status, setStatus] = useState<'Running' | 'Stopped' | 'Error'>('Running');
  const [speed, setSpeed] = useState<number>(101);
  const [count, setCount] = useState<number>(69746);
  const [target] = useState<number>(69310);

  // Input states (Timers)
  const [trayTimers, setTrayTimers] = useState<TrayInputs>({
    b2: 2,
    b1: 0,
    a2: 0,
    a1: 0,
  });

  // Tray Data Table State
  const [trayData, setTrayData] = useState<{ [key: string]: TrayData }>({
    b2: { id: '2029', status: 'Seeking/Loading', amount: 0, action: 'Keep' },
    b1: { id: '2188', status: 'Filling', amount: 36, action: 'Keep' },
    a2: { id: '2177', status: 'Filling', amount: 216, action: 'Keep' },
    a1: { id: '1488', status: 'No Action', amount: 0, action: 'Keep' },
  });

  // Diagnostics state
  const [diagnostics, setDiagnostics] = useState<Diagnostic[]>([
    { id: 1, name: 'E-Stop 1 Control Cabinet', status: true, type: 'estop', detail: 'OK' },
    { id: 2, name: 'E-Stop 2 Machine Frame', status: true, type: 'estop', detail: 'OK' },
    { id: 3, name: 'E-Stop 3 Mobile Panel', status: true, type: 'estop', detail: 'OK' },
    { id: 4, name: 'E-Stop External', status: true, type: 'estop', detail: 'OK' },
    { id: 5, name: 'Magnetic Switches Summary', status: true, type: 'mag', detail: 'OK' },
    { id: 6, name: 'Door Lock 1 (right)', status: true, type: 'door', detail: 'closed, locked' },
    { id: 7, name: 'Door Lock 2 (middle)', status: true, type: 'door', detail: 'closed, locked' },
    { id: 8, name: 'Door Lock 3 (left)', status: true, type: 'door', detail: 'closed, locked' },
  ]);

  // Clock effect
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Production simulation effect
  useEffect(() => {
    if (status === 'Running' && diagnostics.every((d) => d.status)) {
      const interval = setInterval(() => {
        setCount((c) => c + 1);
        setSpeed(100 + Math.floor(Math.random() * 3));
        
        // Simulate amount filling
        setTrayData(prev => ({
          ...prev,
          b1: { ...prev.b1, amount: prev.b1.amount < 500 ? prev.b1.amount + 2 : prev.b1.amount },
          a2: { ...prev.a2, amount: prev.a2.amount < 500 ? prev.a2.amount + 5 : prev.a2.amount }
        }));

      }, 1000);
      return () => clearInterval(interval);
    }
  }, [status, diagnostics]);

  // Handle Diagnostic Toggle
  const toggleDiagnostic = (id: number) => {
    const newDiags = diagnostics.map((d) => {
      if (d.id === id) return { ...d, status: !d.status };
      return d;
    });
    setDiagnostics(newDiags);

    // If any estop goes false, stop machine
    if (newDiags.some((d) => !d.status && d.type === 'estop')) {
      setStatus('Error');
    } else if (status === 'Error' && newDiags.every(d => d.type !== 'estop' || d.status)) {
      setStatus('Stopped');
    }
  };

  const handleStart = () => {
    if (diagnostics.every((d) => d.status)) {
      setStatus('Running');
    }
  };

  const handleStop = () => {
    setStatus('Stopped');
    setSpeed(0);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US') + ' ' + date.toLocaleTimeString('en-US');
  };

  const keys: (keyof TrayInputs)[] = ['b2', 'b1', 'a2', 'a1'];

  return (
    <div className="min-h-screen bg-gray-900 p-2 font-sans select-none overflow-hidden flex flex-col items-center justify-center">
      {/* HMI Main Frame */}
      <div className="w-full max-w-[1280px] bg-gray-200 border-4 border-gray-500 shadow-2xl flex flex-col h-[850px] relative">
        
        {/* --- HEADER --- */}
        <div className="h-16 bg-gray-100 border-b-2 border-gray-400 flex items-center px-1 space-x-2 shrink-0">
          {/* Maintenance Block */}
          <div className="flex flex-col space-y-0.5 w-28">
            <button className="bg-gray-100 border border-gray-400 text-xs px-2 py-0.5 shadow hover:bg-gray-200 text-gray-700">
              Maintenance
            </button>
            <button className="bg-gray-100 border border-gray-400 text-xs px-2 py-0.5 shadow font-bold text-gray-800">
              MTN
            </button>
          </div>

          {/* Info Text */}
          <div className="flex flex-col justify-center px-2 text-xs text-gray-600 leading-tight w-40">
            <h1 className="text-blue-600 font-bold text-base">Home</h1>
            <div className="flex justify-between"><span>Production line:</span> <span>2</span></div>
            <div className="flex justify-between"><span>Sorter:</span> <span>4</span></div>
          </div>

          {/* Tool Buttons */}
          <div className="flex space-x-2">
            <button className="h-12 w-28 bg-cyan-300 border-2 border-cyan-500 shadow-md flex items-center justify-center text-gray-800 font-medium active:translate-y-0.5 text-sm">
              Tool 7
            </button>
            <button className="h-12 w-28 bg-cyan-300 border-2 border-cyan-500 shadow-md flex items-center justify-center text-gray-800 font-medium active:translate-y-0.5 text-sm">
              Tool 8
            </button>
          </div>

          <div className="flex-1"></div>

          {/* Right Header Controls */}
          <div className="flex flex-col space-y-1 w-64">
            <div className="bg-white border border-gray-400 px-2 py-0.5 text-center text-sm font-mono shadow-inner text-gray-700">
              {formatDate(currentTime)}
            </div>
            <div className="flex space-x-1">
              <div className="bg-white border border-gray-400 flex-1 flex items-center justify-center text-xs text-gray-600">
                Automatic
              </div>
              <button className="flex-1 bg-lime-500 border border-lime-600 text-gray-900 font-bold text-sm py-0.5 shadow active:bg-lime-600">
                Execute
              </button>
            </div>
          </div>
        </div>

        {/* --- MAIN BODY --- */}
        <div className="flex flex-1 overflow-hidden">
          
          {/* LEFT COLUMN: Machine Diagram + Data Table */}
          <div className="flex-[3] flex flex-col border-r-2 border-gray-400 bg-gray-200 p-2 relative min-w-0">
             
             {/* Machine Labels */}
             <div className="flex justify-between px-16 text-gray-600 font-bold text-lg mb-1">
                <span>B2 - Sorter - B1</span>
                <span>A2 - Sorter - A1</span>
             </div>

             {/* DIAGRAM CONTAINER */}
             <div className="flex-grow relative border-2 border-gray-500 bg-white mb-2 shadow-inner overflow-hidden">
                {/* Replaced CSS drawing with Detailed SVG */}
                <div className="absolute inset-0">
                   <MachineDiagramSVG />
                </div>

                {/* --- OVERLAYS --- */}
                
                {/* Top Status Lights */}
                <div className="absolute top-2 left-2 flex flex-col items-center"><span className="text-[10px] font-bold text-gray-500">OK</span><LED active={diagnostics.every(d => d.type !== 'estop' || d.status)} size="w-5 h-5" /></div>
                <div className="absolute top-2 right-2 flex flex-col items-center"><span className="text-[10px] font-bold text-gray-500">OK</span><LED active={diagnostics.every(d => d.type !== 'estop' || d.status)} size="w-5 h-5" /></div>

                {/* Yellow Labels - Adjusted positions for new layout */}
                <div className="absolute top-6 left-[20%] bg-yellow-300 border border-yellow-500 px-2 py-0.5 text-[10px] font-bold shadow-sm">Portal B</div>
                <div className="absolute top-6 right-[20%] bg-yellow-300 border border-yellow-500 px-2 py-0.5 text-[10px] font-bold shadow-sm">Portal A</div>
                
                <div className="absolute top-24 left-1 bg-yellow-300 border border-yellow-500 px-1 py-0.5 text-[10px] font-bold shadow-sm">Output Side</div>
                <div className="absolute top-24 right-1 bg-yellow-300 border border-yellow-500 px-1 py-0.5 text-[10px] font-bold shadow-sm">Input Side</div>

                {/* E-Stop Labels & Lines */}
                <div className="absolute top-36 left-1 bg-yellow-300 border border-yellow-500 px-1 py-0.5 text-[10px] font-bold shadow-sm">E-Stop 2</div>
                <div className="absolute top-40 left-16 w-12 h-[1px] bg-black rotate-12"></div>

                <div className="absolute top-28 left-[45%] bg-yellow-300 border border-yellow-500 px-1 py-0.5 text-[10px] font-bold shadow-sm">E-Stop 3</div>
                <div className="absolute top-36 left-[48%] w-8 h-[1px] bg-black -rotate-45"></div>

                {/* Door Locks */}
                <div className="absolute bottom-32 left-1 bg-yellow-300 border border-yellow-500 px-1 py-0.5 text-[10px] font-bold shadow-sm">Door Lock 3</div>
                <div className="absolute bottom-28 left-8"><LED active={diagnostics.find(d => d.id === 8)?.status ?? true} size="w-3 h-3" /></div>
                
                <div className="absolute bottom-40 left-[42%] bg-yellow-300 border border-yellow-500 px-1 py-0.5 text-[10px] font-bold shadow-sm">Door Lock 2</div>
                
                <div className="absolute bottom-40 right-[15%] bg-yellow-300 border border-yellow-500 px-1 py-0.5 text-[10px] font-bold shadow-sm">Door Lock 1</div>
                <div className="absolute bottom-32 right-[12%] text-center">
                    <span className="text-[10px] font-bold block text-gray-600">OK</span>
                    <span className="text-[10px] block text-gray-500">tray input</span>
                </div>

                {/* Arrows */}
                <div className="absolute bottom-10 left-10 flex items-center space-x-1 text-gray-700">
                    <ArrowRight className="rotate-180" size={24} />
                    <span className="text-[10px] font-bold">tray output</span>
                </div>
                <div className="absolute bottom-10 right-10 flex items-center space-x-1 text-gray-700">
                    <ArrowRight className="rotate-180" size={24} />
                    <span className="text-[10px] font-bold">tray input</span>
                </div>

                {/* Tray Timers Overlay (Inputs on top of diagram bottom) */}
                <div className="absolute bottom-2 w-full flex justify-around px-4">
                  {keys.map((key) => (
                    <div key={key} className="flex flex-col items-center bg-white/80 p-1 rounded">
                      <label className="text-[10px] font-bold text-gray-600 leading-none">Tray inbound</label>
                      <div className="flex items-center">
                        <input 
                          type="number" 
                          value={trayTimers[key]} 
                          onChange={(e) => setTrayTimers({...trayTimers, [key]: parseInt(e.target.value)||0})}
                          className="w-12 h-6 border border-gray-400 text-center text-sm font-mono"
                        />
                        <span className="text-[10px] ml-1 text-gray-500">sec</span>
                      </div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase">{key}</span>
                    </div>
                  ))}
                </div>
             </div>

             {/* DATA TABLE */}
             <div className="w-full bg-gray-200 grid grid-cols-[100px_1fr_1fr_1fr_1fr] gap-px border border-gray-400 text-sm">
                {/* Row Headers */}
                <div className="contents">
                   {/* Header Row (Empty corner + Columns) -> Implicit in structure above but let's just do rows */}
                   
                   {/* Row 1: Tray ID */}
                   <div className="bg-gray-300 p-1 flex items-center text-gray-600 font-bold pl-2">Tray ID</div>
                   {keys.map(k => (
                     <div key={k} className="bg-gray-200 p-1 flex justify-center">
                       <input value={trayData[k].id} readOnly className="w-full text-center border border-gray-400 bg-white px-1 py-0.5 shadow-sm" />
                     </div>
                   ))}

                   {/* Row 2: Tray Status */}
                   <div className="bg-gray-300 p-1 flex items-center text-gray-600 font-bold pl-2">Tray Status</div>
                   {keys.map(k => (
                     <div key={k} className="bg-gray-200 p-1 flex justify-center">
                       <div className="w-full text-center border border-gray-400 bg-white px-1 py-0.5 text-xs flex items-center justify-center shadow-sm">
                         {trayData[k].status}
                       </div>
                     </div>
                   ))}

                   {/* Row 3: Amount of cans */}
                   <div className="bg-gray-300 p-1 flex items-center text-gray-600 font-bold pl-2">Amount of cans</div>
                   {keys.map(k => (
                     <div key={k} className="bg-gray-200 p-1 flex justify-center">
                       <input value={trayData[k].amount} readOnly className="w-full text-center border border-gray-400 bg-white px-1 py-0.5 shadow-sm" />
                     </div>
                   ))}

                   {/* Row 4: Clear slots */}
                   <div className="bg-gray-300 p-1 flex items-center text-gray-600 font-bold pl-2">Clear slots</div>
                   {keys.map(k => (
                     <div key={k} className="bg-gray-200 p-1 flex justify-center">
                       <div className="flex border border-gray-400 rounded-sm overflow-hidden shadow-sm h-6">
                          <button className="bg-gray-400 w-6 flex items-center justify-center hover:bg-gray-500 border-r border-gray-500">|||</button>
                          <div className="bg-white px-2 flex items-center text-xs w-14 justify-center">Keep</div>
                       </div>
                     </div>
                   ))}
                </div>
             </div>

          </div>

          {/* MIDDLE COLUMN: Status & Secondary Controls */}
          <div className="w-64 flex flex-col border-r-2 border-gray-400 bg-gray-200 p-2">
              
              {/* Gauge Panel */}
              <div className="bg-white border border-gray-400 p-2 flex flex-col items-center mb-2 shadow-sm">
                 <div className="w-full flex justify-between text-[10px] text-gray-500 mb-1">
                    <span>Line 2</span>
                    <span>Sorter 4</span>
                 </div>
                 
                 {/* Gauge Graphic */}
                 <div className="relative w-40 h-40 flex items-center justify-center mb-2">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                       <circle cx="100" cy="100" r="85" fill="none" stroke="#e5e7eb" strokeWidth="18" />
                       <circle cx="100" cy="100" r="85" fill="none" stroke="#10b981" strokeWidth="18" strokeDasharray="534" strokeDashoffset={status === 'Running' ? "0" : "534"} className="transition-all duration-1000 ease-out" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                       <span className={`text-4xl font-bold ${status === 'Error' ? 'text-red-600' : 'text-emerald-700'}`}>
                         {status === 'Running' ? speed : 0}
                       </span>
                    </div>
                 </div>

                 <div className="text-xl font-mono text-emerald-700 font-bold mb-1">
                   {count}/{target}
                 </div>
                 
                 <div className={`w-full py-1 text-center font-bold text-sm ${
                    status === 'Running' ? 'bg-emerald-100 text-emerald-800' : 
                    status === 'Error' ? 'bg-red-100 text-red-800' : 
                    'bg-gray-100 text-gray-600'
                 }`}>
                   {status}
                 </div>
              </div>

              {/* A/B Counters */}
              <div className="mb-4 space-y-1 px-2">
                 <div className="flex items-center justify-end">
                    <div className="border border-gray-400 bg-white px-2 py-0.5 text-sm font-mono w-20 text-center">34883</div>
                    <span className="ml-2 text-xs font-bold text-gray-600 w-10">A Side</span>
                 </div>
                 <div className="flex items-center justify-end">
                    <div className="border border-gray-400 bg-white px-2 py-0.5 text-sm font-mono w-20 text-center">34863</div>
                    <span className="ml-2 text-xs font-bold text-gray-600 w-10">B Side</span>
                 </div>
              </div>

              {/* Lift / Lock Controls List */}
              <div className="flex-1 space-y-1 mb-2">
                 {['Tray Lift/Lock-A1', 'Tray Lift/Lock-A2', 'Tray Lift/Lock-B1', 'Tray Lift/Lock-B2'].map((label, idx) => (
                    <div key={idx} className="bg-gray-100 border border-gray-400 px-2 py-1 text-[10px] font-bold text-gray-600 shadow-sm flex justify-between items-center cursor-pointer hover:bg-gray-50">
                       {label}
                    </div>
                 ))}
              </div>

              {/* Conveyor Controls */}
              <div className="grid grid-cols-2 gap-1 mb-2">
                 <button className="col-span-2 bg-gray-100 border border-gray-400 py-1 flex items-center justify-center shadow active:bg-gray-200">
                    <img src="https://api.iconify.design/mdi:engine.svg" className="w-6 h-6 mr-2 opacity-50" alt="stopper" />
                    <span className="text-xs font-bold text-gray-700">Stopper</span>
                 </button>
                 <div className="col-span-2 text-center text-[10px] text-gray-500 font-bold border-b border-gray-300 mb-1">Stopper/Conveyor</div>

                 <button className="bg-gray-100 border border-gray-400 p-1 text-[10px] font-bold text-gray-600 shadow active:bg-gray-200">Can Conveyor-A</button>
                 <button className="bg-gray-100 border border-gray-400 p-1 text-[10px] font-bold text-gray-600 shadow active:bg-gray-200">Can Conveyor-B</button>
              </div>

              <button className="bg-yellow-400 border border-yellow-500 flex flex-col items-center justify-center p-1 shadow-md active:bg-yellow-500 w-20 mx-auto">
                 <span className="text-[10px] font-bold">Tracking</span>
                 <Info size={20} className="mt-1" />
              </button>

          </div>

          {/* RIGHT COLUMN: Operations & Diagnostics */}
          <div className="w-56 bg-gray-300 p-2 flex flex-col space-y-2 border-l-2 border-white/50">
             
             {/* Header */}
             <div className="bg-gray-400 text-white text-center text-xs font-bold py-0.5 shadow-sm">Operating Mode</div>

             {/* Auto/Manual */}
             <div className="flex h-12 shadow-md">
                <button onClick={() => setMode('Auto')} className={`flex-1 flex flex-col items-center justify-center border border-gray-400 ${mode==='Auto'?'bg-gray-400 shadow-inner':'bg-gray-200'}`}>
                   <RefreshCw size={16} className={mode==='Auto'?'text-white':'text-gray-600'} />
                   <span className={`text-[10px] font-bold ${mode==='Auto'?'text-white':'text-gray-600'}`}>Auto</span>
                </button>
                <button onClick={() => setMode('Manual')} className={`flex-1 flex flex-col items-center justify-center border border-gray-400 ${mode==='Manual'?'bg-gray-400 shadow-inner':'bg-gray-200'}`}>
                   <Hand size={16} className={mode==='Manual'?'text-white':'text-gray-600'} />
                   <span className={`text-[10px] font-bold ${mode==='Manual'?'text-white':'text-gray-600'}`}>Manual</span>
                </button>
             </div>

             {/* Start/Stop */}
             <div className="flex h-12 shadow-md">
                <button onClick={handleStart} className="flex-1 flex items-center justify-center bg-gray-200 border border-gray-400 hover:bg-gray-300 active:bg-gray-400">
                   <span className="text-sm font-bold mr-1 text-gray-700">Start</span>
                   <Play size={16} fill="black" />
                </button>
                <button onClick={handleStop} className="flex-1 flex items-center justify-center bg-gray-200 border border-gray-400 hover:bg-gray-300 active:bg-gray-400">
                   <span className="text-sm font-bold mr-1 text-gray-700">Stop</span>
                   <Square size={16} fill="black" />
                </button>
             </div>

             {/* Conveyor Stop / Abort */}
             <div className="flex h-12 shadow-md">
                <button className="flex-1 flex flex-col items-center justify-center bg-gray-200 border border-gray-400 hover:bg-gray-300">
                   <span className="text-[10px] font-bold leading-tight text-center">Stop<br/>Conveyor</span>
                </button>
                <button className="flex-1 flex items-center justify-center bg-gray-200 border border-gray-400 hover:bg-gray-300">
                   <span className="text-sm font-bold mr-1">Abort</span>
                   <LogOut size={16} />
                </button>
             </div>

             {/* Diagnostics List */}
             <div className="flex-1 bg-gray-100 border border-gray-400 flex flex-col mt-2">
                <div className="bg-yellow-400 text-center text-xs font-bold py-1 border-b border-gray-400">E-Stop Diagnostic</div>
                <div className="flex-1 overflow-y-auto p-1 space-y-1 custom-scrollbar">
                   {diagnostics.map(diag => (
                      <div key={diag.id} className="bg-gray-200 border border-gray-300 p-1 flex flex-col">
                         <div className="flex justify-between items-start">
                           <span className="text-[10px] font-bold text-gray-700 leading-tight w-32">{diag.name}</span>
                           <button onClick={() => toggleDiagnostic(diag.id)} className="opacity-0 hover:opacity-100 w-4 h-4 bg-transparent absolute right-4"></button>
                         </div>
                         <div className="flex items-center mt-1">
                            <LED active={diag.status} size="w-3 h-3" />
                            <span className="text-[9px] ml-1 text-gray-600">{diag.status ? diag.detail || 'OK' : 'ERROR'}</span>
                         </div>
                      </div>
                   ))}
                </div>
             </div>

          </div>

        </div>

        {/* --- FOOTER TOOLBAR --- */}
        <div className="h-10 bg-gray-200 border-t-2 border-gray-400 flex items-center px-4 space-x-6 shadow-inner shrink-0">
           <Home className="text-gray-600 hover:text-blue-600 cursor-pointer" size={24} />
           <User className="text-gray-600 hover:text-blue-600 cursor-pointer" size={24} />
           
           {/* Alerts Group */}
           <div className="flex space-x-4 border-l border-r border-gray-400 px-4">
              <div className="flex flex-col items-center cursor-pointer group">
                 <TriangleAlert className="text-gray-600 group-hover:text-yellow-600" size={20} />
                 <span className="text-[8px] text-gray-500">Warnings</span>
              </div>
              <div className="flex flex-col items-center cursor-pointer group">
                 <TriangleAlert className="text-gray-600 group-hover:text-red-600" size={20} />
                 <span className="text-[8px] text-gray-500">Errors</span>
              </div>
              <div className="flex flex-col items-center cursor-pointer group">
                 <TriangleAlert className="text-gray-600 group-hover:text-blue-600" size={20} />
                 <span className="text-[8px] text-gray-500">History</span>
              </div>
           </div>

           <Settings className="text-gray-600 hover:text-blue-600 cursor-pointer" size={24} />

           {/* Hand/Wrench Group 1 */}
           <div className="flex space-x-2 items-center">
              <span className="text-[10px] font-bold text-gray-500">Sorter B (left)</span>
              <Hand className="text-gray-600 cursor-pointer" size={20} />
              <Wrench className="text-gray-600 cursor-pointer" size={18} />
           </div>

           {/* Hand/Wrench Group 2 */}
           <div className="flex space-x-2 items-center">
              <span className="text-[10px] font-bold text-gray-500">Sorter A (right)</span>
              <Hand className="text-gray-600 cursor-pointer" size={20} />
              <Wrench className="text-gray-600 cursor-pointer" size={18} />
           </div>

           <div className="flex-1"></div>
           
           {/* Logo Placeholder */}
           <div className="flex items-center space-x-2 opacity-70">
              <div className="w-8 h-8 bg-cyan-500 flex items-center justify-center text-white font-bold italic">H&T</div>
              <span className="text-xs font-bold text-gray-600">Recharge</span>
           </div>

        </div>

      </div>
    </div>
  );
};

export default IndustrialHMI;
