export interface TheoryInfo {
  id: string
  name: string
  color: string
  position: [number, number, number]
  level: number
  depth: "mekaniskt" | "dynamiskt" | "dialektiskt"
  description: string
  keyPoints: string[]
  theorists?: string[]
}

export interface LevelInfo {
  level: number
  name: string
  description: string
}

export const LEVELS: LevelInfo[] = [
  {
    level: 0,
    name: "Nivå 0",
    description: "Ingen reflektion över lärandet. Kumulativt lärande.",
  },
  {
    level: 1,
    name: "Nivå 1",
    description: "Läroprocess, men ingen reflektion. Try and error. Kumulativt lärande.",
  },
  {
    level: 2,
    name: "Nivå 2",
    description: "Läroprocessen reflekteras. 2a. Reproduktion av stoff. 2b. Produktion av stoff.",
  },
  {
    level: 3,
    name: "Nivå 3",
    description: "Metareflekterande lärande (personlig kris, vision, förändring av villkor). Reflekterar över reflektionen av läroprocessen.",
  },
  {
    level: 4,
    name: "Nivå 4",
    description: "Överskridande av lärande 3. Det handlar om att man reflekterar över sin reflektion som reflekterande ens läroprocess.",
  },
]

export const DEPTHS = {
  mekaniskt: {
    name: "Mekaniskt lärande",
    description: "Läroprocess från, i en riktning, betingning. Från subjekt till ett objekt.",
  },
  dynamiskt: {
    name: "Dynamiskt lärande",
    description: "Läroprocess med växelverkan och ömsesidig korrigering.",
  },
  dialektiskt: {
    name: "Dialektiskt lärande",
    description: "Dynamisk läroprocess med överskridande moment, aha-upplevelse.",
  },
}
