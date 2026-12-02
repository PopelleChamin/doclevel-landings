import { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CalendarDays,
  Check,
  Clock3,
  HeartPulse,
  ScanLine,
  Stethoscope,
  X,
} from "lucide-react";

import doclevelLogo from "../../../public/imgs-logos/doclevel-logo-blue-cropped.png";
import doctorImage from "./dr-rafael-salazar.png";
import {
  captureEcgAttribution,
  configureEcgMetaPixel,
  trackEcgLead,
  trackEcgRegistration,
} from "./tracking";
import "./styles.css";

const cases = [
  {
    number: "01",
    title: "Dolor torácico",
    copy: "Qué buscar en el trazo cuando el tiempo y la clínica importan.",
  },
  {
    number: "02",
    title: "Palpitaciones",
    copy: "Cómo ordenar la lectura para reconocer el ritmo antes de decidir.",
  },
  {
    number: "03",
    title: "Síncope",
    copy: "Pistas del ECG que no conviene dejar pasar en urgencias.",
  },
];

function EcgTrace() {
  return (
    <svg
      className="ecg-trace"
      viewBox="0 0 840 260"
      role="img"
      aria-label="Trazo electrocardiográfico ilustrativo"
    >
      <path d="M0 142h94l16-27 18 54 22-105 27 153 22-75h75l18-25 18 50 21-102 29 153 22-75h100l19-26 17 53 21-104 29 153 22-75h115" />
    </svg>
  );
}

function ActiveCampaignModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    let submitAttempted = false;
    let redirected = false;
    document
      .querySelectorAll('script[data-active-campaign-form="417"]')
      .forEach((script) => script.remove());
    const script = document.createElement("script");
    script.src =
      "https://cefincapacitacion.activehosted.com/f/embed.php?id=417";
    script.charset = "utf-8";
    script.async = true;
    script.dataset.activeCampaignForm = "417";
    document.body.appendChild(script);

    const handleClick = (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || !target.closest("._form_417"))
        return;
      if (target.closest('button, input[type="submit"], ._submit'))
        submitAttempted = true;
    };
    const handleKeyDown = (event) => event.key === "Escape" && onClose();
    const observer = new MutationObserver(() => {
      const form = document.querySelector("._form_417");
      const hasSuccess =
        form &&
        [
          ...form.querySelectorAll(
            "._form-thank-you, ._form-thank-you-message, ._form_success",
          ),
        ].some(
          (node) =>
            node instanceof HTMLElement &&
            node.textContent?.trim() &&
            window.getComputedStyle(node).display !== "none",
        );
      if (submitAttempted && hasSuccess && !redirected) {
        redirected = true;
        trackEcgLead();
        trackEcgRegistration();
        window.setTimeout(
          () => window.location.assign("/landings/abc-del-ecg/gracias"),
          700,
        );
      }
    });
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClick, true);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClick, true);
      observer.disconnect();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="ecg-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <section
        className="ecg-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ecg-modal-title"
      >
        <button
          className="ecg-modal-close"
          type="button"
          onClick={onClose}
          aria-label="Cerrar formulario"
        >
          <X aria-hidden="true" />
        </button>
        <p>Clase gratuita · Urgencias</p>
        <h2 id="ecg-modal-title">Regístrate para la clase</h2>
        <div className="ecg-active-campaign">
          <div className="_form_417" />
        </div>
      </section>
    </div>
  );
}

export default function AbcDelEcgPage() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  useEffect(() => {
    document.title = "ABC del ECG en urgencias | DocLevel";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        "Clase gratuita para aprender a leer el ECG con un enfoque práctico en tres situaciones reales de urgencias.",
      );
    captureEcgAttribution(window.location.search);
    configureEcgMetaPixel();
  }, []);

  return (
    <main className="ecg-page">
      <header className="ecg-header">
        <a
          className="ecg-logo"
          href="https://www.doclevelacademy.com/"
          aria-label="Ir a DocLevel"
        >
          <img src={doclevelLogo} alt="DocLevel" />
        </a>
        <button
          className="ecg-header-cta"
          type="button"
          onClick={() => setIsRegistrationOpen(true)}
        >
          REGISTRARME GRATIS
        </button>
      </header>

      <section className="ecg-hero" aria-labelledby="ecg-title">
        <div className="ecg-hero-copy">
          <p className="ecg-eyebrow">
            <Activity aria-hidden="true" /> Clase gratuita · Urgencias
          </p>
          <h1 id="ecg-title">
            ABC del ECG: <span>léelo con claridad cuando más importa.</span>
          </h1>
          <p className="ecg-lead">
            No necesitas dominar la electrofisiología. En una hora vas a ver
            cómo un especialista lee el trazo y decide en tres situaciones
            reales de urgencias.
          </p>
          <div className="ecg-event-data" aria-label="Datos de la clase">
            <span>
              <CalendarDays aria-hidden="true" /> Miércoles 9 de diciembre
            </span>
            <span>
              <Clock3 aria-hidden="true" /> 11:00 a.m. · Hora del centro de
              México
            </span>
            <span>
              <Clock3 aria-hidden="true" /> Duración: 1 hora
            </span>
          </div>
          <button
            className="ecg-cta"
            type="button"
            onClick={() => setIsRegistrationOpen(true)}
          >
            REGISTRARME GRATIS
          </button>
          <p className="ecg-note">
            <Check aria-hidden="true" /> Registro gratuito · Acceso y
            recordatorios incluidos
          </p>
        </div>

        <div className="ecg-visual" aria-hidden="true">
          <div className="ecg-grid" />
          <div className="ecg-screen">
            <span>DERIVACIÓN II</span>
            <EcgTrace />
            <small>25 mm/s · 10 mm/mV</small>
          </div>
          <img
            className="ecg-doctor"
            src={doctorImage}
            alt="Dr. Rafael Salazar, médico urgenciólogo"
          />
          <div className="ecg-chip chip-one">
            <HeartPulse /> Lectura paso a paso
          </div>
          <div className="ecg-chip chip-two">
            <AlertTriangle /> Decisiones en urgencias
          </div>
          <div className="ecg-visual-label">
            <b>Dr. Rafael Salazar</b>
            <span>Médico urgenciólogo</span>
          </div>
        </div>
      </section>

      <section className="ecg-problem" aria-labelledby="ecg-problem-title">
        <div className="ecg-problem-icon">
          <ScanLine aria-hidden="true" />
        </div>
        <div>
          <p className="ecg-section-label">El momento del trazo</p>
          <h2 id="ecg-problem-title">
            El ECG llega a tus manos. <span>¿Qué sigue?</span>
          </h2>
        </div>
        <p>
          Tomarlo o recibirlo es solo el inicio. La duda suele aparecer al
          momento de leerlo: qué revisar primero, qué hallazgo cambia la
          conducta y cuándo no puedes esperar.
        </p>
      </section>

      <section className="ecg-cases" aria-labelledby="ecg-cases-title">
        <div className="ecg-section-heading">
          <p>Lo que veremos en la clase</p>
          <h2 id="ecg-cases-title">
            Tres escenarios. Una forma ordenada de leer el trazo.
          </h2>
        </div>
        <div className="ecg-case-grid">
          {cases.map(({ number, title, copy }) => (
            <article className="ecg-case" key={title}>
              <span>{number}</span>
              <Activity aria-hidden="true" />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ecg-learnings" aria-labelledby="ecg-learnings-title">
        <div>
          <p className="ecg-section-label">Una hora, enfoque práctico</p>
          <h2 id="ecg-learnings-title">
            Aprende a mirar el electro{" "}
            <span>con una secuencia que puedas repetir.</span>
          </h2>
        </div>
        <ul>
          <li>
            <Check aria-hidden="true" /> Cómo comenzar la lectura sin perderte
            entre derivaciones y hallazgos.
          </li>
          <li>
            <Check aria-hidden="true" /> Una forma clínica de conectar el trazo
            con el motivo de consulta.
          </li>
          <li>
            <Check aria-hidden="true" /> Alertas que ameritan actuar, pedir
            apoyo o ampliar la valoración.
          </li>
        </ul>
      </section>

      <section
        id="registro"
        className="ecg-close"
        aria-labelledby="ecg-close-title"
      >
        <div>
          <p>Clase gratuita para personal de salud</p>
          <h2 id="ecg-close-title">
            La próxima vez que recibas un ECG, sabrás por dónde empezar.
          </h2>
          <span>
            Para médicos generales, internos, pasantes de servicio social,
            estudiantes de medicina y personal de enfermería que toman o reciben
            electrocardiogramas.
          </span>
        </div>
        <button
          className="ecg-cta ecg-cta-light"
          type="button"
          onClick={() => setIsRegistrationOpen(true)}
        >
          <Stethoscope aria-hidden="true" /> REGISTRARME GRATIS
        </button>
      </section>
      <ActiveCampaignModal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
      />
    </main>
  );
}
