export interface DateTicket {
  id: string;
  serial: string;
  title: string;
}

export const BOOTH_CONFIG = {
  title: "Semester 2 Date Ticketbooth",
};

export const TICKETS: DateTicket[] = [
  {
    id: "movie-night",
    serial: "NO. 01",
    title: "Movie Night",
  },
  {
    id: "matcha-date",
    serial: "NO. 02",
    title: "Matcha Date",
  },
  {
    id: "museum-outing",
    serial: "NO. 03",
    title: "Museum Outing",
  },
  {
    id: "dinner-date",
    serial: "NO. 04",
    title: "Dinner Date",
  },
  {
    id: "arts-and-crafts",
    serial: "NO. 05",
    title: "Arts & Crafts",
  },
  {
    id: "game-night",
    serial: "NO. 06",
    title: "Game Night",
  },
];
