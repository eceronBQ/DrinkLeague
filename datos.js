/* =====================================================================
   DRINK LEAGUE 2026 — ARCHIVO QUE EDITA EL COMISIONADO
   ---------------------------------------------------------------------
   Todo lo que viene de Sleeper (puntos, récords, playoffs) se actualiza
   solo. Aquí solo marcas lo que Sleeper no sabe: quién pagó y a quién
   ya se le pagó un premio.

   Para marcar algo como pagado escribe la fecha entre comillas, por
   ejemplo "2026-09-05". Si no ha pagado, deja null.
   ===================================================================== */

window.DRINK_LEAGUE = {

  // Número largo que aparece en sleeper.com/leagues/XXXXXXXXXXXXXXXX
  leagueId: "1391127467401424896",

  // Enlace a la Moneypool (opcional, aparece como botón en el sitio)
  moneypoolUrl: "",

  /* ---------- INSCRIPCIONES ($2,000 + $1,500) ----------
     La llave es el usuario de Sleeper (el @ de cada manager, sin @).
     Los managers que no aparezcan aquí se muestran como "pendiente".
     Si alguien paga en partes, usa abonos (se aplican primero a la ronda 1):
       "usuario": { abonos: [{ monto: 1500, fecha: "2026-10-02" }, { monto: 900, fecha: "2026-10-09" }] }, */
  inscripciones: {
    "YurFader":        { abonos: [{ monto: 1500, fecha: "2026-10-02" }, { monto: 900, fecha: "2026-10-09" }, { monto: 1100, fecha: "2026-12-08" }] },
    "eceronMX":        { ronda1: "2026-09-15", ronda2: "2026-11-19" },  // SeaDrunks
    "binizza":         { ronda1: "2026-09-15", ronda2: "2026-11-19" },  // Wera 49ers
    "BetukaTuka":      { ronda1: "2026-09-21", ronda2: "2026-11-19" },
    "eluisft":         { ronda1: "2026-11-13", ronda2: "2026-11-13" },  // MachinGun
    "zaldoalejandra":  { ronda1: "2026-10-19", ronda2: null },  // Liquor Field
    "faithfulthebay":  { ronda1: "2026-09-16", ronda2: "2026-10-06" },  // yadepositenme
    "ggama3g":         { ronda1: "2026-09-16", ronda2: "2026-11-19" },
    "Pistoleros81":    { ronda1: "2026-09-15", ronda2: "2026-11-19" },  // Pistolero
    "jcarlos2026":     { ronda1: "2026-12-15", ronda2: "2026-12-15" },  // Los ex de la del Valle
    "AlexBrug74":      { ronda1: "2026-09-18", ronda2: "2026-11-29" },  // Lone Star Rangers
    "AlfredRCV":       { ronda1: "2026-09-15", ronda2: null },
  },

  /* ---------- PREMIO SEMANAL ($1,000, semanas 1–14) ----------
     Número de semana → fecha en que se pagó al ganador.
     Si hubo Bad Beat ($800/$200) o empate en el 1er lugar ($500 c/u), usa
     { ganador: "fecha", segundo: "fecha" }. En un empate, "ganador" es el
     equipo que aparece primero en el sitio. */
  semanales: {
    1: { ganador: "2026-09-29", segundo: "2026-09-29" },  // Bad Beat: Wera 49ers $800, ggama3g $200
    2: { ganador: "2026-09-29", segundo: "2026-09-29" },  // Empate: BetukaTuka $500, ggama3g $500
    3: "2026-09-29",                                       // Wera 49ers $1,000
    4: "2026-11-19",                                       // BetukaTuka $1,000
    5: "2026-11-19",                                       // Wera 49ers $1,000
    6: "2026-11-19",                                       // Liquor Field $1,000
    7: "2026-11-19",                                       // ggama3g $1,000
    8: "2026-11-19",                                       // Wera 49ers $1,000
    9: "2026-11-19",                                       // Wera 49ers $1,000
    10: "2026-11-19",                                      // Wera 49ers $1,000
    11: "2026-12-15",                                      // yadepositenme $1,000
    12: { ganador: "2026-12-15", segundo: "2026-12-15" },  // Bad Beat: Wera 49ers $800, ggama3g $200
    13: "2026-12-15",                                      // BetukaTuka $1,000
    14: "2026-12-16",                                      // Los ex de la del Valle $1,000
  },

  /* ---------- ADICIONALES ---------- */
  adicionales: {
    record:  null,   // Récord semanal       $2,000
    puntos:  null,   // Más puntos totales   $2,000
    baba:    null,   // Baba Bowl            $1,000
  },

  /* ---------- PLAYOFFS (lugar → fecha de pago) ---------- */
  playoffs: {
    1: null, 2: null, 3: null, 4: null, 5: null, 6: null,
  },
};
