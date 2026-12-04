// Datos centrales del sitio. Cambiar acá y se actualiza en todas las páginas y en el JSON-LD.
export const SITE_URL = 'https://franciscotorres.vercel.app';

export const site = {
  nombre: 'Lic. Francisco Torres',
  titulo: 'Osteopatía y Kinesiología',
  telefono: '+54 9 2945 41-6969',
  telefonoHref: 'tel:+5492945416969',
  whatsapp: '5492945416969',
  email: 'franciscitbogado@gmail.com',
  instagram: 'https://www.instagram.com/franciscotorresosteopatia/',
  instagramUser: '@franciscotorresosteopatia',
  facebook: 'https://www.facebook.com/francisco.torres.37',
  // TODO: confirmar con Francisco (en la web vieja figuraban 8 y 10 años)
  aniosExperiencia: 10,
};

export const waLink = (texto = 'Hola Francisco, quisiera consultar por un turno.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(texto)}`;

// Consultorios y horarios. `dias` usa getDay(): 0 = domingo, 1 = lunes...
export const consultorios = [
  {
    id: 'esquel',
    ciudad: 'Esquel',
    lugar: 'ATM Odontología',
    // TODO: dirección exacta para mostrar mapa y mejorar el SEO local
    direccion: null,
    diasTexto: 'Lunes',
    horario: '10:30 a 17:00',
    dias: [1],
    desde: 10.5,
    hasta: 17,
    schemaDias: ['Monday'],
    opens: '10:30',
    closes: '17:00',
    lat: -42.9097,
    lng: -71.3186,
    cp: '9200',
  },
  {
    id: 'gobernador-costa',
    ciudad: 'Gobernador Costa',
    lugar: 'Consultorio particular',
    direccion: null,
    diasTexto: 'Martes a viernes',
    horario: '16:00 a 20:00',
    dias: [2, 3, 4, 5],
    desde: 16,
    hasta: 20,
    schemaDias: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '16:00',
    closes: '20:00',
    lat: -44.0497,
    lng: -70.5975,
    cp: '9223',
  },
];

export const nav = [
  { href: '/', label: 'Inicio' },
  { href: '/sobre-mi', label: 'Sobre mí' },
  { href: '/osteopatia', label: 'Osteopatía' },
  { href: '/turnos', label: 'Turnos' },
];
