document.addEventListener('DOMContentLoaded', () => {
  const infoPainting = document.getElementById('info-painting');
  const infoPainting1 = document.getElementById('info-painting-1');
  const infoPainting2 = document.getElementById('info-painting-2');
  const infoPainting4 = document.getElementById('info-painting-4'); 
  const infoPainting5 = document.getElementById('info-painting-5'); 
  const infoPainting6 = document.getElementById('info-painting-6'); 
  const infoPainting7 = document.getElementById('info-painting-7'); 
  const infoStatue = document.getElementById('info-statue');

  document.addEventListener('keydown', (event) => {
    if (event.key === 'e' || event.key === 'E') {
      infoPainting.setAttribute('value', "Titre : Pigeon's Egg Head\nArtiste : George Catlin\nAnnee : 1830");
      infoPainting.setAttribute('visible', true);

      infoPainting1.setAttribute('value', "Titre : Flower of the Fields\nArtiste : Odilon Redon\nAnnee : 1898");
      infoPainting1.setAttribute('visible', true);

      infoPainting2.setAttribute('value', "Titre : The Annunciation\nArtiste : Leonard de Vinci\nAnnee : 1472");
      infoPainting2.setAttribute('visible', true);

      infoPainting4.setAttribute('value', "Titre : The Cyclops\nArtiste : Nom de l'artiste\nAnnee : 202X");
      infoPainting4.setAttribute('visible', true);

      infoPainting5.setAttribute('value', "Titre : Reading\nArtiste : Julius LeBlanc Stewart\nAnnee : 1884");
      infoPainting5.setAttribute('visible', true);

      infoPainting6.setAttribute('value', "Titre : L'Innocence\nArtiste : elisabeth Louise Vigee Le Brun\nAnnee : 1787");
      infoPainting6.setAttribute('visible', true);

      infoPainting7.setAttribute('value', "Titre : Anxiety\nArtiste : Edvard Munch\nAnnee : 1894"); 
      infoPainting7.setAttribute('visible', true);

      infoStatue.setAttribute('value', "Titre : Fontaine Artemis\nArtiste : Anonyme\nepoque : Antiquite");
      infoStatue.setAttribute('visible', true);

      setTimeout(() => {
        infoPainting.setAttribute('visible', false);
        infoPainting1.setAttribute('visible', false);
        infoPainting2.setAttribute('visible', false);
        infoPainting4.setAttribute('visible', false);
        infoPainting5.setAttribute('visible', false); 
        infoPainting6.setAttribute('visible', false); 
        infoPainting7.setAttribute('visible', false); 
        infoStatue.setAttribute('visible', false);
      }, 5000);
    }
  });
});
