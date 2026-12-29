// Site strings in the app's 8 languages. English is the fallback for any
// missing key. Keys ending in Html (and the data-i18n-html attribute) hold
// trusted markup written by us. Pick a language with ?lang=xx; otherwise the
// browser's language is used.

// Contact address shown in the footer and the privacy policy. Fill it in
// before publishing the site.
const CONTACT = 'miettegustave@gmail.com';

const LANGS = {
  fr: 'Français',
  en: 'English',
  es: 'Español',
  de: 'Deutsch',
  it: 'Italiano',
  pt: 'Português',
  zh: '简体中文',
  ja: '日本語',
};

const STRINGS = {
  en: {
    language: 'Language',
    heroTitle: 'The best croissants & baguettes in Paris',
    heroLead: 'Every award-winning bakery on one pastel map — and a little nudge when you walk past one.',
    soon: 'Coming soon',
    statBakeries: 'bakeries from contests and press',
    statCategories: 'categories',
    statSince: 'years of awards',
    statLanguages: 'languages',
    featuresTitle: 'Made for a sweet walk through Paris',
    featuresLead: 'No account, no banners: open the app and find where the winners bake.',
    f1Title: 'A pastel map of the winners',
    f1Text: 'Every bakery from the official contests and the press picks, with directions in your favourite maps app.',
    f2Title: 'Rankings, year by year',
    f2Text: 'The latest edition first; step back through past years and compare podiums.',
    f3Title: 'An alert within 200 m',
    f3Text: 'Walking past a winner? Miette lets you know: three alerts a day at most, and each bakery only once a month.',
    f4Title: 'Your tasting passport',
    f4Text: 'Snap what you ate, rate it privately, fill in each award list and share a pretty card.',
    catTitle: 'Six things worth queueing for',
    catBaguette: 'Baguette',
    catCroissant: 'Croissant',
    catGalette: 'Galette des rois',
    catFlan: 'Flan',
    catPatisserie: 'Pastry',
    catBoulangerie: 'Bakery',
    friendsTitle: 'Meet Miette & Gustave',
    friendsText:
      "Miette is a croissant with a pink beret, a striped scarf and a macaron in hand. Her friend Gustave is half baguette, half Eiffel Tower, never without his flag and his café latte. Together they know every crust worth crossing Paris for.",
    bakeTitle: 'Bake your own',
    bakeText: 'Croissant, baguette and macaron classes, plus pastry walking tours, from our partners GetYourGuide and Viator.',
    affiliate: 'Some of these are affiliate links: if you book, we may earn a small commission at no extra cost to you.',
    sourcesTitle: 'Where the rankings come from',
    sourcesText: 'Results are collected from public contest announcements and press guides:',
    independent:
      'Paris Bakery Map is an independent app, not affiliated with the City of Paris, the contest organisers or the bakeries.',
    privacy: 'Privacy policy',
    contact: 'Contact',
    home: 'Home',
    mapCredit: 'Map data © OpenStreetMap contributors · tiles by OpenFreeMap',
    pTitle: 'Privacy policy',
    pUpdated: 'Last updated: 29 December 2026',
    pBody: `
      <p>Paris Bakery Map ("the app") shows award-winning bakeries in Paris. It was built to work without collecting your personal data: there is no account, no ad network, no analytics and no server of ours that receives information about you.</p>

      <h2>What stays on your phone</h2>
      <ul>
        <li><strong>Your location.</strong> If you allow it, the app uses your location to show where you are on the map and which bakeries are near you. If you also allow location "all the time", your phone's operating system watches for the bakeries around you and the app shows a notification when you are within about 200 m of one. Your location is used on the device only; the app never sends it to us or to anyone else.</li>
        <li><strong>Your tastings.</strong> Photos you take or pick, your ratings and notes are stored only in the app's private storage on your phone. They leave your phone only when you choose to share a tasting through your phone's share menu.</li>
        <li><strong>Settings and alert history.</strong> Your language, filters, and the times you were alerted (so you get three alerts a day at most, and each bakery only once a month) are stored on your phone.</li>
      </ul>
      <p>Uninstalling the app deletes all of this. You can also delete any tasting from inside the app.</p>

      <h2>Permissions</h2>
      <ul>
        <li><strong>Location</strong> (while using the app, and optionally in the background): map position, nearby bakeries and the 200 m alerts.</li>
        <li><strong>Notifications</strong>: the 200 m alerts. They are created on your phone; no notification server is involved.</li>
        <li><strong>Camera and photos</strong>: only when you add a photo to a tasting.</li>
      </ul>
      <p>Every permission is optional. You can change it at any time in your phone's settings, and the rest of the app keeps working.</p>

      <h2>Third-party services</h2>
      <ul>
        <li><strong>Map tiles (OpenFreeMap).</strong> To draw the map, your phone downloads map images from OpenFreeMap's servers. Like any web request, this reveals your IP address and the area of the map being displayed. No identifier from the app is sent.</li>
        <li><strong>Location services of your phone.</strong> Background alerts rely on the location services built into Android (Google Play services) or iOS (Apple). These are governed by the privacy settings and policies of Google or Apple.</li>
        <li><strong>Directions.</strong> When you ask for directions, the bakery's address is handed to the maps app you choose (for example Google Maps or Apple Maps), which then applies its own privacy policy.</li>
        <li><strong>Classes and tours (GetYourGuide, Viator).</strong> Some links open these partners' websites inside the app. They are affiliate links: the partner may use cookies to know that you came from our app, and if you book we may receive a commission. We do not receive your name, payment details or booking details. Their own privacy policies apply on their sites.</li>
        <li><strong>Photos of classes and tours.</strong> The pictures of the activities are loaded from GetYourGuide's and Viator's image servers. Like any web request, this reveals your IP address to them. No identifier from the app is sent.</li>
        <li><strong>List updates (GitHub Pages).</strong> The app downloads its public list of bakeries from our site, hosted by GitHub. This reveals your IP address to GitHub. Nothing about you or your location is sent.</li>
      </ul>

      <h2>Children</h2>
      <p>The app is meant for a general audience and is not directed at children under 13. It does not knowingly collect any data from anyone.</p>

      <h2>Your rights</h2>
      <p>Because we do not collect or store personal data about you, we have nothing to access, correct or delete on our side. If you have a question about this policy, contact us at the address below.</p>

      <h2>Changes</h2>
      <p>If the app starts handling data differently, this page will be updated before that version is released, and the date above will change.</p>

      <h2>Contact</h2>
      <p><a class="contact"></a></p>`,
  },

  es: {
    language: 'Idioma',
    heroTitle: 'Los mejores croissants y baguettes de París',
    heroLead: 'Todas las panaderías premiadas en un mapa pastel, y un aviso cuando pasas cerca de una.',
    soon: 'Muy pronto',
    statBakeries: 'panaderías de concursos y prensa',
    statCategories: 'categorías',
    statSince: 'años de premios',
    statLanguages: 'idiomas',
    featuresTitle: 'Hecha para un paseo goloso por París',
    featuresLead: 'Sin cuenta y sin banners: abre la app y descubre dónde hornean los ganadores.',
    f1Title: 'Un mapa pastel de los ganadores',
    f1Text: 'Todas las panaderías de los concursos oficiales y de las selecciones de prensa, con indicaciones en tu app de mapas favorita.',
    f2Title: 'Rankings, año a año',
    f2Text: 'Primero la última edición; retrocede por los años anteriores y compara podios.',
    f3Title: 'Un aviso a menos de 200 m',
    f3Text: '¿Pasas junto a un ganador? Miette te avisa: tres avisos al día como mucho, y uno al mes por panadería.',
    f4Title: 'Tu pasaporte de catas',
    f4Text: 'Haz una foto de lo que has probado, puntúalo en privado, completa cada lista de premios y comparte una tarjeta bonita.',
    catTitle: 'Seis cosas por las que merece la pena hacer cola',
    catBaguette: 'Baguette',
    catCroissant: 'Croissant',
    catGalette: 'Galette des rois',
    catFlan: 'Flan',
    catPatisserie: 'Pastelería',
    catBoulangerie: 'Panadería',
    friendsTitle: 'Conoce a Miette y Gustave',
    friendsText:
      "Miette es un croissant con boina rosa, bufanda de rayas y un macaron en la mano. Su amigo Gustave es mitad baguette, mitad Torre Eiffel, y nunca suelta su bandera ni su café latte. Juntos conocen cada corteza por la que merece la pena cruzar París.",
    bakeTitle: 'Hornea tú mismo',
    bakeText: 'Talleres de croissant, baguette y macarons, y rutas gastronómicas de pastelería, de nuestros socios GetYourGuide y Viator.',
    affiliate: 'Algunos son enlaces de afiliado: si reservas, podemos recibir una pequeña comisión sin coste extra para ti.',
    sourcesTitle: 'De dónde salen los rankings',
    sourcesText: 'Los resultados se recogen de los anuncios públicos de los concursos y de guías de prensa:',
    independent:
      'Paris Bakery Map es una app independiente, sin relación con el Ayuntamiento de París, los organizadores de los concursos ni las panaderías.',
    privacy: 'Política de privacidad',
    contact: 'Contacto',
    home: 'Inicio',
    mapCredit: 'Datos del mapa © colaboradores de OpenStreetMap · teselas de OpenFreeMap',
    pTitle: 'Política de privacidad',
    pUpdated: 'Última actualización: 29 de diciembre de 2026',
    pBody: `
      <p>Paris Bakery Map («la app») muestra las panaderías premiadas de París. Está hecha para funcionar sin recoger tus datos personales: no hay cuenta, ni redes publicitarias, ni analítica, ni ningún servidor nuestro que reciba información sobre ti.</p>

      <h2>Lo que se queda en tu móvil</h2>
      <ul>
        <li><strong>Tu ubicación.</strong> Si lo permites, la app usa tu ubicación para mostrar dónde estás en el mapa y qué panaderías tienes cerca. Si además permites la ubicación «siempre», el sistema operativo de tu móvil vigila las panaderías de tu alrededor y la app te avisa cuando estás a unos 200 m de una. Tu ubicación solo se usa en el dispositivo; la app nunca nos la envía, ni a nosotros ni a nadie.</li>
        <li><strong>Tus catas.</strong> Las fotos que haces o eliges, tus notas y comentarios se guardan solo en el almacenamiento privado de la app en tu móvil. Solo salen de él cuando decides compartir una cata con el menú de compartir del móvil.</li>
        <li><strong>Ajustes e historial de avisos.</strong> Tu idioma, tus filtros y los momentos en que recibiste un aviso (para darte tres avisos al día como mucho, y uno al mes por panadería) se guardan en tu móvil.</li>
      </ul>
      <p>Al desinstalar la app se borra todo. También puedes borrar cualquier cata desde la propia app.</p>

      <h2>Permisos</h2>
      <ul>
        <li><strong>Ubicación</strong> (mientras usas la app y, opcionalmente, en segundo plano): posición en el mapa, panaderías cercanas y avisos a 200 m.</li>
        <li><strong>Notificaciones</strong>: los avisos a 200 m. Se crean en tu móvil; no interviene ningún servidor de notificaciones.</li>
        <li><strong>Cámara y fotos</strong>: solo cuando añades una foto a una cata.</li>
      </ul>
      <p>Todos los permisos son opcionales. Puedes cambiarlos cuando quieras en los ajustes del móvil y el resto de la app sigue funcionando.</p>

      <h2>Servicios de terceros</h2>
      <ul>
        <li><strong>Teselas del mapa (OpenFreeMap).</strong> Para dibujar el mapa, tu móvil descarga imágenes de los servidores de OpenFreeMap. Como cualquier petición web, esto revela tu dirección IP y la zona del mapa que se está mostrando. La app no envía ningún identificador.</li>
        <li><strong>Servicios de ubicación del móvil.</strong> Los avisos en segundo plano usan los servicios de ubicación integrados en Android (Google Play Services) o iOS (Apple), que se rigen por los ajustes y políticas de privacidad de Google o Apple.</li>
        <li><strong>Cómo llegar.</strong> Cuando pides indicaciones, la dirección de la panadería se pasa a la app de mapas que elijas (por ejemplo, Google Maps o Apple Maps), que aplica su propia política de privacidad.</li>
        <li><strong>Talleres y tours (GetYourGuide, Viator).</strong> Algunos enlaces abren las webs de estos socios dentro de la app. Son enlaces de afiliado: el socio puede usar cookies para saber que llegas desde nuestra app y, si reservas, podemos recibir una comisión. No recibimos tu nombre, tus datos de pago ni los de tu reserva. En sus webs se aplican sus propias políticas de privacidad.</li>
        <li><strong>Fotos de talleres y tours.</strong> Las imágenes de las actividades se cargan desde los servidores de imágenes de GetYourGuide y Viator. Como cualquier petición web, esto les revela tu dirección IP. La app no envía ningún identificador.</li>
        <li><strong>Actualización de la lista (GitHub Pages).</strong> La app descarga su lista pública de panaderías desde nuestro sitio, alojado en GitHub. Esto revela tu dirección IP a GitHub. No se envía nada sobre ti ni sobre tu ubicación.</li>
      </ul>

      <h2>Menores</h2>
      <p>La app está pensada para el público general y no está dirigida a menores de 13 años. No recoge conscientemente datos de nadie.</p>

      <h2>Tus derechos</h2>
      <p>Como no recogemos ni guardamos datos personales tuyos, no tenemos nada que consultar, corregir ni borrar por nuestra parte. Si tienes alguna pregunta sobre esta política, escríbenos a la dirección de abajo.</p>

      <h2>Cambios</h2>
      <p>Si la app empieza a tratar datos de otra forma, esta página se actualizará antes de publicar esa versión y la fecha de arriba cambiará.</p>

      <h2>Contacto</h2>
      <p><a class="contact"></a></p>`,
  },

  fr: {
    language: 'Langue',
    heroTitle: 'Les meilleurs croissants et baguettes de Paris',
    heroLead: "Toutes les boulangeries primées sur une carte pastel, et un petit coup de coude quand vous passez devant l'une d'elles.",
    soon: 'Bientôt disponible',
    statBakeries: 'boulangeries des concours et de la presse',
    statCategories: 'catégories',
    statSince: 'ans de palmarès',
    statLanguages: 'langues',
    featuresTitle: 'Pensée pour une balade gourmande dans Paris',
    featuresLead: "Sans compte, sans bannières publicitaires : ouvrez l'appli et découvrez où cuisent les lauréats.",
    f1Title: 'Une carte pastel des lauréats',
    f1Text: "Toutes les boulangeries des concours officiels et des sélections de la presse, avec l'itinéraire dans votre appli de cartes préférée.",
    f2Title: 'Des classements, année après année',
    f2Text: "L'édition la plus récente d'abord ; remontez les années passées et comparez les podiums.",
    f3Title: 'Une alerte à moins de 200 m',
    f3Text: 'Vous passez devant un lauréat ? Miette vous prévient : trois alertes par jour au maximum, et une seule par mois et par boulangerie.',
    f4Title: 'Votre passeport de dégustation',
    f4Text: 'Photographiez ce que vous avez goûté, notez-le en privé, complétez chaque palmarès et partagez une jolie carte.',
    catTitle: 'Six gourmandises pour lesquelles on fait volontiers la queue',
    catBaguette: 'Baguette',
    catCroissant: 'Croissant',
    catGalette: 'Galette des rois',
    catFlan: 'Flan',
    catPatisserie: 'Pâtisserie',
    catBoulangerie: 'Boulangerie',
    friendsTitle: 'Rencontrez Miette et Gustave',
    friendsText:
      "Miette est un croissant à béret rose, écharpe rayée et macaron à la main. Son ami Gustave, moitié baguette, moitié tour Eiffel, ne quitte jamais son drapeau ni son café latte. À eux deux, ils connaissent toutes les croûtes qui valent la traversée de Paris.",
    bakeTitle: 'Faites-les vous-même',
    bakeText: 'Des cours de croissant, de baguette et de macaron, ainsi que des balades pâtissières, proposés par nos partenaires GetYourGuide et Viator.',
    affiliate: "Certains de ces liens sont des liens d'affiliation : si vous réservez, nous pouvons percevoir une petite commission, sans frais supplémentaires pour vous.",
    sourcesTitle: "D'où viennent les classements",
    sourcesText: 'Les résultats proviennent des annonces publiques des concours et des guides de presse :',
    independent:
      "Paris Bakery Map est une application indépendante, sans lien avec la Ville de Paris, les organisateurs des concours ni les boulangeries.",
    privacy: 'Politique de confidentialité',
    contact: 'Contact',
    home: 'Accueil',
    mapCredit: 'Données cartographiques © contributeurs OpenStreetMap · tuiles par OpenFreeMap',
    pTitle: 'Politique de confidentialité',
    pUpdated: 'Dernière mise à jour : 29 décembre 2026',
    pBody: `
      <p>Paris Bakery Map (« l'application ») présente les boulangeries primées de Paris. Elle a été conçue pour fonctionner sans collecter vos données personnelles : il n'y a ni compte, ni réseau publicitaire, ni outil d'analyse, ni serveur de notre part qui reçoive des informations sur vous.</p>

      <h2>Ce qui reste sur votre téléphone</h2>
      <ul>
        <li><strong>Votre position.</strong> Si vous l'autorisez, l'application utilise votre position pour afficher où vous vous trouvez sur la carte et quelles boulangeries sont proches de vous. Si vous autorisez aussi la localisation « en permanence », le système d'exploitation de votre téléphone surveille les boulangeries autour de vous et l'application affiche une notification lorsque vous êtes à environ 200 m de l'une d'elles. Votre position est utilisée uniquement sur l'appareil ; l'application ne l'envoie jamais ni à nous ni à personne d'autre.</li>
        <li><strong>Vos dégustations.</strong> Les photos que vous prenez ou choisissez, vos notes et vos commentaires sont stockés uniquement dans l'espace privé de l'application sur votre téléphone. Ils ne le quittent que lorsque vous choisissez de partager une dégustation via le menu de partage de votre téléphone.</li>
        <li><strong>Réglages et historique des alertes.</strong> Votre langue, vos filtres et les moments où vous avez été alerté (afin de vous envoyer trois alertes par jour au maximum, et une seule par mois et par boulangerie) sont stockés sur votre téléphone.</li>
      </ul>
      <p>Désinstaller l'application supprime tout cela. Vous pouvez aussi supprimer n'importe quelle dégustation depuis l'application.</p>

      <h2>Autorisations</h2>
      <ul>
        <li><strong>Localisation</strong> (pendant l'utilisation de l'application, et en option en arrière-plan) : position sur la carte, boulangeries proches et alertes à 200 m.</li>
        <li><strong>Notifications</strong> : les alertes à 200 m. Elles sont créées sur votre téléphone ; aucun serveur de notifications n'intervient.</li>
        <li><strong>Appareil photo et photos</strong> : uniquement lorsque vous ajoutez une photo à une dégustation.</li>
      </ul>
      <p>Chaque autorisation est facultative. Vous pouvez la modifier à tout moment dans les réglages de votre téléphone, et le reste de l'application continue de fonctionner.</p>

      <h2>Services tiers</h2>
      <ul>
        <li><strong>Tuiles de carte (OpenFreeMap).</strong> Pour afficher la carte, votre téléphone télécharge des images de carte depuis les serveurs d'OpenFreeMap. Comme toute requête web, cela révèle votre adresse IP et la zone de la carte affichée. Aucun identifiant de l'application n'est envoyé.</li>
        <li><strong>Services de localisation de votre téléphone.</strong> Les alertes en arrière-plan reposent sur les services de localisation intégrés à Android (Google Play Services) ou à iOS (Apple). Ils sont régis par les paramètres et les politiques de confidentialité de Google ou d'Apple.</li>
        <li><strong>Itinéraires.</strong> Lorsque vous demandez un itinéraire, l'adresse de la boulangerie est transmise à l'application de cartes que vous choisissez (par exemple Google Maps ou Apple Maps), qui applique alors sa propre politique de confidentialité.</li>
        <li><strong>Cours et visites (GetYourGuide, Viator).</strong> Certains liens ouvrent les sites de ces partenaires dans l'application. Ce sont des liens d'affiliation : le partenaire peut utiliser des cookies pour savoir que vous venez de notre application, et si vous réservez, nous pouvons recevoir une commission. Nous ne recevons ni votre nom, ni vos moyens de paiement, ni les détails de votre réservation. Leurs propres politiques de confidentialité s'appliquent sur leurs sites.</li>
        <li><strong>Photos des cours et visites.</strong> Les images des activités sont chargées depuis les serveurs d'images de GetYourGuide et de Viator. Comme toute requête web, cela leur révèle votre adresse IP. Aucun identifiant de l'application n'est envoyé.</li>
        <li><strong>Mise à jour de la liste (GitHub Pages).</strong> L'application télécharge sa liste publique de boulangeries depuis notre site, hébergé par GitHub. Cela révèle votre adresse IP à GitHub. Rien n'est envoyé sur vous ni sur votre position.</li>
      </ul>

      <h2>Enfants</h2>
      <p>L'application s'adresse au grand public et ne vise pas les enfants de moins de 13 ans. Elle ne collecte sciemment aucune donnée, de qui que ce soit.</p>

      <h2>Vos droits</h2>
      <p>Comme nous ne collectons ni ne conservons de données personnelles vous concernant, nous n'avons rien à consulter, corriger ou supprimer de notre côté. Si vous avez une question sur cette politique, contactez-nous à l'adresse ci-dessous.</p>

      <h2>Modifications</h2>
      <p>Si l'application se met à traiter des données différemment, cette page sera mise à jour avant la sortie de cette version, et la date ci-dessus changera.</p>

      <h2>Contact</h2>
      <p><a class="contact"></a></p>`,
  },

  de: {
    language: 'Sprache',
    heroTitle: 'Die besten Croissants & Baguettes in Paris',
    heroLead: 'Alle preisgekrönten Bäckereien auf einer Pastellkarte – und ein kleiner Stups, wenn du an einer vorbeiläufst.',
    soon: 'Demnächst verfügbar',
    statBakeries: 'Bäckereien aus Wettbewerben und Presse',
    statCategories: 'Kategorien',
    statSince: 'Jahre Auszeichnungen',
    statLanguages: 'Sprachen',
    featuresTitle: 'Gemacht für einen süßen Spaziergang durch Paris',
    featuresLead: 'Ohne Konto, ohne Werbebanner: App öffnen und entdecken, wo die Sieger backen.',
    f1Title: 'Eine Pastellkarte der Gewinner',
    f1Text: 'Alle Bäckereien aus den offiziellen Wettbewerben und den Empfehlungen der Presse, mit Wegbeschreibung in deiner liebsten Karten-App.',
    f2Title: 'Ranglisten, Jahr für Jahr',
    f2Text: 'Zuerst die neueste Ausgabe; blättere durch frühere Jahre und vergleiche die Podien.',
    f3Title: 'Ein Hinweis im Umkreis von 200 m',
    f3Text: 'Du gehst an einem Gewinner vorbei? Miette sagt Bescheid: höchstens drei Hinweise am Tag und pro Bäckerei nur einer im Monat.',
    f4Title: 'Dein Verkostungspass',
    f4Text: 'Fotografiere, was du gegessen hast, bewerte es privat, vervollständige jede Preisliste und teile eine hübsche Karte.',
    catTitle: 'Sechs Dinge, für die sich das Anstehen lohnt',
    catBaguette: 'Baguette',
    catCroissant: 'Croissant',
    catGalette: 'Galette des rois',
    catFlan: 'Flan',
    catPatisserie: 'Gebäck',
    catBoulangerie: 'Bäckerei',
    friendsTitle: 'Lerne Miette & Gustave kennen',
    friendsText:
      "Miette ist ein Croissant mit rosa Baskenmütze, gestreiftem Schal und einem Macaron in der Hand. Ihr Freund Gustave ist halb Baguette, halb Eiffelturm und nie ohne Fahne und Café Latte. Zusammen kennen sie jede Kruste, für die sich der Weg durch Paris lohnt.",
    bakeTitle: 'Back selbst',
    bakeText: 'Croissant-, Baguette- und Macaron-Kurse sowie Gebäck-Rundgänge von unseren Partnern GetYourGuide und Viator.',
    affiliate: 'Einige davon sind Affiliate-Links: Wenn du buchst, erhalten wir möglicherweise eine kleine Provision – ohne Mehrkosten für dich.',
    sourcesTitle: 'Woher die Ranglisten stammen',
    sourcesText: 'Die Ergebnisse werden aus öffentlichen Wettbewerbsankündigungen und Presseführern zusammengetragen:',
    independent:
      'Paris Bakery Map ist eine unabhängige App und steht in keiner Verbindung zur Stadt Paris, zu den Wettbewerbsveranstaltern oder zu den Bäckereien.',
    privacy: 'Datenschutzerklärung',
    contact: 'Kontakt',
    home: 'Startseite',
    mapCredit: 'Kartendaten © OpenStreetMap-Mitwirkende · Kacheln von OpenFreeMap',
    pTitle: 'Datenschutzerklärung',
    pUpdated: 'Zuletzt aktualisiert: 29. Dezember 2026',
    pBody: `
      <p>Paris Bakery Map („die App“) zeigt preisgekrönte Bäckereien in Paris. Sie wurde so gebaut, dass sie ohne die Erhebung deiner personenbezogenen Daten funktioniert: Es gibt kein Konto, keine Werbenetzwerke, keine Analysen und keinen Server von uns, der Informationen über dich empfängt.</p>

      <h2>Was auf deinem Telefon bleibt</h2>
      <ul>
        <li><strong>Dein Standort.</strong> Wenn du es erlaubst, nutzt die App deinen Standort, um auf der Karte zu zeigen, wo du bist und welche Bäckereien in deiner Nähe sind. Wenn du den Standort zusätzlich „immer“ erlaubst, überwacht das Betriebssystem deines Telefons die Bäckereien in deiner Umgebung, und die App zeigt eine Benachrichtigung an, wenn du dich etwa 200 m von einer befindest. Dein Standort wird nur auf dem Gerät verwendet; die App sendet ihn niemals an uns oder an jemand anderen.</li>
        <li><strong>Deine Verkostungen.</strong> Fotos, die du aufnimmst oder auswählst, sowie deine Bewertungen und Notizen werden nur im privaten Speicher der App auf deinem Telefon abgelegt. Sie verlassen dein Telefon nur, wenn du eine Verkostung über das Teilen-Menü deines Telefons teilst.</li>
        <li><strong>Einstellungen und Hinweisverlauf.</strong> Deine Sprache, deine Filter und die Zeitpunkte, zu denen du benachrichtigt wurdest (damit du höchstens drei Hinweise am Tag und pro Bäckerei nur einen im Monat bekommst), werden auf deinem Telefon gespeichert.</li>
      </ul>
      <p>Wenn du die App deinstallierst, wird all das gelöscht. Du kannst außerdem jede Verkostung innerhalb der App löschen.</p>

      <h2>Berechtigungen</h2>
      <ul>
        <li><strong>Standort</strong> (während der Nutzung der App und optional im Hintergrund): Position auf der Karte, Bäckereien in der Nähe und die 200-m-Hinweise.</li>
        <li><strong>Benachrichtigungen</strong>: die 200-m-Hinweise. Sie werden auf deinem Telefon erzeugt; ein Benachrichtigungsserver ist nicht beteiligt.</li>
        <li><strong>Kamera und Fotos</strong>: nur, wenn du einer Verkostung ein Foto hinzufügst.</li>
      </ul>
      <p>Jede Berechtigung ist optional. Du kannst sie jederzeit in den Einstellungen deines Telefons ändern, und der Rest der App funktioniert weiter.</p>

      <h2>Dienste Dritter</h2>
      <ul>
        <li><strong>Kartenkacheln (OpenFreeMap).</strong> Um die Karte darzustellen, lädt dein Telefon Kartenbilder von den Servern von OpenFreeMap herunter. Wie bei jeder Webanfrage werden dabei deine IP-Adresse und der angezeigte Kartenbereich offengelegt. Es wird keine Kennung der App gesendet.</li>
        <li><strong>Standortdienste deines Telefons.</strong> Hinweise im Hintergrund beruhen auf den in Android (Google Play Services) oder iOS (Apple) integrierten Standortdiensten. Für diese gelten die Datenschutzeinstellungen und -richtlinien von Google bzw. Apple.</li>
        <li><strong>Wegbeschreibungen.</strong> Wenn du eine Wegbeschreibung anforderst, wird die Adresse der Bäckerei an die von dir gewählte Karten-App weitergegeben (zum Beispiel Google Maps oder Apple Maps), die dann ihre eigene Datenschutzerklärung anwendet.</li>
        <li><strong>Kurse und Touren (GetYourGuide, Viator).</strong> Einige Links öffnen die Websites dieser Partner innerhalb der App. Es handelt sich um Affiliate-Links: Der Partner kann Cookies verwenden, um zu erkennen, dass du aus unserer App kommst, und wenn du buchst, erhalten wir möglicherweise eine Provision. Wir erhalten weder deinen Namen noch Zahlungsdaten oder Buchungsdetails. Auf deren Websites gelten deren eigene Datenschutzerklärungen.</li>
        <li><strong>Fotos der Kurse und Touren.</strong> Die Bilder der Aktivitäten werden von den Bildservern von GetYourGuide und Viator geladen. Wie bei jeder Webanfrage wird ihnen dabei deine IP-Adresse offengelegt. Es wird keine Kennung der App gesendet.</li>
        <li><strong>Aktualisierung der Liste (GitHub Pages).</strong> Die App lädt ihre öffentliche Bäckereiliste von unserer Website herunter, die bei GitHub gehostet wird. Dabei wird GitHub deine IP-Adresse offengelegt. Es wird nichts über dich oder deinen Standort gesendet.</li>
      </ul>

      <h2>Kinder</h2>
      <p>Die App richtet sich an ein allgemeines Publikum und nicht an Kinder unter 13 Jahren. Sie erhebt wissentlich keine Daten von irgendjemandem.</p>

      <h2>Deine Rechte</h2>
      <p>Da wir keine personenbezogenen Daten über dich erheben oder speichern, gibt es auf unserer Seite nichts, worauf wir Zugriff gewähren, was wir berichtigen oder löschen könnten. Wenn du Fragen zu dieser Erklärung hast, kontaktiere uns unter der unten stehenden Adresse.</p>

      <h2>Änderungen</h2>
      <p>Falls die App beginnt, Daten anders zu verarbeiten, wird diese Seite vor der Veröffentlichung dieser Version aktualisiert, und das oben genannte Datum ändert sich.</p>

      <h2>Kontakt</h2>
      <p><a class="contact"></a></p>`,
  },

  it: {
    language: 'Lingua',
    heroTitle: 'I migliori croissant e baguette di Parigi',
    heroLead: "Tutte le panetterie premiate su un'unica mappa pastello, e un piccolo promemoria quando ne passi accanto a una.",
    soon: 'In arrivo',
    statBakeries: 'panetterie da concorsi e stampa',
    statCategories: 'categorie',
    statSince: 'anni di premi',
    statLanguages: 'lingue',
    featuresTitle: "Pensata per una dolce passeggiata a Parigi",
    featuresLead: "Niente account, niente banner: apri l'app e scopri dove sfornano i vincitori.",
    f1Title: 'Una mappa pastello dei vincitori',
    f1Text: "Tutte le panetterie dei concorsi ufficiali e delle selezioni della stampa, con le indicazioni nella tua app di mappe preferita.",
    f2Title: 'Classifiche, anno per anno',
    f2Text: "Prima l'edizione più recente; torna indietro negli anni passati e confronta i podi.",
    f3Title: 'Un avviso entro 200 m',
    f3Text: 'Stai passando accanto a un vincitore? Miette ti avvisa: al massimo tre avvisi al giorno e uno solo al mese per panetteria.',
    f4Title: 'Il tuo passaporto degustazioni',
    f4Text: 'Fotografa ciò che hai mangiato, valutalo in privato, completa ogni classifica dei premi e condividi una bella cartolina.',
    catTitle: 'Sei cose per cui vale la pena fare la fila',
    catBaguette: 'Baguette',
    catCroissant: 'Croissant',
    catGalette: 'Galette des rois',
    catFlan: 'Flan',
    catPatisserie: 'Pasticceria',
    catBoulangerie: 'Panetteria',
    friendsTitle: 'Conosci Miette e Gustave',
    friendsText:
      "Miette è un croissant con basco rosa, sciarpa a righe e un macaron in mano. Il suo amico Gustave è metà baguette e metà Torre Eiffel, sempre con la sua bandiera e il suo caffè latte. Insieme conoscono ogni crosta per cui vale la pena attraversare Parigi.",
    bakeTitle: 'Inforna tu stesso',
    bakeText: 'Corsi di croissant, baguette e macaron, più tour a piedi tra le pasticcerie, dei nostri partner GetYourGuide e Viator.',
    affiliate: "Alcuni di questi sono link di affiliazione: se prenoti, potremmo ricevere una piccola commissione, senza costi aggiuntivi per te.",
    sourcesTitle: 'Da dove arrivano le classifiche',
    sourcesText: 'I risultati sono raccolti dagli annunci pubblici dei concorsi e dalle guide della stampa:',
    independent:
      "Paris Bakery Map è un'app indipendente, non affiliata al Comune di Parigi, agli organizzatori dei concorsi né alle panetterie.",
    privacy: 'Informativa sulla privacy',
    contact: 'Contatti',
    home: 'Home',
    mapCredit: 'Dati della mappa © collaboratori di OpenStreetMap · tile di OpenFreeMap',
    pTitle: 'Informativa sulla privacy',
    pUpdated: 'Ultimo aggiornamento: 29 dicembre 2026',
    pBody: `
      <p>Paris Bakery Map («l'app») mostra le panetterie premiate di Parigi. È stata creata per funzionare senza raccogliere i tuoi dati personali: non ci sono account, reti pubblicitarie, analisi né alcun server nostro che riceva informazioni su di te.</p>

      <h2>Cosa resta sul tuo telefono</h2>
      <ul>
        <li><strong>La tua posizione.</strong> Se lo consenti, l'app usa la tua posizione per mostrare dove ti trovi sulla mappa e quali panetterie sono vicine a te. Se consenti anche la posizione «sempre», il sistema operativo del tuo telefono controlla le panetterie intorno a te e l'app mostra una notifica quando sei a circa 200 m da una di esse. La tua posizione viene usata solo sul dispositivo; l'app non la invia mai a noi né a nessun altro.</li>
        <li><strong>Le tue degustazioni.</strong> Le foto che scatti o scegli, le tue valutazioni e le tue note sono conservate solo nell'archivio privato dell'app sul tuo telefono. Lasciano il telefono solo quando scegli di condividere una degustazione tramite il menu di condivisione del telefono.</li>
        <li><strong>Impostazioni e cronologia degli avvisi.</strong> La tua lingua, i tuoi filtri e gli orari in cui sei stato avvisato (così da ricevere al massimo tre avvisi al giorno e uno solo al mese per panetteria) sono conservati sul tuo telefono.</li>
      </ul>
      <p>Disinstallando l'app tutto questo viene eliminato. Puoi anche eliminare qualsiasi degustazione dall'interno dell'app.</p>

      <h2>Autorizzazioni</h2>
      <ul>
        <li><strong>Posizione</strong> (durante l'uso dell'app e, facoltativamente, in background): posizione sulla mappa, panetterie vicine e avvisi a 200 m.</li>
        <li><strong>Notifiche</strong>: gli avvisi a 200 m. Vengono create sul tuo telefono; non è coinvolto alcun server di notifiche.</li>
        <li><strong>Fotocamera e foto</strong>: solo quando aggiungi una foto a una degustazione.</li>
      </ul>
      <p>Ogni autorizzazione è facoltativa. Puoi modificarla in qualsiasi momento nelle impostazioni del tuo telefono e il resto dell'app continua a funzionare.</p>

      <h2>Servizi di terze parti</h2>
      <ul>
        <li><strong>Tile della mappa (OpenFreeMap).</strong> Per disegnare la mappa, il tuo telefono scarica immagini della mappa dai server di OpenFreeMap. Come ogni richiesta web, questo rivela il tuo indirizzo IP e l'area della mappa visualizzata. Non viene inviato alcun identificativo dell'app.</li>
        <li><strong>Servizi di localizzazione del tuo telefono.</strong> Gli avvisi in background si basano sui servizi di localizzazione integrati in Android (Google Play Services) o iOS (Apple). Questi sono regolati dalle impostazioni e dalle informative sulla privacy di Google o Apple.</li>
        <li><strong>Indicazioni stradali.</strong> Quando richiedi le indicazioni, l'indirizzo della panetteria viene passato all'app di mappe che scegli (ad esempio Google Maps o Apple Maps), che poi applica la propria informativa sulla privacy.</li>
        <li><strong>Corsi e tour (GetYourGuide, Viator).</strong> Alcuni link aprono i siti web di questi partner all'interno dell'app. Sono link di affiliazione: il partner può usare cookie per sapere che arrivi dalla nostra app e, se prenoti, potremmo ricevere una commissione. Non riceviamo il tuo nome, i tuoi dati di pagamento né i dettagli della prenotazione. Sui loro siti si applicano le rispettive informative sulla privacy.</li>
        <li><strong>Foto dei corsi e tour.</strong> Le immagini delle attività vengono caricate dai server di immagini di GetYourGuide e Viator. Come ogni richiesta web, questo rivela loro il tuo indirizzo IP. Non viene inviato alcun identificativo dell'app.</li>
        <li><strong>Aggiornamento dell'elenco (GitHub Pages).</strong> L'app scarica il suo elenco pubblico di panetterie dal nostro sito, ospitato da GitHub. Questo rivela il tuo indirizzo IP a GitHub. Non viene inviato nulla su di te né sulla tua posizione.</li>
      </ul>

      <h2>Minori</h2>
      <p>L'app è pensata per un pubblico generale e non è rivolta ai minori di 13 anni. Non raccoglie consapevolmente dati da nessuno.</p>

      <h2>I tuoi diritti</h2>
      <p>Poiché non raccogliamo né conserviamo dati personali su di te, da parte nostra non c'è nulla da consultare, correggere o eliminare. Se hai domande su questa informativa, contattaci all'indirizzo qui sotto.</p>

      <h2>Modifiche</h2>
      <p>Se l'app inizierà a trattare i dati in modo diverso, questa pagina verrà aggiornata prima del rilascio di quella versione e la data qui sopra cambierà.</p>

      <h2>Contatti</h2>
      <p><a class="contact"></a></p>`,
  },

  pt: {
    language: 'Idioma',
    heroTitle: 'Os melhores croissants e baguetes de Paris',
    heroLead: 'Todas as padarias premiadas em um mapa pastel, e um empurrãozinho quando você passa perto de uma.',
    soon: 'Em breve',
    statBakeries: 'padarias de concursos e da imprensa',
    statCategories: 'categorias',
    statSince: 'anos de prêmios',
    statLanguages: 'idiomas',
    featuresTitle: 'Feito para um passeio doce por Paris',
    featuresLead: 'Sem conta, sem banners: abra o app e descubra onde os vencedores assam.',
    f1Title: 'Um mapa pastel dos vencedores',
    f1Text: 'Todas as padarias dos concursos oficiais e das seleções da imprensa, com rotas no seu app de mapas favorito.',
    f2Title: 'Rankings, ano a ano',
    f2Text: 'Primeiro a edição mais recente; volte pelos anos anteriores e compare os pódios.',
    f3Title: 'Um aviso a 200 m',
    f3Text: 'Passando por um vencedor? A Miette avisa você: no máximo três avisos por dia e só um por mês por padaria.',
    f4Title: 'Seu passaporte de degustações',
    f4Text: 'Fotografe o que você comeu, avalie em particular, complete cada lista de prêmios e compartilhe um cartão lindo.',
    catTitle: 'Seis coisas pelas quais vale a pena entrar na fila',
    catBaguette: 'Baguete',
    catCroissant: 'Croissant',
    catGalette: 'Galette des rois',
    catFlan: 'Flan',
    catPatisserie: 'Confeitaria',
    catBoulangerie: 'Padaria',
    friendsTitle: 'Conheça Miette e Gustave',
    friendsText:
      "Miette é um croissant de boina rosa, cachecol listrado e um macaron na mão. Seu amigo Gustave é metade baguete, metade Torre Eiffel, e nunca larga a bandeira nem o café latte. Juntos, conhecem cada casquinha que vale atravessar Paris.",
    bakeTitle: 'Asse o seu',
    bakeText: 'Aulas de croissant, baguete e macaron, além de passeios a pé por confeitarias, de nossos parceiros GetYourGuide e Viator.',
    affiliate: 'Alguns desses links são de afiliados: se você reservar, podemos receber uma pequena comissão, sem custo extra para você.',
    sourcesTitle: 'De onde vêm os rankings',
    sourcesText: 'Os resultados são coletados de anúncios públicos de concursos e de guias da imprensa:',
    independent:
      'Paris Bakery Map é um app independente, sem vínculo com a Prefeitura de Paris, com os organizadores dos concursos ou com as padarias.',
    privacy: 'Política de privacidade',
    contact: 'Contato',
    home: 'Início',
    mapCredit: 'Dados do mapa © colaboradores do OpenStreetMap · tiles do OpenFreeMap',
    pTitle: 'Política de privacidade',
    pUpdated: 'Última atualização: 29 de dezembro de 2026',
    pBody: `
      <p>O Paris Bakery Map ("o app") mostra padarias premiadas em Paris. Ele foi criado para funcionar sem coletar seus dados pessoais: não há conta, redes de publicidade, análises nem qualquer servidor nosso que receba informações sobre você.</p>

      <h2>O que fica no seu celular</h2>
      <ul>
        <li><strong>Sua localização.</strong> Se você permitir, o app usa sua localização para mostrar onde você está no mapa e quais padarias estão perto de você. Se você também permitir a localização "o tempo todo", o sistema operacional do seu celular monitora as padarias ao seu redor e o app mostra uma notificação quando você está a cerca de 200 m de uma delas. Sua localização é usada somente no dispositivo; o app nunca a envia para nós nem para ninguém.</li>
        <li><strong>Suas degustações.</strong> As fotos que você tira ou escolhe, suas avaliações e anotações ficam armazenadas apenas no armazenamento privado do app no seu celular. Elas só saem do celular quando você escolhe compartilhar uma degustação pelo menu de compartilhamento do aparelho.</li>
        <li><strong>Configurações e histórico de avisos.</strong> Seu idioma, seus filtros e os horários em que você foi avisado (para que você receba no máximo três avisos por dia e só um por mês por padaria) ficam armazenados no seu celular.</li>
      </ul>
      <p>Desinstalar o app apaga tudo isso. Você também pode apagar qualquer degustação de dentro do app.</p>

      <h2>Permissões</h2>
      <ul>
        <li><strong>Localização</strong> (durante o uso do app e, opcionalmente, em segundo plano): posição no mapa, padarias próximas e avisos a 200 m.</li>
        <li><strong>Notificações</strong>: os avisos a 200 m. Elas são criadas no seu celular; nenhum servidor de notificações está envolvido.</li>
        <li><strong>Câmera e fotos</strong>: somente quando você adiciona uma foto a uma degustação.</li>
      </ul>
      <p>Todas as permissões são opcionais. Você pode alterá-las a qualquer momento nas configurações do celular, e o restante do app continua funcionando.</p>

      <h2>Serviços de terceiros</h2>
      <ul>
        <li><strong>Tiles do mapa (OpenFreeMap).</strong> Para desenhar o mapa, seu celular baixa imagens do mapa dos servidores do OpenFreeMap. Como qualquer requisição web, isso revela seu endereço IP e a área do mapa exibida. Nenhum identificador do app é enviado.</li>
        <li><strong>Serviços de localização do seu celular.</strong> Os avisos em segundo plano dependem dos serviços de localização integrados ao Android (Google Play Services) ou ao iOS (Apple). Eles são regidos pelas configurações e políticas de privacidade do Google ou da Apple.</li>
        <li><strong>Rotas.</strong> Quando você pede uma rota, o endereço da padaria é repassado ao app de mapas que você escolher (por exemplo, Google Maps ou Apple Maps), que então aplica a própria política de privacidade.</li>
        <li><strong>Aulas e passeios (GetYourGuide, Viator).</strong> Alguns links abrem os sites desses parceiros dentro do app. São links de afiliados: o parceiro pode usar cookies para saber que você veio do nosso app e, se você reservar, podemos receber uma comissão. Não recebemos seu nome, seus dados de pagamento nem os detalhes da reserva. As políticas de privacidade deles se aplicam nos sites deles.</li>
        <li><strong>Fotos das aulas e passeios.</strong> As imagens das atividades são carregadas dos servidores de imagens da GetYourGuide e da Viator. Como qualquer requisição web, isso revela a elas seu endereço IP. Nenhum identificador do app é enviado.</li>
        <li><strong>Atualização da lista (GitHub Pages).</strong> O app baixa sua lista pública de padarias do nosso site, hospedado pelo GitHub. Isso revela seu endereço IP ao GitHub. Nada sobre você nem sobre sua localização é enviado.</li>
      </ul>

      <h2>Crianças</h2>
      <p>O app é destinado ao público em geral e não é direcionado a crianças menores de 13 anos. Ele não coleta conscientemente dados de ninguém.</p>

      <h2>Seus direitos</h2>
      <p>Como não coletamos nem armazenamos dados pessoais sobre você, não temos nada a acessar, corrigir ou excluir do nosso lado. Se você tiver alguma dúvida sobre esta política, entre em contato pelo endereço abaixo.</p>

      <h2>Alterações</h2>
      <p>Se o app passar a tratar dados de maneira diferente, esta página será atualizada antes do lançamento dessa versão, e a data acima será alterada.</p>

      <h2>Contato</h2>
      <p><a class="contact"></a></p>`,
  },

  zh: {
    language: '语言',
    heroTitle: '巴黎最好的可颂和法棍',
    heroLead: '所有获奖面包店尽在一张粉彩地图上，路过时还会轻轻提醒你。',
    soon: '即将推出',
    statBakeries: '家来自比赛和媒体推荐的面包店',
    statCategories: '个类别',
    statSince: '年获奖记录',
    statLanguages: '种语言',
    featuresTitle: '为一次甜蜜的巴黎漫步而生',
    featuresLead: '无需账号，无横幅广告：打开应用，找到冠军们烘焙的地方。',
    f1Title: '冠军们的粉彩地图',
    f1Text: '收录官方比赛和媒体推荐的每一家面包店，并可在你常用的地图应用中查看路线。',
    f2Title: '榜单，逐年呈现',
    f2Text: '最新一届排在最前；可回溯往年，对比各届领奖台。',
    f3Title: '200 米内提醒',
    f3Text: '正好路过一家冠军店？Miette 会告诉你：每天最多提醒三次，每家面包店每月只提醒一次。',
    f4Title: '你的品尝护照',
    f4Text: '拍下你吃的美味，私下打分，集齐每份获奖榜单，再分享一张漂亮的卡片。',
    catTitle: '值得排队的六样美味',
    catBaguette: '法棍',
    catCroissant: '可颂',
    catGalette: 'Galette des rois',
    catFlan: '法式布丁挞',
    catPatisserie: '糕点',
    catBoulangerie: '面包店',
    friendsTitle: '认识 Miette 和 Gustave',
    friendsText:
      "Miette 是一个戴粉色贝雷帽、围条纹围巾、手拿马卡龙的可颂。她的朋友 Gustave 一半是法棍，一半是埃菲尔铁塔，总是举着国旗、端着拿铁。他们一起知道巴黎每一块值得专程去尝的面包。",
    bakeTitle: '亲手烘焙',
    bakeText: '可颂、法棍和马卡龙课程，以及糕点漫步之旅，由我们的合作伙伴 GetYourGuide 和 Viator 提供。',
    affiliate: '其中一些是联盟链接：如果你预订，我们可能会获得一小笔佣金，你无需额外付费。',
    sourcesTitle: '榜单从哪里来',
    sourcesText: '结果收集自公开的比赛公告和媒体指南：',
    independent:
      'Paris Bakery Map 是一款独立应用，与巴黎市政府、比赛主办方或各面包店均无关联。',
    privacy: '隐私政策',
    contact: '联系我们',
    home: '首页',
    mapCredit: '地图数据 © OpenStreetMap 贡献者 · 图块由 OpenFreeMap 提供',
    pTitle: '隐私政策',
    pUpdated: '最后更新：2026年12月29日',
    pBody: `
      <p>Paris Bakery Map（“本应用”）展示巴黎的获奖面包店。它的设计初衷是在不收集你个人数据的情况下运行：没有账号，没有广告网络，没有分析，我们也没有任何接收你信息的服务器。</p>

      <h2>留在你手机上的内容</h2>
      <ul>
        <li><strong>你的位置。</strong>如果你允许，本应用会使用你的位置在地图上显示你所在之处以及附近的面包店。如果你还允许“始终”使用位置，你手机的操作系统会监测你周围的面包店，当你距离其中一家约 200 米以内时，本应用会显示通知。你的位置只在设备上使用；本应用绝不会将其发送给我们或任何其他人。</li>
        <li><strong>你的品尝记录。</strong>你拍摄或选取的照片、你的评分和笔记，仅存储在手机上本应用的私有存储空间中。只有当你选择通过手机的分享菜单分享某条品尝记录时，它们才会离开你的手机。</li>
        <li><strong>设置和提醒记录。</strong>你的语言、筛选条件，以及你收到提醒的时间（以便每天最多提醒你三次，且每家面包店每月只提醒一次）都存储在你的手机上。</li>
      </ul>
      <p>卸载本应用会删除所有这些内容。你也可以在应用内删除任意一条品尝记录。</p>

      <h2>权限</h2>
      <ul>
        <li><strong>位置</strong>（使用应用期间，也可选择在后台）：地图位置、附近的面包店和 200 米提醒。</li>
        <li><strong>通知</strong>：200 米提醒。它们在你的手机上生成；不涉及任何通知服务器。</li>
        <li><strong>相机和照片</strong>：仅在你为品尝记录添加照片时使用。</li>
      </ul>
      <p>所有权限都是可选的。你可以随时在手机设置中更改，应用的其余功能仍可正常使用。</p>

      <h2>第三方服务</h2>
      <ul>
        <li><strong>地图图块（OpenFreeMap）。</strong>为了绘制地图，你的手机会从 OpenFreeMap 的服务器下载地图图像。与任何网络请求一样，这会暴露你的 IP 地址和所显示的地图区域。不会发送本应用的任何标识符。</li>
        <li><strong>你手机的定位服务。</strong>后台提醒依赖 Android（Google Play Services）或 iOS（Apple）内置的定位服务。这些服务受 Google 或 Apple 的隐私设置和政策约束。</li>
        <li><strong>路线指引。</strong>当你请求路线指引时，面包店的地址会交给你选择的地图应用（例如 Google Maps 或 Apple Maps），由其适用自己的隐私政策。</li>
        <li><strong>课程和旅行团（GetYourGuide、Viator）。</strong>部分链接会在应用内打开这些合作伙伴的网站。它们是联盟链接：合作伙伴可能使用 Cookie 来得知你来自我们的应用，如果你预订，我们可能会收到佣金。我们不会收到你的姓名、支付信息或预订详情。在他们的网站上适用其各自的隐私政策。</li>
        <li><strong>课程和游览的照片。</strong> 活动图片从 GetYourGuide 和 Viator 的图片服务器加载。与任何网络请求一样，这会向它们透露你的 IP 地址。不会发送本应用的任何标识符。</li>
        <li><strong>列表更新（GitHub Pages）。</strong> 本应用从我们托管在 GitHub 上的网站下载公开的面包店列表。这会向 GitHub 透露你的 IP 地址。不会发送任何关于你或你位置的信息。</li>
      </ul>

      <h2>儿童</h2>
      <p>本应用面向一般用户，不针对 13 岁以下的儿童。它不会在知情的情况下收集任何人的任何数据。</p>

      <h2>你的权利</h2>
      <p>由于我们不收集也不存储关于你的个人数据，我们这边没有可供查阅、更正或删除的内容。如果你对本政策有疑问，请通过下方的地址联系我们。</p>

      <h2>变更</h2>
      <p>如果本应用开始以不同的方式处理数据，本页面将在该版本发布之前更新，上方的日期也会随之变更。</p>

      <h2>联系我们</h2>
      <p><a class="contact"></a></p>`,
  },

  ja: {
    language: '言語',
    heroTitle: 'パリで一番おいしいクロワッサンとバゲット',
    heroLead: '受賞したベーカリーのすべてをパステルカラーの地図に。近くを通ると、そっとお知らせします。',
    soon: '近日公開',
    statBakeries: '軒（コンクールとメディアから）',
    statCategories: 'カテゴリー',
    statSince: '年分の受賞記録',
    statLanguages: '言語',
    featuresTitle: 'パリの甘い散歩のために',
    featuresLead: 'アカウント不要、バナー広告なし。アプリを開いて、受賞店の焼き立てを探しに行きましょう。',
    f1Title: '受賞店のパステルマップ',
    f1Text: '公式コンテストやメディアの選出に登場するすべてのベーカリーを掲載。お好みの地図アプリで道案内もできます。',
    f2Title: '年ごとのランキング',
    f2Text: '最新の回を先頭に表示。過去の年をさかのぼって表彰台を見比べられます。',
    f3Title: '200 m以内でお知らせ',
    f3Text: '受賞店のそばを歩いていますか？ Miette がお知らせします。通知は1日3回まで、同じ店舗は月1回までです。',
    f4Title: 'あなたのテイスティングパスポート',
    f4Text: '食べたものを撮影し、こっそり評価して、各受賞リストを埋め、素敵なカードをシェアしましょう。',
    catTitle: '並んででも食べたい6つの味',
    catBaguette: 'バゲット',
    catCroissant: 'クロワッサン',
    catGalette: 'Galette des rois',
    catFlan: 'フラン',
    catPatisserie: 'パティスリー',
    catBoulangerie: 'ブーランジェリー',
    friendsTitle: 'Miette と Gustave を紹介します',
    friendsText:
      "ミエットはピンクのベレー帽にストライプのマフラー、手にはマカロンを持ったクロワッサン。友だちのギュスターヴは半分バゲット、半分エッフェル塔で、旗とカフェラテが手放せません。二人はパリを横断してでも食べたいパンをすべて知っています。",
    bakeTitle: '自分で焼いてみよう',
    bakeText: 'クロワッサン、バゲット、マカロンの教室や、パティスリーを巡る街歩きツアーを、提携先の GetYourGuide と Viator からご紹介します。',
    affiliate: '一部はアフィリエイトリンクです。ご予約いただくと、追加費用なしで当方に少額の手数料が入ることがあります。',
    sourcesTitle: 'ランキングの情報源',
    sourcesText: '結果は、公開されているコンテストの発表やメディアのガイドから収集しています。',
    independent:
      'Paris Bakery Map は独立したアプリであり、パリ市、コンテストの主催者、各ベーカリーとは一切関係がありません。',
    privacy: 'プライバシーポリシー',
    contact: 'お問い合わせ',
    home: 'ホーム',
    mapCredit: '地図データ © OpenStreetMap contributors · タイル提供: OpenFreeMap',
    pTitle: 'プライバシーポリシー',
    pUpdated: '最終更新日：2026年12月29日',
    pBody: `
      <p>Paris Bakery Map（以下「本アプリ」）は、パリの受賞ベーカリーを紹介します。本アプリは、あなたの個人データを収集せずに動作するように作られています。アカウントも、広告ネットワークも、アナリティクスもなく、あなたに関する情報を受け取る当方のサーバーもありません。</p>

      <h2>お使いのスマートフォンに残るもの</h2>
      <ul>
        <li><strong>位置情報。</strong>許可した場合、本アプリは位置情報を使って、地図上の現在地と近くのベーカリーを表示します。位置情報を「常に」許可した場合は、スマートフォンのオペレーティングシステムが周辺のベーカリーを監視し、いずれかのベーカリーから約200 m以内に入ると、本アプリが通知を表示します。位置情報は端末内でのみ使用され、本アプリが当方やその他の第三者に送信することはありません。</li>
        <li><strong>テイスティング記録。</strong>撮影または選択した写真、評価、メモは、スマートフォン内の本アプリ専用ストレージにのみ保存されます。スマートフォンの共有メニューからテイスティング記録を共有することを選んだときにのみ、端末の外に出ます。</li>
        <li><strong>設定と通知履歴。</strong>言語、フィルター、通知を受け取った時刻（通知は1日3回まで、同じ店舗は月1回までにするため）は、スマートフォンに保存されます。</li>
      </ul>
      <p>本アプリをアンインストールすると、これらはすべて削除されます。アプリ内から任意のテイスティング記録を削除することもできます。</p>

      <h2>権限</h2>
      <ul>
        <li><strong>位置情報</strong>（アプリ使用中、および任意でバックグラウンド）：地図上の位置、近くのベーカリー、200 m通知のため。</li>
        <li><strong>通知</strong>：200 m通知のため。通知はスマートフォン上で生成され、通知サーバーは関与しません。</li>
        <li><strong>カメラと写真</strong>：テイスティング記録に写真を追加するときのみ。</li>
      </ul>
      <p>すべての権限は任意です。スマートフォンの設定からいつでも変更でき、アプリのそれ以外の機能は引き続き動作します。</p>

      <h2>第三者サービス</h2>
      <ul>
        <li><strong>地図タイル（OpenFreeMap）。</strong>地図を描画するため、スマートフォンは OpenFreeMap のサーバーから地図画像をダウンロードします。通常のウェブリクエストと同様に、IPアドレスと表示中の地図の範囲が伝わります。本アプリの識別子は送信されません。</li>
        <li><strong>スマートフォンの位置情報サービス。</strong>バックグラウンド通知は、Android（Google Play Services）または iOS（Apple）に内蔵された位置情報サービスを利用します。これらは Google または Apple のプライバシー設定およびポリシーに従います。</li>
        <li><strong>道案内。</strong>道案内を依頼すると、ベーカリーの住所があなたの選んだ地図アプリ（たとえば Google Maps や Apple Maps）に渡され、そのアプリが独自のプライバシーポリシーを適用します。</li>
        <li><strong>教室とツアー（GetYourGuide、Viator）。</strong>一部のリンクは、これらの提携先のウェブサイトをアプリ内で開きます。これらはアフィリエイトリンクです。提携先は、Cookie を使って本アプリからのアクセスであることを把握することがあり、ご予約いただくと当方に手数料が入ることがあります。当方があなたの氏名、支払い情報、予約の詳細を受け取ることはありません。各サイトでは、それぞれのプライバシーポリシーが適用されます。</li>
        <li><strong>教室とツアーの写真。</strong> アクティビティの画像は、GetYourGuide と Viator の画像サーバーから読み込まれます。通常のウェブリクエストと同様に、IPアドレスが両社に伝わります。本アプリの識別子は送信されません。</li>
        <li><strong>リストの更新（GitHub Pages）。</strong> 本アプリは、GitHub でホストされている当方のサイトから、公開のベーカリーリストをダウンロードします。このとき、IPアドレスが GitHub に伝わります。あなたやあなたの位置に関する情報は送信されません。</li>
      </ul>

      <h2>お子様</h2>
      <p>本アプリは一般の方向けであり、13歳未満のお子様を対象としていません。誰からも、意図的にデータを収集することはありません。</p>

      <h2>あなたの権利</h2>
      <p>当方はあなたに関する個人データを収集も保存もしていないため、当方側で開示、訂正、削除すべきものはありません。このポリシーについてご質問がある場合は、下記のアドレスまでご連絡ください。</p>

      <h2>変更</h2>
      <p>本アプリがデータを異なる方法で扱うようになる場合、そのバージョンのリリース前にこのページを更新し、上記の日付も変更します。</p>

      <h2>お問い合わせ</h2>
      <p><a class="contact"></a></p>`,
  },
};

function pickLang() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl && STRINGS[fromUrl]) return fromUrl;
  for (const l of navigator.languages || [navigator.language || 'en']) {
    const code = l.slice(0, 2).toLowerCase();
    if (STRINGS[code]) return code;
  }
  return 'en';
}

function apply(lang) {
  const s = { ...STRINGS.en, ...STRINGS[lang] };
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    if (s[el.dataset.i18n]) el.textContent = s[el.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = s[el.dataset.i18nHtml] || '';
  });
  document.querySelectorAll('a.contact').forEach((a) => {
    if (!CONTACT) {
      a.hidden = !a.closest('.doc');
      a.textContent = a.closest('.doc') ? '[email address to be added]' : '';
      return;
    }
    a.href = `mailto:${CONTACT}`;
    if (a.closest('.doc')) a.textContent = CONTACT;
  });
  if (s.pTitle && document.querySelector('.doc')) document.title = `${s.pTitle} — Paris Bakery Map`;
  // Keep the language when moving between the home page and the policy.
  document.querySelectorAll('a[href^="privacy.html"], a[href^="./"]').forEach((a) => {
    a.href = `${a.getAttribute('href').split('?')[0]}?lang=${lang}`;
  });
}

const select = document.getElementById('lang');
const available = Object.keys(LANGS).filter((l) => STRINGS[l]);
select.innerHTML = available.map((l) => `<option value="${l}">${LANGS[l]}</option>`).join('');
const current = pickLang();
select.value = current;
apply(current);
select.addEventListener('change', () => {
  const url = new URL(location.href);
  url.searchParams.set('lang', select.value);
  history.replaceState(null, '', url);
  apply(select.value);
});
