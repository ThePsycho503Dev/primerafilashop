export interface TicketTier {
  name: string;
  price: number;
  fee: number;
  available: number;
}

export interface PrimeraFilaEvent {
  slug: string;
  country: "GT" | "SV";
  status: "upcoming" | "past";
  title: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  currency: "Q" | "$";
  startingPrice: number;
  categoryBadge?: string;
  image: string;
  description: string;
  sections: TicketTier[];
}

export const EVENTS: PrimeraFilaEvent[] = [
  // GUATEMALA - UPCOMING
  {
    slug: "shuttle-to-los-tigres-el-norte-2026",
    country: "GT",
    status: "upcoming",
    title: "SHUTTLE TO LOS TIGRES EL NORTE 2026",
    date: "sábado, 19 de diciembre de 2026",
    time: "5:00 pm",
    venue: "Puntos de Encuentro",
    city: "Ciudad de Guatemala",
    currency: "Q",
    startingPrice: 115,
    categoryBadge: "Shuttle",
    image: "/images/events/shuttle-tigres-gt.webp",
    description:
      "Transporte oficial ida y vuelta hacia Estadio Cementos Progreso para el concierto de Los Tigres del Norte. Salidas desde puntos autorizados.",
    sections: [
      { name: "Shuttle Ida y Vuelta", price: 115, fee: 15, available: 50 },
    ],
  },
  {
    slug: "los-tigres-del-norte-el-norte-es-mas-alla-de-la-frontera-tour-2026",
    country: "GT",
    status: "upcoming",
    title: "Los Tigres Del Norte | El Norte es Más allá de la Frontera Tour 2026",
    date: "sábado, 19 de diciembre de 2026",
    time: "8:00 pm",
    venue: "Estadio Cementos Progreso",
    city: "Ciudad de Guatemala",
    currency: "Q",
    startingPrice: 190,
    image: "/images/events/tigres-gt.webp",
    description:
      "Los Tigres del Norte regresan a Guatemala con su gira 'El Norte es Más allá de la Frontera Tour 2026' en el Estadio Cementos Progreso.",
    sections: [
      { name: "General", price: 190, fee: 25, available: 100 },
      { name: "Preferencia", price: 390, fee: 40, available: 100 },
      { name: "Tribuna", price: 590, fee: 60, available: 100 },
      { name: "VIP", price: 990, fee: 95, available: 80 },
      { name: "Mesa Amex / Primera Fila", price: 1490, fee: 140, available: 40 },
    ],
  },
  {
    slug: "shuttle-to-shakira-las-mujeres-ya-no-lloran-world-tour-2027",
    country: "GT",
    status: "upcoming",
    title: "SHUTTLE TO SHAKIRA | LAS MUJERES YA NO LLORAN WORLD TOUR 2027 23/01",
    date: "sábado, 23 de enero de 2027",
    time: "12:00 pm",
    venue: "Cayala, Tikal Futura & Pradera Vistares",
    city: "Ciudad de Guatemala",
    currency: "Q",
    startingPrice: 135,
    categoryBadge: "Shuttle",
    image: "/images/events/shuttle-shakira-gt.png",
    description:
      "Servicio de shuttle oficial ida y vuelta para el concierto de Shakira el 23 de enero de 2027. Puntos de salida: Cayalá, Tikal Futura y Pradera Vistares.",
    sections: [
      { name: "Shuttle Cayalá", price: 135, fee: 15, available: 50 },
      { name: "Shuttle Tikal Futura", price: 135, fee: 15, available: 50 },
      { name: "Shuttle Pradera Vistares", price: 135, fee: 15, available: 50 },
    ],
  },
  {
    slug: "shakira-las-mujeres-ya-no-lloran-world-tour-2027",
    country: "GT",
    status: "upcoming",
    title: "Shakira | Las Mujeres Ya No Lloran World Tour 2027 23/01",
    date: "sábado, 23 de enero de 2027",
    time: "8:00 pm",
    venue: "Estadio Cementos Progreso",
    city: "Ciudad de Guatemala",
    currency: "Q",
    startingPrice: 690,
    image: "/images/events/shakira-23-gt.png",
    description:
      "Shakira llega a Guatemala con 'Las Mujeres Ya No Lloran World Tour 2027' en el Estadio Cementos Progreso. Primera fecha: sábado 23 de enero de 2027.",
    sections: [
      { name: "General", price: 690, fee: 70, available: 100 },
      { name: "Preferencia", price: 1090, fee: 110, available: 100 },
      { name: "Tribuna", price: 1490, fee: 150, available: 80 },
      { name: "VIP", price: 1990, fee: 195, available: 60 },
      { name: "Primera Fila", price: 2590, fee: 250, available: 40 },
    ],
  },
  {
    slug: "shakira-las-mujeres-ya-no-lloran-world-tour-2027-2401",
    country: "GT",
    status: "upcoming",
    title: "Shakira | Las Mujeres Ya No Lloran World Tour 2027 24/01",
    date: "domingo, 24 de enero de 2027",
    time: "8:00 pm",
    venue: "Estadio Cementos Progreso",
    city: "Ciudad de Guatemala",
    currency: "Q",
    startingPrice: 690,
    image: "/images/events/shakira-24-gt.png",
    description:
      "Segunda fecha de Shakira en Guatemala con 'Las Mujeres Ya No Lloran World Tour 2027' en el Estadio Cementos Progreso.",
    sections: [
      { name: "General", price: 690, fee: 70, available: 100 },
      { name: "Preferencia", price: 1090, fee: 110, available: 100 },
      { name: "Tribuna", price: 1490, fee: 150, available: 80 },
      { name: "VIP", price: 1990, fee: 195, available: 60 },
      { name: "Primera Fila", price: 2590, fee: 250, available: 40 },
    ],
  },
  {
    slug: "shuttle-to-shakira-las-mujeres-ya-no-lloran-world-tour-2027-2401",
    country: "GT",
    status: "upcoming",
    title: "SHUTTLE TO SHAKIRA | LAS MUJERES YA NO LLORAN WORLD TOUR 2027 24/01",
    date: "domingo, 24 de enero de 2027",
    time: "8:00 pm",
    venue: "Cayala, Tikal Futura & Pradera Vistares",
    city: "Ciudad de Guatemala",
    currency: "Q",
    startingPrice: 135,
    categoryBadge: "Shuttle",
    image: "/images/events/shuttle-shakira-gt.png",
    description:
      "Servicio de shuttle oficial ida y vuelta para el concierto de Shakira el 24 de enero de 2027.",
    sections: [
      { name: "Shuttle Cayalá", price: 135, fee: 15, available: 50 },
      { name: "Shuttle Tikal Futura", price: 135, fee: 15, available: 50 },
      { name: "Shuttle Pradera Vistares", price: 135, fee: 15, available: 50 },
    ],
  },
  {
    slug: "sin-bandera-l-escenas-tour-2027",
    country: "GT",
    status: "upcoming",
    title: "Sin Bandera | Escenas Tour 2027",
    date: "jueves, 11 de febrero de 2027",
    time: "8:00 pm",
    venue: "Forum Majadas",
    city: "Ciudad de Guatemala",
    currency: "Q",
    startingPrice: 390,
    image: "/images/events/sin-bandera-gt.webp",
    description:
      "Sin Bandera presenta 'Escenas Tour 2027' en Forum Majadas, Ciudad de Guatemala.",
    sections: [
      { name: "General", price: 390, fee: 40, available: 100 },
      { name: "VIP", price: 690, fee: 70, available: 80 },
      { name: "Primera Fila", price: 990, fee: 95, available: 40 },
    ],
  },
  {
    slug: "jerry-rivera-tour-2027",
    country: "GT",
    status: "upcoming",
    title: "Jerry Rivera | Tour 2027",
    date: "viernes, 16 de abril de 2027",
    time: "8:00 pm",
    venue: "Forum Majadas",
    city: "Ciudad de Guatemala",
    currency: "Q",
    startingPrice: 390,
    image: "/images/events/jerry-rivera-gt.webp",
    description:
      "El Niño de la Salsa, Jerry Rivera, llega a Forum Majadas en Ciudad de Guatemala con todos sus éxitos.",
    sections: [
      { name: "General", price: 390, fee: 40, available: 100 },
      { name: "VIP", price: 690, fee: 70, available: 80 },
      { name: "Primera Fila", price: 990, fee: 95, available: 40 },
    ],
  },

  // EL SALVADOR - UPCOMING
  {
    slug: "maluma-loco-x-volver-world-tour-2027",
    country: "SV",
    status: "upcoming",
    title: "Maluma | Loco x Volver World Tour 2027",
    date: "viernes, 30 de abril de 2027",
    time: "8:00 pm",
    venue: "Estadio Cuscatlán",
    city: "San Salvador",
    currency: "$",
    startingPrice: 40,
    image: "/images/events/maluma-sv.png",
    description:
      "Maluma llega a El Salvador con su gira mundial 'Loco x Volver World Tour 2027' en el Estadio Cuscatlán.",
    sections: [
      { name: "General", price: 40, fee: 5, available: 100 },
      { name: "Preferencial", price: 75, fee: 8, available: 100 },
      { name: "Tribuna", price: 110, fee: 10, available: 80 },
      { name: "VIP", price: 150, fee: 15, available: 60 },
      { name: "Primera Fila", price: 200, fee: 20, available: 40 },
    ],
  },

  // EL SALVADOR - PAST
  {
    slug: "cultura-profetica-tour-2026-sv",
    country: "SV",
    status: "past",
    title: "Cultura Profética | Tour 2026",
    date: "domingo, 1 de noviembre de 2026",
    time: "8:00 pm",
    venue: "Be Sport Nuevo Cuscatlán",
    city: "Nuevo Cuscatlán",
    currency: "$",
    startingPrice: 35,
    image: "/images/events/cultura-profetica-sv.webp",
    description: "Cultura Profética en vivo en Be Sport Nuevo Cuscatlán.",
    sections: [
      { name: "General", price: 35, fee: 4, available: 0 },
      { name: "VIP", price: 115, fee: 10, available: 0 },
    ],
  },
  {
    slug: "jorge-drexler-gira-taraca-2026-sv",
    country: "SV",
    status: "past",
    title: "Jorge Drexler | Gira Taracá 2026",
    date: "martes, 8 de septiembre de 2026",
    time: "8:00 pm",
    venue: "Complejo Cuscatlán",
    city: "San Salvador",
    currency: "$",
    startingPrice: 65,
    image: "/images/events/jorge-drexler-sv.webp",
    description: "Jorge Drexler presenta Gira Taracá 2026 en Complejo Cuscatlán.",
    sections: [
      { name: "General", price: 65, fee: 6, available: 0 },
      { name: "VIP", price: 115, fee: 10, available: 0 },
    ],
  },
  {
    slug: "kris-r-el-trap-de-kolombia-tour-2026",
    country: "SV",
    status: "past",
    title: "Kris R | El Trap de Kolombia Tour 2026",
    date: "viernes, 4 de septiembre de 2026",
    time: "8:00 pm",
    venue: "Chatos La Mascota",
    city: "San Salvador",
    currency: "$",
    startingPrice: 35,
    image: "/images/events/kris-r-sv.webp",
    description: "Kris R en vivo en Chatos La Mascota.",
    sections: [{ name: "General", price: 35, fee: 4, available: 0 }],
  },
  {
    slug: "yandel-sinfonico-meet-greet",
    country: "SV",
    status: "past",
    title: "Yandel | Sinfónico Meet & Greet",
    date: "viernes, 28 de agosto de 2026",
    time: "9:30 pm",
    venue: "Estadio Cuscatlán",
    city: "San Salvador",
    currency: "$",
    startingPrice: 170,
    image: "/images/events/yandel-mg-sv.webp",
    description: "Experiencia Meet & Greet con Yandel Sinfónico.",
    sections: [{ name: "Meet & Greet", price: 170, fee: 15, available: 0 }],
  },
  {
    slug: "yandel-sinfonico-tour-2026",
    country: "SV",
    status: "past",
    title: "Yandel | Sinfónico Tour 2026",
    date: "viernes, 28 de agosto de 2026",
    time: "9:30 pm",
    venue: "Estadio Cuscatlán",
    city: "San Salvador",
    currency: "$",
    startingPrice: 20,
    image: "/images/events/yandel-sv.webp",
    description: "Yandel Sinfónico Tour 2026 en el Estadio Cuscatlán.",
    sections: [
      { name: "General", price: 20, fee: 3, available: 0 },
      { name: "Primera Fila", price: 200, fee: 20, available: 0 },
    ],
  },
];

export function getEventsByCountry(country: "GT" | "SV") {
  return EVENTS.filter((e) => e.country === country);
}

export function getEventBySlug(slug: string) {
  return EVENTS.find((e) => e.slug === slug);
}
