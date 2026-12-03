import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, Check, CheckCircle2, ClipboardCheck, Clock3, HeartPulse, Monitor, SearchCheck, ShieldAlert, Stethoscope } from "lucide-react";
import doctorImage from "../../assets/papa-primerizo/doctor-papa-primerizo.png";
import doclevelLogo from "../../../public/imgs-logos/doclevel-logo-blue-cropped.png";
import { ActiveCampaignModal } from "./ActiveCampaignModal";
import { infeccionesRespiratoriasConfig } from "./config";
import { captureRespiratoryAttribution, configureRespiratoryMetaPixel } from "./tracking";
import "./styles.css";

const route = [
  { icon: Stethoscope, title: "Valorar", copy: "Ordena los datos clínicos que necesitas desde el inicio." },
  { icon: ShieldAlert, title: "Priorizar", copy: "Reconoce los datos que cambian la urgencia de la consulta." },
  { icon: SearchCheck, title: "Decidir", copy: "Define una conducta más clara para cada paciente." },
  { icon: CheckCircle2, title: "Explicar", copy: "Comunica el plan, el seguimiento y los datos de alarma." },
  { icon: HeartPulse, title: "Dar seguimiento", copy: "Identifica cuándo es momento de reevaluar o referir." },
];

function RespLogo() {
  return <a className="resp-logo" href="https://www.doclevelacademy.com/" aria-label="Volver al sitio principal de DocLevel"><img src={doclevelLogo} alt="DocLevel" /></a>;
}

export default function InfeccionesRespiratoriasPage() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);

  useEffect(() => {
    document.title = `${infeccionesRespiratoriasConfig.title} | DocLevel`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", "Clase gratuita para médicos: tres casos clínicos para decidir con mayor claridad ante el niño con tos.");
    captureRespiratoryAttribution(window.location.search);
    configureRespiratoryMetaPixel();
  }, []);

  return <main className="resp-page">
    <header className="resp-header"><RespLogo /><button className="resp-header-cta" type="button" onClick={() => setIsRegistrationOpen(true)}>REGISTRARME GRATIS <ArrowRight aria-hidden="true" /></button></header>
    <section className="resp-hero" aria-labelledby="resp-title">
      <div className="resp-hero-copy">
        <p className="resp-eyebrow"><Stethoscope aria-hidden="true" /> Clase gratuita para médicos</p>
        <h1 id="resp-title">Infecciones respiratorias pediátricas: <span>de la A a la Z.</span></h1>
        <p className="resp-lead">Tres casos clínicos para decidir con más claridad ante tos, fiebre y dificultad respiratoria en pediatría.</p>
        <div className="resp-event-data" aria-label="Datos de la clase"><span><CalendarDays aria-hidden="true" /> {infeccionesRespiratoriasConfig.date}</span><span><Clock3 aria-hidden="true" /> {infeccionesRespiratoriasConfig.time} · {infeccionesRespiratoriasConfig.timezone}</span><span><Monitor aria-hidden="true" /> {infeccionesRespiratoriasConfig.modality}</span></div>
        <button className="resp-cta" type="button" onClick={() => setIsRegistrationOpen(true)}>REGISTRARME GRATIS <ArrowRight aria-hidden="true" /></button>
        <p className="resp-note"><CheckCircle2 aria-hidden="true" /> Registro gratuito · Acceso y recordatorios incluidos</p>
      </div>
      <div className="resp-hero-visual" aria-label={infeccionesRespiratoriasConfig.instructor}>
        <div className="resp-orbit" aria-hidden="true" />
        <div className="resp-route-preview" aria-hidden="true"><span><b>01</b>Tos</span><span><b>02</b>Fiebre</span><span><b>03</b>Dificultad respiratoria</span></div>
        <img src={doctorImage} alt={infeccionesRespiratoriasConfig.instructor} />
        <aside className="resp-instructor-card"><small>Clase impartida por</small><strong>{infeccionesRespiratoriasConfig.instructor}</strong></aside>
      </div>
    </section>
    <section className="resp-problem" aria-labelledby="resp-problem-title"><div className="resp-lung-mark" aria-hidden="true">⌁</div><div><p className="resp-section-label">El reto de la consulta diaria</p><h2 id="resp-problem-title">Cuando un niño tose, <span>cada dato cuenta.</span></h2></div><p>La edad, la evolución, la fiebre, el estado general y la exploración pueden cambiar por completo la conducta.</p></section>
    <section className="resp-route" aria-labelledby="resp-route-title"><div className="resp-section-heading"><p>Lo que vas a llevarte de la clase</p><h2 id="resp-route-title">Una ruta para decidir <span>en consulta.</span></h2></div><div className="resp-route-grid">{route.map(({ icon: Icon, title, copy }, index) => <article key={title} className="resp-route-card"><span className="resp-route-number">0{index + 1}</span><Icon aria-hidden="true" /><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
    <section className="resp-learnings" aria-labelledby="resp-learnings-title"><div><p className="resp-section-label">Enfoque práctico para consulta</p><h2 id="resp-learnings-title">No se trata de memorizar más. <span>Se trata de saber qué buscar.</span></h2></div><ul><li><Check aria-hidden="true" /> Cómo ordenar la valoración inicial antes de llegar a un diagnóstico.</li><li><Check aria-hidden="true" /> Datos que obligan a vigilar de cerca, reevaluar o referir.</li><li><Check aria-hidden="true" /> Una forma más clara de explicar el manejo a cada familia.</li></ul></section>
    <section className="resp-close" aria-labelledby="resp-close-title"><div><p>Clase gratuita · Jueves 10 de diciembre</p><h2 id="resp-close-title">Llega a tu próxima consulta con una ruta más clara.</h2><span>Para médicos generales, médicos de primer contacto, internos y pasantes que atienden pacientes pediátricos.</span></div><button className="resp-cta resp-cta-light" type="button" onClick={() => setIsRegistrationOpen(true)}><ClipboardCheck aria-hidden="true" /> REGISTRARME GRATIS</button></section>
    <ActiveCampaignModal isOpen={isRegistrationOpen} onClose={() => setIsRegistrationOpen(false)} />
  </main>;
}
