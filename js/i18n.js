// English / Español switch for the public site.
// Page text comes from content-es.js. Buttons, menus and labels built in code
// are translated here: UI maps each exact English text to its Spanish, and
// PATTERNS covers text with numbers in it. The staff area stays in English.

const KEY = 'nn-lang';

export function getLang() {
  try { return localStorage.getItem(KEY) === 'es' ? 'es' : 'en'; } catch { return 'en'; }
}

export function setLang(lang) {
  try { localStorage.setItem(KEY, lang); } catch { /* private mode: lasts for this page only */ }
  document.documentElement.lang = lang;
}

export const isSpanish = () => getLang() === 'es';

const UI = {
  // Header and menus
  'Skip to content': 'Saltar al contenido',
  'About': 'Nosotros',
  'About us': 'Quiénes somos',
  'Our story and vision': 'Nuestra historia y visión',
  'Beliefs': 'Creencias',
  'What we believe and why': 'Lo que creemos y por qué',
  'Leadership': 'Liderazgo',
  'Staff, elders, shepherds & deacons': 'Personal, ancianos, pastores y diáconos',
  'Gather': 'Reunirnos',
  'Sundays': 'Domingos',
  'Worship together at 9:30 AM': 'Adoramos juntos a las 9:30 AM',
  'Your first visit': 'Tu primera visita',
  'What to expect when you come': 'Qué esperar cuando vengas',
  'House churches': 'Iglesias en casa',
  'Monday–Friday across the region': 'De lunes a viernes en toda la región',
  'Ministries': 'Ministerios',
  'Kids, AWANA, youth and more': 'Niños, AWANA, jóvenes y más',
  'Outreach': 'Alcance',
  'Local partners and global missions': 'Socios locales y misiones globales',
  'Events': 'Eventos',
  'Prayer': 'Oración',
  'Contact': 'Contacto',
  'Staff': 'Personal',
  'Staff portal': 'Portal del personal',
  'Give': 'Ofrendar',
  'Home': 'Inicio',
  'Open menu': 'Abrir menú',
  'Main': 'Principal',
  'Neighbors & Nations home': 'Inicio de Neighbors & Nations',

  // Home
  '· Buena Park, CA': '· Buena Park, CA',
  'Plan your visit': 'Planea tu visita',
  'Watch online': 'Ver en línea',
  'When': 'Cuándo',
  'Plan your Sunday': 'Planea tu domingo',
  'Where': 'Dónde',
  'Get directions': 'Cómo llegar',
  'Kids': 'Niños',
  'Kids & youth': 'Niños y jóvenes',
  'Online': 'En línea',
  'Livestream every Sunday': 'Transmisión en vivo cada domingo',
  'Watch on YouTube': 'Ver en YouTube',
  'Who we are': 'Quiénes somos',
  'Making disciples who make disciples.': 'Haciendo discípulos que hacen discípulos.',
  'Neighbors and Nations Christian Church was established in May of 2021 with the heart to pursue and be obedient to the Great Commission — both to our neighbors, where we live, work and play, and to the nations.':
    'La Iglesia Cristiana Neighbors and Nations se estableció en mayo de 2021 con el anhelo de buscar y obedecer la Gran Comisión — tanto hacia nuestros vecinos, donde vivimos, trabajamos y nos divertimos, como hacia las naciones.',
  'Founded in Buena Park': 'Fundada en Buena Park',
  'Mon–Fri': 'Lun–Vie',
  'Gatherings all week': 'Reuniones toda la semana',
  'Our story': 'Nuestra historia',
  'What we believe': 'Lo que creemos',
  'Get connected': 'Conéctate',
  'Ways to gather': 'Formas de reunirnos',
  'Sundays · 9:30 AM': 'Domingos · 9:30 AM',
  'Sunday mornings': 'Domingos por la mañana',
  'Worship and Scripture-rich teaching together as one family.': 'Adoración y enseñanza bíblica juntos como una sola familia.',
  'Learn more': 'Conoce más',
  'Smaller gatherings across the region for care, prayer and the Word.': 'Reuniones más pequeñas en toda la región para el cuidado, la oración y la Palabra.',
  'Monday–Friday': 'De lunes a viernes',
  'All ages': 'Todas las edades',
  'n2 Kids on Sundays and The Pier Youth for middle & high schoolers.': 'n2 Kids los domingos y The Pier Youth para estudiantes de secundaria y preparatoria.',
  'Our vision': 'Nuestra visión',
  'Local & global outreach': 'Alcance local y global',
  'Our ministries': 'Nuestros ministerios',
  'Calendar': 'Calendario',
  'Coming up': 'Próximamente',
  'All events': 'Todos los eventos',
  'Messages': 'Mensajes',
  'Missed a Sunday?': '¿Te perdiste un domingo?',
  'Sunday mornings are full of Scripture-rich teaching and worship. Watch the current series or dive into the archives anytime.':
    'Los domingos por la mañana están llenos de enseñanza bíblica y adoración. Mira la serie actual o explora los mensajes anteriores cuando quieras.',
  'Watch messages on YouTube': 'Ver mensajes en YouTube',
  'How can we pray for you?': '¿Cómo podemos orar por ti?',
  'Share a request with our staff and prayer team. We’d be honored to pray with you.': 'Comparte una petición con nuestro personal y equipo de oración. Será un honor orar contigo.',
  'Send a prayer request': 'Enviar una petición de oración',
  'Partner in the mission': 'Colabora con la misión',
  'Give online or on campus.': 'Ofrenda en línea o en el templo.',
  'Ways to give': 'Formas de ofrendar',
  'The congregation gathered for Sunday worship': 'La congregación reunida para la adoración del domingo',
  'People chatting at the coffee bar': 'Personas conversando en la cafetería',
  'A child playing in the n2 Kids room': 'Un niño jugando en el salón de n2 Kids',
  'Teaching on a Sunday morning': 'Enseñanza un domingo por la mañana',

  // Page heroes
  'A church family in Buena Park with a heart for the Great Commission.': 'Una familia de iglesia en Buena Park con un corazón por la Gran Comisión.',
  'Firmly rooted in Scripture, our beliefs guide everything we do.': 'Firmemente arraigadas en las Escrituras, nuestras creencias guían todo lo que hacemos.',
  'The team leading out the mission of the church.': 'El equipo que lidera la misión de la iglesia.',
  'Worship, Scripture and family — every Sunday at 9:30 AM.': 'Adoración, Escritura y familia — cada domingo a las 9:30 AM.',
  'Friendly faces, a casual atmosphere and free coffee on us.': 'Caras amables, un ambiente informal y café gratis de nuestra parte.',
  'Smaller gatherings through the week for care, accountability and the Word.': 'Reuniones más pequeñas durante la semana para el cuidado, la rendición de cuentas y la Palabra.',
  'Equipping and unleashing Christ followers at every age.': 'Equipando y liberando a seguidores de Cristo de todas las edades.',
  'Seeking and serving Jesus — to our neighbors and to the nations.': 'Buscando y sirviendo a Jesús — hacia nuestros vecinos y hacia las naciones.',
  'Thank you for joyfully partnering in what God is doing.': 'Gracias por colaborar con alegría en lo que Dios está haciendo.',
  'We would love to pray with you.': 'Nos encantaría orar contigo.',
  'We’d love to hear from you.': 'Nos encantaría saber de ti.',
  'What’s coming up at Neighbors & Nations.': 'Lo que viene en Neighbors & Nations.',
  'Neighbors & Nations': 'Neighbors & Nations',

  // Leadership
  'Our team': 'Nuestro equipo',
  'Servant leaders': 'Líderes servidores',
  'Elders, shepherds & deacons': 'Ancianos, pastores y diáconos',

  // House churches
  'All': 'Todas',
  'Search by city or name': 'Busca por ciudad o nombre',
  'Search house churches': 'Buscar iglesias en casa',
  'No house churches match that search.': 'Ninguna iglesia en casa coincide con esa búsqueda.',
  'Ask us to help you find one': 'Pídenos ayuda para encontrar una',
  'Help me find one': 'Ayúdame a encontrar una',
  'Contact us': 'Contáctanos',

  // Events
  'Nothing posted just yet': 'Todavía no hay nada publicado',
  'New events are on their way. In the meantime, join us any Sunday at 9:30 AM or follow along online.':
    'Pronto habrá nuevos eventos. Mientras tanto, acompáñanos cualquier domingo a las 9:30 AM o síguenos en línea.',
  'Follow on Instagram': 'Síguenos en Instagram',

  // Prayer
  'Read only by our staff and prayer team': 'Solo la leen nuestro personal y el equipo de oración',
  'Share your name, or stay anonymous': 'Comparte tu nombre o permanece anónimo',
  'Leave contact info if you’d like someone to reach out': 'Deja tus datos si quieres que alguien se comunique contigo',
  'Share a prayer request': 'Comparte una petición de oración',
  'Your name': 'Tu nombre',
  'optional': 'opcional',
  'Phone or email': 'Teléfono o correo',
  'It’s okay to share this request with the church prayer team': 'Está bien compartir esta petición con el equipo de oración de la iglesia',
  'Send prayer request': 'Enviar petición de oración',
  'Thank you': 'Gracias',
  'We received your request and will be praying with you.': 'Recibimos tu petición y estaremos orando contigo.',
  'You can also fill out a prayer card on ': 'También puedes llenar una tarjeta de oración en ',

  // Give
  'Text to give': 'Ofrenda por texto',
  'Text any amount — like “$25” — and you’ll get a confirmation before anything is processed.': 'Envía cualquier monto — como “$25” — y recibirás una confirmación antes de procesarlo.',
  'Give online': 'Ofrendar en línea',
  'Online giving link coming soon.': 'El enlace para ofrendar en línea estará disponible pronto.',
  'Open messages': 'Abrir mensajes',

  // Contact
  'We’d love to hear from you! Reach out, stop by the office Monday–Wednesday, or join us on a Sunday.':
    '¡Nos encantaría saber de ti! Escríbenos, visita la oficina de lunes a miércoles o acompáñanos un domingo.',
  'Visit': 'Visítanos',
  'Call': 'Llámanos',
  'Email': 'Correo',
  'Office hours': 'Horario de oficina',
  'Monday–Wednesday': 'De lunes a miércoles',
  'Map to Neighbors & Nations': 'Mapa a Neighbors & Nations',

  // Footer
  'Explore': 'Explora',
  'Church directory': 'Directorio de la iglesia',
  'Connect': 'Conéctate',
  'Staff sign in': 'Acceso del personal',

  // Not found
  'We couldn’t find that page': 'No encontramos esa página',
  'It may have moved. Try one of these instead:': 'Puede que se haya movido. Prueba una de estas:',
  'Something went wrong loading this page.': 'Algo salió mal al cargar esta página.',
};

const PATTERNS = [
  [/^(\d+) house churches$/, '$1 iglesias en casa'],
  [/^1 house church$/, '1 iglesia en casa'],
  [/^(\d+) groups · Mon–Fri$/, '$1 grupos · lun–vie'],
  [/^Give online, on campus, or text any amount to (\d+)\.$/, 'Ofrenda en línea, en el templo o envía cualquier monto por texto al $1.'],
];

function translate(text) {
  const key = text.trim();
  if (!key) return null;
  let out = UI[key];
  if (out === undefined) {
    const p = PATTERNS.find(([re]) => re.test(key));
    out = p ? key.replace(p[0], p[1]) : undefined;
  }
  return out === undefined || out === key ? null : text.replace(key, out);
}

const ATTRS = ['aria-label', 'placeholder', 'alt', 'title'];

function translateTree(root) {
  if (root.nodeType === 3) {
    const t = translate(root.textContent);
    if (t !== null) root.textContent = t;
    return;
  }
  if (root.nodeType !== 1 || root.closest?.('[data-no-translate]')) return;
  for (const el of [root, ...root.querySelectorAll('*')]) {
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      const t = v && translate(v);
      if (t) el.setAttribute(a, t);
    }
  }
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement?.closest('[data-no-translate], script, style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  const nodes = [];
  for (let n = walk.nextNode(); n; n = walk.nextNode()) nodes.push(n);
  for (const n of nodes) {
    const t = translate(n.textContent);
    if (t !== null) n.textContent = t;
  }
}

// Translate everything the app draws, including parts redrawn later
// (house church filters, form thank-you messages).
export function watch(app) {
  document.documentElement.lang = getLang();
  const run = (node) => { if (isSpanish() && !document.body.classList.contains('in-staff')) translateTree(node); };
  new MutationObserver((list) => {
    for (const m of list) m.addedNodes.forEach(run);
  }).observe(app, { childList: true, subtree: true });
}
