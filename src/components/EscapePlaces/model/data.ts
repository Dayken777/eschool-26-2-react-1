import type { EscapePlace } from './types';
import { Moon, Cloud, Croissant, Orbit, Sprout, Mail } from "lucide-react"

export const cards: EscapePlace[] = [
  {
    id: "midnight-library",
    title: "Полночная библиотека",
    description: "Книги, которые меняют сюжет, пока ты спишь.",
    backgroundColor: "#FAB387",
    icon: Moon,
    hasButton: false,
  },
  {
    id: "cloud-station",
    title: "Станция облаков",
    description: "Следующий поезд отправляется после дождя.",
    backgroundColor: "#89B4FA",
    icon: Cloud,
    hasButton: true,
  },
  {
    id: "sleepy-bakery",
    title: "Сонная пекарня",
    description: "Тёплые булочки и ни одного срочного дела.",
    backgroundColor: "#F9E2AF",
    icon: Croissant,
    hasButton: false,
  },
  {
    id: "quiet-orbit",
    title: "Тихая орбита",
    description: "Здесь можно поставить весь мир на беззвучный.",
    backgroundColor: "#89DCEB",
    icon: Orbit,
    hasButton: true,
  },
  {
    id: "lost-garden",
    title: "Забытый сад",
    description: "Растения помнят всех, кто здесь отдыхал.",
    backgroundColor: "#A6E3A1",
    icon: Sprout,
    hasButton: false,
  },
  {
    id: "sunset-post",
    title: "Почта закатов",
    description: "Отправь немного тепла себе в следующий понедельник.",
    backgroundColor: "#F5C2E7",
    icon: Mail,
    hasButton: true,
  },
]
