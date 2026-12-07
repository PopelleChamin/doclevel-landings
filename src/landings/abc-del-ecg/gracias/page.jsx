import { useEffect } from "react";
import {
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  MessageCircle,
} from "lucide-react";

import doclevelLogo from "../../../../public/imgs-logos/doclevel-logo-blue-cropped.png";
import doctorImage from "../dr-rafael-salazar.png";
import {
  captureEcgAttribution,
  configureEcgMetaPixel,
  trackEcgLead,
  trackEcgRegistration,
} from "../tracking";
import "../styles.css";

const whatsappUrl = "https://chat.whatsapp.com/KKAJDWUeezR6itjOpEQbMh";

export default function AbcDelEcgGraciasPage() {
  useEffect(() => {
    document.title = "Último paso | ABC del ECG en urgencias | DocLevel";
    captureEcgAttribution(window.location.search);
    configureEcgMetaPixel();
    trackEcgLead();
    trackEcgRegistration();
  }, []);

  return (
    <main className="ecg-page ecg-thanks-page">
      <header className="ecg-header">
        <a
          className="ecg-logo"
          href="https://www.doclevelacademy.com/"
          aria-label="Ir a DocLevel"
        >
          <img src={doclevelLogo} alt="DocLevel" />
        </a>
        <span className="ecg-thanks-header-label">Último paso</span>
      </header>
      <section className="ecg-thanks" aria-labelledby="ecg-thanks-title">
        <div className="ecg-thanks-card">
          <div className="ecg-thanks-confirmation">
            <CheckCircle2 aria-hidden="true" /> Registro confirmado
          </div>
          <p className="ecg-section-label">
            Un paso más para recibir tu acceso
          </p>
          <h1 id="ecg-thanks-title">
            Completa tu registro: <span>entra al grupo de WhatsApp.</span>
          </h1>
          <p>
            Tu acceso se confirma al unirte al grupo oficial. Ahí recibirás la
            liga de la clase, recordatorios y cualquier actualización
            importante.
          </p>
          <a
            className="ecg-cta"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle aria-hidden="true" /> Entrar al grupo y completar mi
            registro
          </a>
          <small>
            <Check aria-hidden="true" /> Sin entrar al grupo, no recibirás la
            liga de acceso a la clase.
          </small>
          <div className="ecg-thanks-data">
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
        </div>
        <div className="ecg-thanks-doctor" aria-hidden="true">
          <div className="ecg-thanks-grid" />
          <img src={doctorImage} alt="" />
        </div>
      </section>
    </main>
  );
}
