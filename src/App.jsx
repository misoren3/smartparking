import React, { useMemo, useState } from "react";
import {
  Car,
  MapPinned,
  BookOpen,
  Gamepad2,
  GraduationCap,
  BarChart3,
  Route,
  ShieldCheck,
  Network,
  Layers3,
  Boxes,
  BrainCircuit,
  Calculator,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ParkingCircle,
  Clock3,
  Users,
  Shuffle,
} from "lucide-react";

export default function SmartParkingApp() {
  const [section, setSection] = useState("inicio");
  const [selectedConcept, setSelectedConcept] = useState("grafoBipartito");
  const [answers, setAnswers] = useState({});
  const [vehicles, setVehicles] = useState(5);
  const [spaces, setSpaces] = useState(4);
  const [priorityMode, setPriorityMode] = useState(false);

  const conceptos = {
    grafoBipartito: {
      title: "Grafo bipartito",
      icon: Network,
      tag: "Modelo principal",
      text: "Divide el sistema en dos grupos: vehículos y espacios. Las conexiones indican qué vehículo puede ocupar qué espacio.",
      example: "V = {V1, V2, V3, V4, V5}\nE = {E1, E2, E3, E4}\nArista: V1 — E1",
    },
    emparejamiento: {
      title: "Emparejamiento",
      icon: Shuffle,
      tag: "Asignación válida",
      text: "Permite elegir conexiones sin repetir espacios. Un vehículo puede tener como máximo un espacio y un espacio solo puede recibir un vehículo.",
      example: "V1 → E1\nV2 → E2\nV3 → E3\nV4 → E4\nV5 → sin espacio",
    },
    grafoPonderado: {
      title: "Grafo ponderado",
      icon: Route,
      tag: "Optimización",
      text: "Cada conexión puede tener un peso, como distancia, tiempo o prioridad. El sistema puede elegir la asignación con menor costo.",
      example: "V1 — E1 = 2 min\nV1 — E2 = 5 min\nMejor opción: E1",
    },
    conjuntos: {
      title: "Conjuntos",
      icon: Boxes,
      tag: "Elementos del sistema",
      text: "Los vehículos y los espacios se representan como conjuntos finitos, porque son elementos contables y definidos.",
      example: "V = {V1, V2, V3, V4, V5}\nE = {E1, E2, E3, E4}",
    },
    relaciones: {
      title: "Relaciones",
      icon: Layers3,
      tag: "Conexiones posibles",
      text: "Una relación indica qué vehículos pueden estar conectados con qué espacios disponibles.",
      example: "R ⊆ V × E\nR = {(V1,E1), (V2,E2), (V3,E3)}",
    },
    logica: {
      title: "Reglas lógicas",
      icon: BrainCircuit,
      tag: "Control de errores",
      text: "La lógica proposicional evita asignaciones incorrectas, como dar el mismo espacio a dos vehículos.",
      example: "p: espacio libre\nq: vehículo sin asignación\np ∧ q → asignar",
    },
    combinatoria: {
      title: "Combinatoria de asignación",
      icon: Calculator,
      tag: "Cálculo de posibilidades",
      text: "Permite calcular cuántas asignaciones posibles existen antes de elegir la más conveniente.",
      example: "P(5,4) = 5! / (5-4)! = 120",
    },
  };

  const ejercicios = [
    {
      id: "e1",
      nivel: "Básico",
      tipo: "Capacidad",
      pregunta: "Hay 7 vehículos y 5 espacios disponibles. ¿Cuántos vehículos quedarán sin espacio?",
      opciones: ["0", "1", "2", "5"],
      correcta: "2",
      pasos: ["Se comparan vehículos y espacios.", "Vehículos = 7, espacios = 5.", "7 - 5 = 2 vehículos sin espacio."],
    },
    {
      id: "e2",
      nivel: "Básico",
      tipo: "Grafo",
      pregunta: "En el grafo de SmartParking, ¿qué representa una arista?",
      opciones: ["Un estacionamiento lleno", "Una posible asignación", "Un vehículo eliminado", "Una multa"],
      correcta: "Una posible asignación",
      pasos: ["Los nodos son vehículos y espacios.", "La arista une un vehículo con un espacio.", "Por eso representa una posible asignación."],
    },
    {
      id: "e3",
      nivel: "Intermedio",
      tipo: "Combinatoria",
      pregunta: "Si hay 4 vehículos y 4 espacios, ¿cuántas asignaciones posibles existen sin repetir espacios?",
      opciones: ["8", "16", "24", "32"],
      correcta: "24",
      pasos: ["Como todos los vehículos se asignan a espacios distintos, usamos 4!.", "4! = 4 × 3 × 2 × 1.", "El resultado es 24 asignaciones."],
    },
    {
      id: "e4",
      nivel: "Intermedio",
      tipo: "Lógica",
      pregunta: "Si un espacio está ocupado, ¿qué debe hacer el sistema?",
      opciones: ["Asignarlo igual", "Eliminar el vehículo", "Buscar otro espacio libre", "Duplicar el espacio"],
      correcta: "Buscar otro espacio libre",
      pasos: ["La regla principal evita conflictos.", "Un espacio ocupado no puede recibir otro vehículo.", "El sistema debe buscar otra opción disponible."],
    },
    {
      id: "e5",
      nivel: "Avanzado",
      tipo: "Grafo ponderado",
      pregunta: "Un vehículo tiene dos opciones: E1 con costo 3 y E2 con costo 7. ¿Cuál conviene elegir si se busca menor costo?",
      opciones: ["E1", "E2", "Ambos", "Ninguno"],
      correcta: "E1",
      pasos: ["En un grafo ponderado se comparan costos.", "E1 tiene costo 3 y E2 tiene costo 7.", "Como 3 < 7, conviene elegir E1."],
    },
  ];

  const evaluacion = [
    {
      id: "q1",
      pregunta: "¿Cuál es el concepto principal del proyecto SmartParking?",
      opciones: ["Permutaciones circulares", "Grafos", "Derivadas", "Números complejos"],
      correcta: "Grafos",
      pasos: ["SmartParking conecta vehículos con espacios.", "Esa representación se hace mediante nodos y aristas.", "Por eso el concepto principal son los grafos."],
    },
    {
      id: "q2",
      pregunta: "Si hay 8 vehículos y 5 espacios, ¿cuántos vehículos no podrán estacionarse?",
      opciones: ["1", "2", "3", "5"],
      correcta: "3",
      pasos: ["Vehículos = 8.", "Espacios = 5.", "8 - 5 = 3 vehículos sin espacio."],
    },
    {
      id: "q3",
      pregunta: "¿Qué condición evita que dos vehículos ocupen el mismo espacio?",
      opciones: ["El color del auto", "La lógica de asignación", "La velocidad", "El tamaño de pantalla"],
      correcta: "La lógica de asignación",
      pasos: ["La lógica define reglas.", "Una regla es: si el espacio está ocupado, no se asigna otra vez.", "Así se evitan conflictos."],
    },
    {
      id: "q4",
      pregunta: "¿Qué representa el peso de una arista en este proyecto?",
      opciones: ["Costo, distancia o prioridad", "Nombre del vehículo", "Número de ruedas", "Color del espacio"],
      correcta: "Costo, distancia o prioridad",
      pasos: ["Un grafo ponderado usa valores en sus conexiones.", "Esos valores pueden representar distancia, tiempo, costo o prioridad.", "Sirven para elegir la mejor asignación."],
    },
    {
      id: "q5",
      pregunta: "¿Qué significa R ⊆ V × E?",
      opciones: ["Relación entre vehículos y espacios", "Resta de vehículos", "Ruta cerrada", "Registro de multas"],
      correcta: "Relación entre vehículos y espacios",
      pasos: ["V representa vehículos.", "E representa espacios.", "R ⊆ V × E indica relaciones posibles entre ambos conjuntos."],
    },
  ];

  const assigned = Math.min(vehicles, spaces);
  const unassigned = Math.max(vehicles - spaces, 0);
  const freeSpaces = Math.max(spaces - vehicles, 0);
  const possible = useMemo(() => {
    let result = 1;
    for (let i = 0; i < Math.min(vehicles, spaces); i++) result *= vehicles - i;
    return result;
  }, [vehicles, spaces]);

  const choose = (id, option) => setAnswers((prev) => ({ ...prev, [id]: option }));

  const menu = [
    { id: "inicio", label: "Panel", icon: MapPinned },
    { id: "conceptos", label: "Modelo", icon: BookOpen },
    { id: "simulador", label: "Simulador", icon: Car },
    { id: "ejercicios", label: "5 Ejercicios", icon: Gamepad2 },
    { id: "evaluacion", label: "Evaluación", icon: GraduationCap },
    { id: "resultados", label: "Resultados", icon: BarChart3 },
  ];

  function Shell({ children }) {
    return (
      <div className="min-h-screen bg-[#0b1220] text-white font-sans">
        <div className="fixed inset-0 opacity-30 pointer-events-none bg-[radial-gradient(circle_at_20%_10%,#22c55e,transparent_30%),radial-gradient(circle_at_90%_0%,#38bdf8,transparent_25%),radial-gradient(circle_at_50%_100%,#a78bfa,transparent_25%)]" />
        <div className="relative flex min-h-screen">
          <aside className="hidden lg:flex w-80 p-5 flex-col gap-5 border-r border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="rounded-3xl p-5 bg-white/10 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-2xl bg-lime-400 text-slate-950 flex items-center justify-center">
                  <ParkingCircle size={30} />
                </div>
                <div>
                  <h1 className="text-2xl font-black tracking-tight">SmartParking</h1>
                  <p className="text-xs text-slate-300">Modelo con grafos</p>
                </div>
              </div>
            </div>

            <nav className="space-y-2">
              {menu.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSection(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl transition border ${
                      section === item.id
                        ? "bg-lime-400 text-slate-950 border-lime-300 shadow-lg shadow-lime-950/20"
                        : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <Icon size={21} />
                    <span className="font-bold">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-auto rounded-3xl p-5 bg-slate-950/60 border border-white/10">
              <p className="text-sm text-slate-300">Tema central</p>
              <p className="text-xl font-black text-lime-300">Grafos aplicados a estacionamientos</p>
            </div>
          </aside>

          <main className="flex-1 p-4 md:p-8 lg:p-10 max-w-7xl mx-auto w-full">
            <div className="lg:hidden flex gap-2 overflow-x-auto mb-5 p-2 rounded-2xl bg-white/10 border border-white/10">
              {menu.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSection(item.id)}
                  className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap ${section === item.id ? "bg-lime-400 text-slate-950" : "bg-white/10 text-white"}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            {children}
          </main>
        </div>
      </div>
    );
  }

  function GlassCard({ children, className = "" }) {
    return <div className={`rounded-3xl bg-white/10 border border-white/10 backdrop-blur-xl shadow-2xl shadow-black/10 p-6 ${className}`}>{children}</div>;
  }

  function Inicio() {
    return (
      <div className="space-y-6">
        <div className="grid lg:grid-cols-[1.2fr_.8fr] gap-6 items-stretch">
          <GlassCard className="p-8 md:p-10 overflow-hidden relative">
            <div className="absolute right-8 top-8 opacity-20"><Car size={180} /></div>
            <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-400 text-slate-950 font-black text-sm mb-5">
              <ShieldCheck size={16} /> Proyecto de Matemática Discreta
            </p>
            <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-none">
              Smart<span className="text-lime-300">Parking</span>
            </h2>
            <p className="mt-5 text-lg md:text-xl text-slate-200 max-w-3xl leading-relaxed">
              Sistema interactivo que optimiza la asignación de espacios de estacionamiento usando grafos, relaciones, lógica proposicional y combinatoria.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <button onClick={() => setSection("simulador")} className="px-6 py-4 rounded-2xl bg-lime-400 text-slate-950 font-black hover:scale-[1.02] transition flex items-center gap-2">
                Probar simulador <ArrowRight size={20} />
              </button>
              <button onClick={() => setSection("conceptos")} className="px-6 py-4 rounded-2xl bg-white/10 border border-white/10 font-black hover:bg-white/15 transition">
                Ver modelo
              </button>
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-2xl font-black mb-5">Resumen rápido</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3"><Clock3 className="text-lime-300" /><p><b>Problema:</b> pérdida de tiempo buscando espacios.</p></div>
              <div className="flex items-start gap-3"><Network className="text-sky-300" /><p><b>Modelo:</b> grafo bipartito entre vehículos y espacios.</p></div>
              <div className="flex items-start gap-3"><ShieldCheck className="text-violet-300" /><p><b>Regla:</b> un espacio solo puede ser ocupado por un vehículo.</p></div>
            </div>
          </GlassCard>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          <GlassCard><p className="text-4xl font-black text-lime-300">V</p><p className="text-slate-300">Vehículos</p></GlassCard>
          <GlassCard><p className="text-4xl font-black text-sky-300">E</p><p className="text-slate-300">Espacios</p></GlassCard>
          <GlassCard><p className="text-4xl font-black text-violet-300">R</p><p className="text-slate-300">Relaciones</p></GlassCard>
          <GlassCard><p className="text-4xl font-black text-rose-300">G</p><p className="text-slate-300">Grafo</p></GlassCard>
        </div>
      </div>
    );
  }

  function Conceptos() {
    const keys = Object.keys(conceptos);
    const item = conceptos[selectedConcept];
    const Icon = item.icon;
    return (
      <div className="space-y-6">
        <div>
          <p className="text-lime-300 font-black">CONCEPTOS DEL MODELO</p>
          <h2 className="text-4xl md:text-5xl font-black">Tipos de herramientas usadas</h2>
          <p className="text-slate-300 mt-3 max-w-3xl">
            Como el otro proyecto tenía tipos de permutaciones, aquí se muestran los tipos de estructuras que usa SmartParking para resolver el problema.
          </p>
        </div>

        <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-6">
          <div className="grid sm:grid-cols-2 gap-3">
            {keys.map((key) => {
              const c = conceptos[key];
              const CIcon = c.icon;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedConcept(key)}
                  className={`text-left rounded-3xl p-5 border transition hover:scale-[1.02] ${
                    selectedConcept === key ? "bg-lime-400 text-slate-950 border-lime-300" : "bg-white/10 border-white/10 text-white hover:bg-white/15"
                  }`}
                >
                  <CIcon size={28} className="mb-3" />
                  <h3 className="font-black text-lg">{c.title}</h3>
                  <p className={`text-sm mt-1 ${selectedConcept === key ? "text-slate-800" : "text-slate-300"}`}>{c.tag}</p>
                </button>
              );
            })}
          </div>

          <GlassCard className="min-h-[420px] flex flex-col">
            <div className="flex items-center gap-4 mb-5">
              <div className="h-16 w-16 rounded-3xl bg-lime-400 text-slate-950 flex items-center justify-center"><Icon size={34} /></div>
              <div>
                <p className="text-lime-300 font-black">{item.tag}</p>
                <h3 className="text-3xl font-black">{item.title}</h3>
              </div>
            </div>
            <p className="text-slate-200 text-lg leading-relaxed">{item.text}</p>
            <div className="mt-6 rounded-3xl bg-slate-950/70 border border-white/10 p-5 font-mono whitespace-pre-line text-lime-100">
              {item.example}
            </div>
            <div className="mt-auto pt-6">
              <button onClick={() => setSection("simulador")} className="w-full py-4 rounded-2xl bg-white text-slate-950 font-black">
                Verlo en el simulador
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    );
  }

  function Simulador() {
    const vehicleList = Array.from({ length: vehicles }, (_, i) => `V${i + 1}`);
    const spaceList = Array.from({ length: spaces }, (_, i) => `E${i + 1}`);
    return (
      <div className="space-y-6">
        <div>
          <p className="text-lime-300 font-black">SIMULADOR INTERACTIVO</p>
          <h2 className="text-4xl md:text-5xl font-black">Asigna vehículos a espacios</h2>
          <p className="text-slate-300 mt-3">Modifica la cantidad de vehículos y espacios para observar cómo cambia el resultado.</p>
        </div>

        <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-6">
          <GlassCard>
            <label className="font-black">Vehículos: {vehicles}</label>
            <input type="range" min="1" max="10" value={vehicles} onChange={(e) => setVehicles(Number(e.target.value))} className="w-full mt-3 mb-6" />
            <label className="font-black">Espacios: {spaces}</label>
            <input type="range" min="1" max="10" value={spaces} onChange={(e) => setSpaces(Number(e.target.value))} className="w-full mt-3 mb-6" />
            <button onClick={() => setPriorityMode(!priorityMode)} className={`w-full rounded-2xl py-4 font-black ${priorityMode ? "bg-violet-400 text-slate-950" : "bg-white/10 border border-white/10"}`}>
              {priorityMode ? "Prioridad activada" : "Activar prioridad"}
            </button>
          </GlassCard>

          <GlassCard>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="rounded-2xl bg-lime-400 text-slate-950 p-4"><p className="text-3xl font-black">{assigned}</p><p className="font-bold">Asignados</p></div>
              <div className="rounded-2xl bg-rose-400 text-slate-950 p-4"><p className="text-3xl font-black">{unassigned}</p><p className="font-bold">Sin espacio</p></div>
              <div className="rounded-2xl bg-sky-400 text-slate-950 p-4"><p className="text-3xl font-black">{freeSpaces}</p><p className="font-bold">Espacios libres</p></div>
            </div>

            <div className="rounded-3xl bg-slate-950/70 border border-white/10 p-5">
              <div className="grid grid-cols-[1fr_auto_1fr] gap-3 items-center">
                <div className="space-y-3">
                  {vehicleList.map((v, i) => (
                    <div key={v} className={`rounded-2xl p-3 text-center font-black ${priorityMode && i === 0 ? "bg-violet-400 text-slate-950" : "bg-white/10"}`}>{v}</div>
                  ))}
                </div>
                <div className="space-y-3 text-center text-lime-300 font-black">
                  {vehicleList.map((_, i) => <div key={i}>→</div>)}
                </div>
                <div className="space-y-3">
                  {vehicleList.map((v, i) => (
                    <div key={v} className={`rounded-2xl p-3 text-center font-black ${i < spaces ? "bg-lime-400 text-slate-950" : "bg-rose-400 text-slate-950"}`}>
                      {i < spaces ? spaceList[i] : "Sin espacio"}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    );
  }

  function Quiz({ data }) {
    return (
      <div className="space-y-5">
        {data.map((q, index) => {
          const selected = answers[q.id];
          const isCorrect = selected === q.correcta;
          return (
            <GlassCard key={q.id}>
              <div className="flex flex-wrap gap-2 items-center mb-4">
                <span className="px-3 py-1 rounded-full bg-lime-400 text-slate-950 text-xs font-black">PREGUNTA {index + 1}</span>
                {q.nivel && <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-black">{q.nivel}</span>}
                {q.tipo && <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-black">{q.tipo}</span>}
              </div>
              <h3 className="text-xl font-black mb-5">{q.pregunta}</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {q.opciones.map((op, i) => {
                  const active = selected === op;
                  return (
                    <button
                      key={op}
                      onClick={() => choose(q.id, op)}
                      className={`text-left rounded-2xl p-4 border transition ${
                        active
                          ? isCorrect
                            ? "bg-lime-400 text-slate-950 border-lime-300"
                            : "bg-rose-400 text-slate-950 border-rose-300"
                          : "bg-white/5 border-white/10 hover:bg-white/10"
                      }`}
                    >
                      <span className="font-black mr-2">{String.fromCharCode(65 + i)}.</span>{op}
                    </button>
                  );
                })}
              </div>
              {selected && (
                <div className={`mt-5 rounded-3xl p-5 ${isCorrect ? "bg-lime-400 text-slate-950" : "bg-rose-400 text-slate-950"}`}>
                  <div className="flex items-center gap-2 font-black text-lg mb-3">
                    {isCorrect ? <CheckCircle2 /> : <XCircle />}
                    {isCorrect ? "¡Respuesta correcta!" : "Casi, revisa la solución"}
                  </div>
                  <ol className="list-decimal ml-5 space-y-1 font-semibold">
                    {q.pasos.map((p, idx) => <li key={idx}>{p}</li>)}
                  </ol>
                </div>
              )}
            </GlassCard>
          );
        })}
      </div>
    );
  }

  function Ejercicios() {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-lime-300 font-black">PRÁCTICA GUIADA</p>
          <h2 className="text-4xl md:text-5xl font-black">5 ejercicios de SmartParking</h2>
          <p className="text-slate-300 mt-3">Cada ejercicio muestra retroalimentación y solución paso a paso.</p>
        </div>
        <Quiz data={ejercicios} />
      </div>
    );
  }

  function Evaluacion() {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-lime-300 font-black">EVALUACIÓN FINAL</p>
          <h2 className="text-4xl md:text-5xl font-black">Comprueba tu aprendizaje</h2>
        </div>
        <GlassCard>
          <p className="text-slate-200">Selecciona una alternativa. Si te equivocas, el sistema muestra el procedimiento para corregir la respuesta.</p>
        </GlassCard>
        <Quiz data={evaluacion} />
      </div>
    );
  }

  function Resultados() {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-lime-300 font-black">ANÁLISIS DEL MODELO</p>
          <h2 className="text-4xl md:text-5xl font-black">Resultados esperados</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <GlassCard><Users className="text-lime-300 mb-3" /><p className="text-4xl font-black">{assigned}</p><p className="text-slate-300">Vehículos asignados en el simulador</p></GlassCard>
          <GlassCard><Car className="text-rose-300 mb-3" /><p className="text-4xl font-black">{unassigned}</p><p className="text-slate-300">Vehículos sin espacio</p></GlassCard>
          <GlassCard><ParkingCircle className="text-sky-300 mb-3" /><p className="text-4xl font-black">{freeSpaces}</p><p className="text-slate-300">Espacios libres</p></GlassCard>
        </div>
        <GlassCard>
          <h3 className="text-2xl font-black mb-4">Conclusión</h3>
          <p className="text-slate-200 leading-relaxed">
            SmartParking demuestra que los grafos permiten representar de manera clara la relación entre vehículos y espacios. Con reglas lógicas se evitan conflictos, y con pesos en las aristas se puede elegir la asignación más eficiente.
          </p>
        </GlassCard>
        <GlassCard>
          <h3 className="text-2xl font-black mb-4">Fórmula de apoyo</h3>
          <div className="rounded-2xl bg-slate-950/70 border border-white/10 p-5 font-mono text-lime-200 text-lg">
            P(m,n) = m! / (m-n)!<br />
            Posibilidades actuales: {possible}
          </div>
        </GlassCard>
      </div>
    );
  }

  const pages = {
    inicio: <Inicio />,
    conceptos: <Conceptos />,
    simulador: <Simulador />,
    ejercicios: <Ejercicios />,
    evaluacion: <Evaluacion />,
    resultados: <Resultados />,
  };

  return <Shell>{pages[section]}</Shell>;
}
