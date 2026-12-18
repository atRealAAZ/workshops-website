/**
 * Alles wat per site verschilt staat hier. Pas dit aan voor livegang.
 */
export const site = {
  name: 'Meemaken',
  tagline: 'Interactieve workshops over de digitale samenleving',
  owner: 'Arthur Zwartsenberg',
  // Persoonlijke site van de eigenaar; gelinkt vanaf /over/ en in de schema-data.
  ownerUrl: 'https://www.arthurzwartsenberg.com',

  // Het volledige domein, zonder slash aan het eind, bijv. 'https://meemaken.nl'.
  // Zolang dit leeg is, komen er geen canonieke links en geen sitemap in de
  // build: met een verkeerd domein vertel je Google het verkeerde adres.
  url: 'https://meemaken.nl',

  contactEmail: 'hallo@meemaken.nl',

  // Het formulier gaat via Web3Forms naar de Gmail waar de key bij hoort.
  // De key is bedoeld om openbaar te zijn. Maak formEndpoint leeg om terug te
  // vallen op het mailprogramma van de bezoeker.
  formEndpoint: 'https://api.web3forms.com/submit',
  formKey: '0bb3210a-2fde-4c9e-ad3c-6a3102c582d1',
  formDienst: 'Web3Forms',
};
