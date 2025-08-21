"use client";

import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css"; // css default (structura)
import "./calendar.css"; // override-ul tău dark mode



export default function Page() {
  // --- FRIZERII ---
  const frizeri = [
    { id: 1, nume: "Matei Ionescu", rol: "Barber" },
    { id: 2, nume: "Andrei Popescu", rol: "Stylist" },
    { id: 3, nume: "Alex Marinescu", rol: "Colorist" },
  ];

  // --- SERVICII ---
  const servicii = [
    { id: 1, nume: "Tuns", durata: 30, pret: 60 },
    { id: 2, nume: "Coafat", durata: 45, pret: 80 },
  ];

  // --- STATE-uri ---
  const [frizerSelectat, setFrizerSelectat] = useState<any>(null);
  const [serviciuSelectat, setServiciuSelectat] = useState<any>(null);
  const [dataSelectata, setDataSelectata] = useState<Date | null>(null);
  const [oraSelectata, setOraSelectata] = useState<string | null>(null);
  const [nume, setNume] = useState("");
  const [telefon, setTelefon] = useState("");

  // --- INTERVALE ORARE ---
  const genereazaIntervale = () => {
    let intervale: string[] = [];
    let start = 9;
    let end = 18;
    for (let h = start; h <= end; h++) {
      intervale.push(`${h.toString().padStart(2, "0")}:00`);
      if (h !== end) {
        intervale.push(`${h.toString().padStart(2, "0")}:30`);
      }
    }
    return intervale;
  };

  // --- TRIMITERE SIMULATĂ ---
  const trimiteProgramare = () => {
    if (!frizerSelectat || !serviciuSelectat || !dataSelectata || !oraSelectata || !nume || !telefon) {
      alert("Te rog completează toate câmpurile!");
      return;
    }

    alert(
      `Programare trimisă:\nFrizer: ${frizerSelectat.nume}\nServiciu: ${serviciuSelectat.nume}\nData: ${dataSelectata.toDateString()}\nOra: ${oraSelectata}\nClient: ${nume}\nTelefon: ${telefon}`
    );
  };

  return (
    <div className="p-6 space-y-6 bg-gray-900 text-white min-h-screen">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        💈 Programare online
      </h1>

      {/* --- FRIZERI --- */}
      <div className="p-4 bg-gray-800 rounded-xl border border-gray-600">
        <h2 className="text-lg font-semibold mb-2">Alege frizerul</h2>
        <div className="flex gap-2">
          {frizeri.map((f) => (
            <button
              key={f.id}
              onClick={() => setFrizerSelectat(f)}
              className={`p-3 rounded-lg flex-1 ${
                frizerSelectat?.id === f.id
                  ? "bg-blue-600 text-white"
                  : "bg-gray-700 text-gray-200"
              }`}
            >
              <div className="font-bold">{f.nume}</div>
              <div className="text-sm">{f.rol}</div>
            </button>
          ))}
        </div>
      </div>

      {/* --- SERVICII --- */}
      <div className="p-4 bg-gray-800 rounded-xl border border-gray-600">
        <h2 className="text-lg font-semibold mb-2">Alege serviciul</h2>
        {servicii.map((s) => (
          <button
            key={s.id}
            onClick={() => setServiciuSelectat(s)}
            className={`block w-full text-left p-3 rounded-lg mb-2 ${
              serviciuSelectat?.id === s.id
                ? "bg-blue-600 text-white"
                : "bg-gray-700 text-gray-200"
            }`}
          >
            {s.nume} — {s.durata} min — {s.pret} lei
          </button>
        ))}
      </div>

      {/* --- CALENDAR --- */}
      <div className="p-4 bg-gray-800 rounded-xl border border-gray-600">
        <h2 className="text-lg font-semibold mb-2">Alege data</h2>
       <Calendar
          onChange={(value: Date) => setDataSelectata(value)}
          value={dataSelectata}
          selectRange={false}
          allowPartialRange={false}
          minDate={new Date()} // NU mai poți selecta zile din trecut
        />
      </div>

      {/* --- ORE --- */}
      <div className="p-4 bg-gray-800 rounded-xl border border-gray-600">
        <h2 className="text-lg font-semibold mb-2">Alege ora</h2>
        <div className="grid grid-cols-4 gap-2">
          {genereazaIntervale().map((ora, index) => (
            <button
              key={index}
              onClick={() => setOraSelectata(ora)}
              className={`p-2 rounded-lg text-center ${
                oraSelectata === ora
                  ? "bg-blue-600 text-white"
                  : "bg-gray-700 text-gray-200"
              }`}
            >
              {ora}
            </button>
          ))}
        </div>
      </div>

      {/* --- DATE CLIENT --- */}
      <div className="p-4 bg-gray-800 rounded-xl border border-gray-600">
        <h2 className="text-lg font-semibold mb-2">Date de contact</h2>
        <input
          type="text"
          placeholder="Nume complet"
          value={nume}
          onChange={(e) => setNume(e.target.value)}
          className="w-full p-2 mb-2 rounded-lg bg-gray-700 text-white"
        />
        <input
          type="tel"
          placeholder="Telefon"
          value={telefon}
          onChange={(e) => setTelefon(e.target.value)}
          className="w-full p-2 mb-2 rounded-lg bg-gray-700 text-white"
        />
      </div>

      {/* --- BUTON TRIMITE --- */}
      <button
        onClick={trimiteProgramare}
        className="w-full p-3 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold"
      >
        Confirmă programarea
      </button>
    </div>
  );
}
