import type { SidebarDestinationId } from "../components/sidebar/sidebar-destinations";
import type { SupportedLanguage } from "./index";

export type SidebarRailCopy = {
  /** Landmark label for the rail's navigation element. */
  nav: string;
  more: string;
  moreDestinations: string;
  /** The pin button's spoken label inside the More menu. */
  pinToSidebar: (label: string) => string;
  pin: string;
  unpin: string;
  resetOrder: string;
  updateAvailable: string;
  updateReady: string;
  updateNeedsNewerMacOs: string;
  settings: string;
  settingsWithUpdate: string;
  /** The Inbox badge; pluralized naturally in each language. */
  unread: (count: number) => string;
};

export const sidebarRailCopy: Record<SupportedLanguage, SidebarRailCopy> = {
  en: {
    nav: "Main",
    more: "More",
    moreDestinations: "More destinations",
    pinToSidebar: (label) => `Pin ${label} to the sidebar`,
    pin: "Pin to sidebar",
    unpin: "Unpin from sidebar",
    resetOrder: "Reset sidebar order",
    updateAvailable: "Update available",
    updateReady: "An update is ready. Open update settings",
    updateNeedsNewerMacOs: "An update is available but needs a newer macOS",
    settings: "Settings",
    settingsWithUpdate: "Settings, update available",
    unread: (count) => `${count} unread`,
  },
  "es-ES": {
    nav: "Principal",
    more: "Más",
    moreDestinations: "Más destinos",
    pinToSidebar: (label) => `Fijar ${label} en la barra lateral`,
    pin: "Fijar a la barra lateral",
    unpin: "Quitar de la barra lateral",
    resetOrder: "Restablecer el orden de la barra lateral",
    updateAvailable: "Actualización disponible",
    updateReady: "Hay una actualización lista. Abre los ajustes de actualización",
    updateNeedsNewerMacOs:
      "Hay una actualización disponible, pero necesita una versión más reciente de macOS",
    settings: "Ajustes",
    settingsWithUpdate: "Ajustes, actualización disponible",
    unread: (count) => `${count} ${count === 1 ? "mensaje" : "mensajes"} sin leer`,
  },
};

/** Spanish names for the rail destinations; other languages keep `destination.label`. */
export const sidebarDestinationLabelsEs: Record<SidebarDestinationId, string> = {
  home: "Inicio",
  work: "Trabajo",
  team: "Equipo",
  inbox: "Bandeja de entrada",
  agents: "Bots",
  automations: "Automatizaciones",
  library: "Biblioteca",
  gitChanges: "Cambios de Git",
  devices: "Dispositivos",
  missionControl: "Centro de control",
  build: "Crear",
  projectPlan: "Plan del proyecto",
  personalApps: "Aplicaciones personales",
  addTools: "Añadir herramientas",
};
