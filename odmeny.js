// ODMENY: tokeny za cvičenie a čo sa za ne dá kúpiť. Dá sa upravovať priamo na GitHube.
//  - riadok s odmenou môžeš pridať, vymazať alebo zmeniť; id každej odmeny musí byť iné
//  - zmena ceny neovplyvní odmeny, ktoré si už kúpil
//  - zmena počtu tokenov v časti „zisk“ prepočíta aj staršie tréningy
window.ODMENY = {
  zisk: {
    trening: 10,      // za deň, v ktorom uložil aspoň toľko sérií, koľko je v „minSerii“
    minSerii: 3,
    maxZaTyzden: 3,   // koľko tréningov za týždeň sa odmeňuje, aby mal čas aj na oddych
    bonusTyzden: 10,  // navyše za druhý tréning v tom istom týždni
    bonusMesiac: 20,  // navyše za každé štyri týždne po sebe s dvomi tréningami
    trinasty: 13,     // navyše za trinásty tréning, 13 je tatovo obľúbené číslo
    cesta: 309,       // navyše za každú dokončenú Cestu na Rysy, jeden token za kilometer
    darcek: 20,       // vianočný darček na začiatok
  },

  odmeny: [
    { id: 'kava', nazov: 'Káva s Dominikom', popis: 'Platí Dominik. Koláč je v cene.', cena: 40 },
    { id: 'film', nazov: 'Filmový večer', popis: 'Film vyberáš ty, Dominik donesie niečo pod zub.', cena: 60 },
    { id: 'ranajky', nazov: 'Raňajky s Dominikom', popis: 'Doma alebo vonku, ako si povieš.', cena: 80 },
    { id: 'auto', nazov: 'Umyté auto', popis: 'Dominik ho umyje a povysáva.', cena: 120 },
    { id: 'vecera', nazov: 'Večera od Dominika', popis: 'Jedlo si vyberieš, Dominik ho uvarí.', cena: 150 },
    { id: 'vylet', nazov: 'Spoločný výlet', popis: 'Na jeden deň, kam budeš chcieť.', cena: 250 },
    { id: 'zazitok', nazov: 'Veľký zážitok', popis: 'Zápas, koncert alebo kúpele. Vyberáš ty.', cena: 500 },
  ],

  // Minihry „Chyť trénera“ a „Naháňačka“, o tokeny sa dajú hrať iba v deň, keď cvičil
  hra: {
    zapnuta: true,   // false hry úplne skryje
    pokusov: 1,      // koľko hier o tokeny za deň; pri 2 si môže zahrať každú raz
    nekonecna: true, // hranie bez tokenov kedykoľvek, zapisuje sa najlepšie skóre
    velkaVyhra: 10,  // 18 až 20 zásahov alebo beh bez zakopnutia
    vyhra: 5,        // 14 až 17 zásahov alebo dobehnutý tréner
    prehra: 5,       // koľko tokenov stratí po slabej hre
  },

  // Správa, ktorú si môže poslať po kúpe odmeny. Namiesto {odmena} sa doplní jej názov.
  sprava: `Ahoj Dominik, za cvičenie som si vybral odmenu: {odmena}. Kedy máš čas?`,
};
