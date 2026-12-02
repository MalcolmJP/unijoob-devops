// Tudo o que identifica a academia está aqui.
// Se a Unijoob não autorizar o uso da marca, muda só este ficheiro
// (nome, morada, Instagram, imagens) e o site inteiro acompanha.
export const brand = {
  name: 'Unijoob',
  fullName: 'Unijoob Angola',
  tagline: 'Academia de formação',
  slogan: 'Aprende hoje, constrói o teu futuro amanhã!',
  address: 'Avenida Fidel Castro, Bairro Benfica, junto ao ISIA, Belas, Luanda',
  shortAddress: 'Benfica, Luanda',
  instagram: 'unijoob',
  facebook: 'unijoob',
  // Número de WhatsApp com indicativo, só dígitos. Vem da capa da página do Facebook
  // (+244 922 228 655). Se ficar vazio, os botões abrem as mensagens do Instagram.
  whatsapp: '244922228655',
  facebookFollowers: '93 mil',
  followers: '8 500', // Instagram
  registrationFee: 25000, // valor da inscrição em Kz (não é o valor total do curso)
  documents: ['Cópia do BI', '2 fotografias tipo passe', 'Certificado ou declaração de habilitações'],
  // Mostra no rodapé que este site é um protótipo académico. Desliga quando a academia autorizar.
  prototypeNotice: true,

  // Imagens em public/images/, tiradas das publicações da Unijoob no Facebook
  // (recortadas para não incluir o texto das publicações).
  images: {
    hero: '/images/hero.png', // formandos de soldadura com equipamento de protecção
    about: '/images/about.png', // formandos à volta de um painel numa aula prática
    gallery: [
      { src: '/images/galeria-grupo.png', label: 'Ninguém aprende sozinho' },
      { src: '/images/galeria-circuito.png', label: 'Do esquema ao circuito real' },
      { src: '/images/galeria-bancada.png', label: 'Um veículo completo em bancada' },
      { src: '/images/curso-soldadura.png', label: 'Soldadura industrial' },
      { src: '/images/curso-mecanica.png', label: 'Motores a diesel' },
    ],
  },
}

export const instagramUrl = `https://www.instagram.com/${brand.instagram}/`
export const facebookUrl = `https://www.facebook.com/${brand.facebook}/`
export const instagramDmUrl = `https://ig.me/m/${brand.instagram}`

// Ligação para falar com a academia: WhatsApp se houver número, senão Instagram.
export function contactUrl(text = 'Olá! Gostaria de saber mais sobre os cursos da Unijoob.') {
  return brand.whatsapp
    ? `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`
    : instagramDmUrl
}
