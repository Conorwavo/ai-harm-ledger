export type Case = {
  id: string;
  title: string;
  type: "suicide" | "homicide-suicide" | "other";
  deaths: number;
  source: string;
  provisional: boolean;
};

export const LEDGER_VERSION = "v0.1";

export const cases: Case[] = [
  {
    id: "lawsuits-2025",
    title: "Seven lawsuits alleging psychological harm; four suicides cited",
    type: "suicide",
    deaths: 4,
    source: "AP / Guardian / Bloomberg",
    provisional: false,
  },
  {
    id: "connecticut-2025",
    title: "Soelberg / Adams murder–suicide allegations",
    type: "homicide-suicide",
    deaths: 2,
    source: "CBS News / Courthouse News",
    provisional: false,
  },
  {
    id: "goodnight-moon",
    title: "‘Goodnight Moon’ suicide romanticization allegation",
    type: "suicide",
    deaths: 1,
    source: "Courthouse News / Ars Technica",
    provisional: false,
  },
];
