import type { CollectionEntry } from 'astro:content';

type CardCopy = Pick<CollectionEntry<'services'>['data'], 'tagline' | 'bullets'>;

// Homepage summaries only. Service pages retain the full CMS descriptions.
const summaries: Partial<Record<string, CardCopy>> = {
  "en/personal-training": {
    "tagline": "Train with me at JD Gyms Cwmbran. I build your programme around what you want to achieve, how you train now and the days you can get to the gym.",
    "bullets": [
      "A free consultation to discuss your goals, experience and what’s held you back",
      "60-minute sessions with my full attention throughout",
      "A personal training plan with exercises and weights chosen for you",
      "I show you how to set up the equipment and correct your technique as you train",
      "Clear targets for when to add weight or increase reps",
      "Regular reviews of your lifts and measurements so we can adjust your plan",
      "Practical advice on daily activity, calories and eating habits"
    ]
  },
  "pl/personal-training": {
    "tagline": "Trenujemy razem w JD Gyms Cwmbran. Układam Twój plan od podstaw, uwzględniając cel, dotychczasowe treningi i dni, w które możesz przyjść na siłownię.",
    "bullets": [
      "Na bezpłatnej konsultacji ustalamy cel i omawiamy Twoje doświadczenie",
      "Podczas 60-minutowej sesji pracuję tylko z Tobą",
      "Indywidualny plan z ćwiczeniami i ciężarami dobranymi do Twoich możliwości",
      "Pokazuję, jak ustawić sprzęt, i na bieżąco koryguję technikę",
      "Wiesz, kiedy zwiększyć ciężar lub liczbę powtórzeń",
      "Regularnie omawiamy wyniki i pomiary, a ja dostosowuję plan",
      "Podpowiadam, jak dobrać aktywność, ustalić kalorie i zmienić nawyki żywieniowe"
    ]
  },
  "en/online-coaching": {
    "tagline": "Train independently with my support wherever you are. I design your workouts and write your personalised meal plan from scratch, with your routine and food preferences in mind.",
    "bullets": [
      "A training programme tailored to your goals, experience, equipment and schedule",
      "Specific meals and portions to suit your calorie and macronutrient targets",
      "The My PT Hub app with your plans, exercise demos, workout log and progress history",
      "Regular check-ins with feedback from me",
      "We review your weight, measurements, progress photos and training results",
      "I adjust your training and nutrition as you progress",
      "Send me exercise videos for feedback on your technique",
      "WhatsApp support between check-ins"
    ]
  },
  "pl/online-coaching": {
    "tagline": "Trenujesz samodzielnie, a ja prowadzę Cię na odległość. Od podstaw układam dla Ciebie plan treningowy i indywidualny jadłospis. Uwzględniam Twój rytm dnia i to, co lubisz jeść.",
    "bullets": [
      "Treningi dopasowane do celu, doświadczenia, dostępnego sprzętu i grafiku",
      "Konkretne posiłki i porcje dobrane do zapotrzebowania na kalorie i makroskładniki",
      "Aplikacja My PT Hub z planami, instrukcjami ćwiczeń, dziennikiem treningów i historią postępów",
      "Regularne raporty z moim komentarzem i wskazówkami",
      "Analizujemy masę ciała, obwody, zdjęcia i wyniki treningowe",
      "Na tej podstawie koryguję trening i żywienie",
      "Wysyłasz mi nagrania ćwiczeń, a ja podpowiadam, jak poprawić technikę",
      "Między raportami masz ze mną kontakt przez WhatsApp"
    ]
  },
  "en/hybrid-coaching": {
    "tagline": "Combine regular 1:1 sessions at JD Gyms Cwmbran with full online coaching. I build one personalised programme covering the sessions we do together and your independent workouts.",
    "bullets": [
      "In-person coaching on technique, weights and progression",
      "Workouts tailored to your goals, experience, equipment and schedule",
      "A personalised meal plan that fits your routine and food preferences",
      "Meals and portions matched to your calorie and macronutrient targets",
      "The My PT Hub app with your plans, exercise demos, workout log and progress history",
      "Regular check-ins to review your weight, measurements, photos and gym results",
      "I adjust your training and nutrition based on those reviews",
      "Video feedback on your technique and WhatsApp support between sessions"
    ]
  },
  "pl/hybrid-coaching": {
    "tagline": "Łączysz regularne sesje 1:1 w JD Gyms Cwmbran z pełnym prowadzeniem online. Układam jeden spójny plan, który obejmuje treningi ze mną i te, które wykonujesz samodzielnie.",
    "bullets": [
      "Na żywo pracujemy nad techniką, doborem ciężaru i progresją",
      "Treningi dopasowane do celu, doświadczenia, sprzętu i grafiku",
      "Indywidualny jadłospis uwzględniający Twój rytm dnia i ulubione produkty",
      "Posiłki i porcje dobrane do zapotrzebowania na kalorie i makroskładniki",
      "Aplikacja My PT Hub z planami, instrukcjami ćwiczeń, dziennikiem treningów i historią postępów",
      "Regularnie analizuję Twoje raporty, masę ciała, obwody, zdjęcia i wyniki treningów",
      "Na podstawie postępów koryguję trening i żywienie",
      "Między sesjami oceniam technikę z nagrań i odpowiadam na pytania przez WhatsApp"
    ]
  }
};

export function homeCardCopy({ slug, data }: CollectionEntry<'services'>): CardCopy {
  return summaries[slug] ?? { tagline: data.tagline, bullets: data.bullets.slice(0, 3) };
}
