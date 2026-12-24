// TRÉNINGY: tento súbor sa dá upravovať priamo na GitHube.
//
// Každý tréning je iba zoznam cvikov. Série, opakovania a váhu si cvičiaci zapisuje sám.
//  - id cviku skopíruj zo zoznamu dole, v úvodzovkách a s čiarkou na konci
//  - riadok s cvikom môžeš pridať, vymazať alebo presunúť
//  - tréningov môže byť koľko chceš, idú po sebe dokola; pole id existujúceho tréningu nemeň
//
// Hrudník: hrudstroj, bench, cinkyhrud, pecdeck
// Chrbát:  kladka, veslo, strojveslo, cinkaveslo
// Ramená:  ramstroj, ramena, upaz
// Biceps:  biceps, bicepsos, kladivo, bicepskladka
// Triceps: triceps, tricepshlava
// Brucho:  brucho, bruchostroj
// Nohy:    legpress, predkop, zakop, drep, lytka
window.TRENINGY = {
  prestavka: 90, // sekundy medzi sériami, ak cvik nemá vlastný oddych v cviky.js
  rozcvicka: '5 až 10 minút na bicykli alebo chodiacom páse',

  // Zatiaľ bez hotových tréningov. Pridanie alebo vymazanie tréningu nezmení nič, čo si už zapísal.
  // Vzor: keď z riadkov nižšie vymažeš lomky na začiatku, tréning sa ukáže na úvode.
  treningy: [
    // { id: 'A', nazov: 'Hrudník a triceps', cviky: [
    //   'hrudstroj',
    //   'cinkyhrud',
    //   'pecdeck',
    //   'triceps',
    //   'brucho',
    //   'legpress',
    // ] },
    // { id: 'B', nazov: 'Chrbát a biceps', cviky: [
    //   'kladka',
    //   'veslo',
    //   'biceps',
    //   'kladivo',
    //   'bruchostroj',
    //   'zakop',
    // ] },
    // { id: 'C', nazov: 'Ramená a celé telo', cviky: [
    //   'hrudstroj',
    //   'kladka',
    //   'ramstroj',
    //   'upaz',
    //   'brucho',
    //   'predkop',
    // ] },
  ],

  // O koľko kg sa pridáva pri cviku, ak majú stroje v posilňovni iné závažia, napríklad: legpress: 10
  krokVahy: { },
};
