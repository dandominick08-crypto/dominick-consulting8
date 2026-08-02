/*
  SELECT CLIENTS
  --------------
  The logos are listed in the same chronological order as the supplied logo folder.
  Change the order number to rearrange a logo.
*/
const clientData = [
  {
    "name": "Coach",
    "order": 1,
    "logo": "assets/client-logos/01-coach.png",
    "url": "https://www.coach.com/"
  },
  {
    "name": "Richemont",
    "order": 2,
    "logo": "assets/client-logos/02-richemont.png",
    "url": "https://www.richemont.com/"
  },
  {
    "name": "LVMH",
    "order": 3,
    "logo": "assets/client-logos/03-lvmh.png",
    "url": "https://www.lvmh.com/"
  },
  {
    "name": "Tory Burch",
    "order": 4,
    "logo": "assets/client-logos/04-tory-burch.png",
    "url": "https://www.toryburch.com/"
  },
  {
    "name": "New York & Company",
    "order": 5,
    "logo": "assets/client-logos/05-new-york-and-company.png",
    "url": "https://www.nyandcompany.com/"
  },
  {
    "name": "Victoria’s Secret",
    "order": 6,
    "logo": "assets/client-logos/06-victorias-secret.png",
    "url": "https://www.victoriassecret.com/"
  },
  {
    "name": "Juicy Couture",
    "order": 7,
    "logo": "assets/client-logos/07-juicy-couture.png",
    "url": "https://juicycouture.com/"
  },
  {
    "name": "Urban Outfitters",
    "order": 8,
    "logo": "assets/client-logos/08-urban-outfitters.png",
    "url": "https://www.urbanoutfitters.com/"
  },
  {
    "name": "Sephora",
    "order": 9,
    "logo": "assets/client-logos/09-sephora.png",
    "url": "https://www.sephora.com/"
  },
  {
    "name": "La Senza",
    "order": 10,
    "logo": "assets/client-logos/10-la-senza.png",
    "url": "https://www.lasenza.com/"
  },
  {
    "name": "Stella McCartney",
    "order": 11,
    "logo": "assets/client-logos/11-stella-mccartney.png",
    "url": "https://www.stellamccartney.com/"
  },
  {
    "name": "Lucky Brand",
    "order": 12,
    "logo": "assets/client-logos/12-lucky-brand.png",
    "url": "https://www.luckybrand.com/"
  },
  {
    "name": "JCPenney",
    "order": 13,
    "logo": "assets/client-logos/13-jcpenney.png",
    "url": "https://www.jcpenney.com/"
  },
  {
    "name": "American Eagle Outfitters",
    "order": 14,
    "logo": "assets/client-logos/14-american-eagle-outfitters.png",
    "url": "https://www.ae.com/"
  },
  {
    "name": "The Estée Lauder Companies",
    "order": 15,
    "logo": "assets/client-logos/15-estee-lauder-companies.png",
    "url": "https://www.elcompanies.com/"
  },
  {
    "name": "Disney",
    "order": 16,
    "logo": "assets/client-logos/16-disney.png",
    "url": "https://thewaltdisneycompany.com/"
  },
  {
    "name": "Ann Inc.",
    "order": 17,
    "logo": "assets/client-logos/17-ann-inc.png",
    "url": "https://www.anninc.com/"
  },
  {
    "name": "Tween Brands",
    "order": 18,
    "logo": "assets/client-logos/18-tween-brands.png",
    "url": "https://www.limitedtoo.com/"
  },
  {
    "name": "Gap",
    "order": 19,
    "logo": "assets/client-logos/19-gap.png",
    "url": "https://www.gap.com/"
  },
  {
    "name": "The Children’s Place",
    "order": 20,
    "logo": "assets/client-logos/20-the-childrens-place.png",
    "url": "https://www.childrensplace.com/"
  },
  {
    "name": "Kate Spade New York",
    "order": 21,
    "logo": "assets/client-logos/21-kate-spade-new-york.png",
    "url": "https://www.katespade.com/"
  },
  {
    "name": "Calvin Klein",
    "order": 22,
    "logo": "assets/client-logos/22-calvin-klein.png",
    "url": "https://www.calvinklein.com/"
  },
  {
    "name": "Tommy Hilfiger",
    "order": 23,
    "logo": "assets/client-logos/23-tommy-hilfiger.png",
    "url": "https://www.tommy.com/"
  },
  {
    "name": "Aritzia",
    "order": 24,
    "logo": "assets/client-logos/24-aritzia.png",
    "url": "https://www.aritzia.com/"
  },
  {
    "name": "Fanatics",
    "order": 25,
    "logo": "assets/client-logos/25-fanatics.png",
    "url": "https://www.fanatics.com/"
  },
  {
    "name": "La Prairie",
    "order": 26,
    "logo": "assets/client-logos/26-la-prairie.png",
    "url": "https://www.laprairie.com/"
  },
  {
    "name": "Four Seasons Hotels and Resorts",
    "order": 27,
    "logo": "assets/client-logos/27-four-seasons.png",
    "url": "https://www.fourseasons.com/"
  },
  {
    "name": "Boden",
    "order": 28,
    "logo": "assets/client-logos/28-boden.png",
    "url": "https://www.boden.com/"
  },
  {
    "name": "Vineyard Vines",
    "order": 29,
    "logo": "assets/client-logos/29-vineyard-vines.png",
    "url": "https://www.vineyardvines.com/"
  },
  {
    "name": "Ross Dress for Less",
    "order": 30,
    "logo": "assets/client-logos/30-ross-dress-for-less.png",
    "url": "https://www.rossstores.com/"
  },
  {
    "name": "Stuart Weitzman",
    "order": 31,
    "logo": "assets/client-logos/31-stuart-weitzman.png",
    "url": "https://www.stuartweitzman.com/"
  }
];

const grid = document.querySelector('#client-grid');
if (grid) {
  clientData
    .sort((a, b) => a.order - b.order)
    .forEach(client => {
      const card = document.createElement('div');
      card.className = 'client-card reveal';
      card.setAttribute('aria-label', client.name);
      card.innerHTML = `<img src="${client.logo}" alt="${client.name}">`;
      grid.appendChild(card);
    });

  grid.querySelectorAll('.reveal').forEach(el => {
    requestAnimationFrame(() => el.classList.add('is-visible'));
  });
}
