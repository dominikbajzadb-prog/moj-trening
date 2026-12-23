// ODMENY: tokeny za cvičenie a aké odmeny sa za ne dajú vybrať. Dá sa upravovať priamo na GitHube.
//  - riadok s odmenou môžeš pridať, vymazať alebo zmeniť; id každej odmeny musí byť iné
//  - každá odmena sa dá vybrať iba raz; keď chceš ponúknuť novú, pridaj riadok s novým id
//  - zmena ceny neovplyvní odmeny, ktoré si už vybral
//  - zmena počtu tokenov v časti „zisk“ prepočíta aj staršie tréningy
window.ODMENY = {
  zisk: {
    trening: 10,      // za deň, v ktorom uložil aspoň toľko sérií, koľko je v „minSerii“
    minSerii: 3,
    maxZaTyzden: 4,   // koľko tréningov za týždeň sa odmeňuje, aby mal čas aj na oddych
    bonusTyzden: 10,  // navyše za druhý tréning v tom istom týždni
    bonusMesiac: 20,  // navyše za každé štyri týždne po sebe s dvomi tréningami
    trinasty: 13,     // navyše za každý trinásty tréning (13., 26., 39. …), 13 je tatovo obľúbené číslo
    cesta: 309,       // navyše za každú dokončenú Cestu na Rysy, jeden token za kilometer
    darcek: 20,       // vianočný darček na začiatok
  },

  // Ceny sú spolu 4400 tokenov: pri troch tréningoch týždenne trvá asi rok, kým si vyberie každú odmenu raz
  odmeny: [
    { id: 'kava', nazov: 'Káva v kaviarni', popis: 'Pozývam ťa na kávu.', cena: 150 },
    { id: 'film', nazov: 'Večer v kine', popis: 'Pôjdeme spolu do kina.', cena: 250 },
    { id: 'ranajky', nazov: 'Raňajky v kaviarni', popis: 'Pozývam ťa na raňajky.', cena: 350 },
    { id: 'auto', nazov: 'Umyté auto', popis: 'Umyjem ti auto zvonka aj zvnútra.', cena: 500 },
    { id: 'vecera', nazov: 'Večera v reštaurácii', popis: 'Pozývam ťa na večeru.', cena: 700 },
    { id: 'vylet', nazov: 'Celodenný výlet', popis: 'Pôjdeme spolu na výlet na celý deň.', cena: 950 },
    { id: 'zazitok', nazov: 'Zápas alebo koncert', popis: 'Kúpim nám lístky na zápas alebo koncert.', cena: 1500 },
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

  // Správa, ktorú si môže poslať po výbere odmeny. Namiesto {odmena} sa doplní jej názov.
  sprava: `Ahoj Dominik, vybral som si odmenu: {odmena}. Kedy máš čas?`,
};
