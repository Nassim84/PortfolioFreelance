// Textes des sections de la page d'accueil.

export const services = [
  {
    number: '01',
    title: 'Site vitrine',
    description: 'Un site de quelques pages, rapide et agréable sur mobile, pour que vos clients vous trouvent sur Google et vous contactent facilement.',
    tags: ['Next.js', 'SEO local', 'Responsive'],
  },
  {
    number: '02',
    title: 'Application métier',
    description: 'Un outil web fait pour votre façon de travailler, quand les tableurs et les logiciels du commerce ne suffisent plus.',
    tags: ['React', 'API REST', 'Base de données'],
  },
  {
    number: '03',
    title: 'Refonte & maintenance',
    description: 'Votre site est lent, daté ou plus personne ne sait le modifier ? Je reprends l’existant et je le remets d’aplomb, sans tout refaire.',
    tags: ['Audit', 'Symfony', 'ASP.NET'],
  },
]

export type Project = {
  title: string
  problem: string
  solution: string
  tags: string[]
  link?: string
  image?: string
  soon?: boolean
}

export const projects: Project[] = [
  {
    title: 'Ned Driver — VTC en Provence',
    problem: 'Chauffeur VTC indépendant à Avignon, il voulait être trouvé sur Google et recevoir ses demandes de course en direct, sans passer par une plateforme.',
    solution: 'Un site vitrine rapide, pensé pour le référencement local, avec un formulaire de devis, ses principales destinations et les avis de ses clients.',
    tags: ['Next.js', 'SEO local', 'Responsive'],
    link: 'https://ndrive.fr/',
    image: '/projects/ndrive.png',
  },
  {
    title: 'Acteurs QPV du Grand Avignon',
    problem: 'Dans les quartiers prioritaires du Grand Avignon, les professionnels avaient du mal à savoir quelles structures intervenaient déjà auprès des habitants.',
    solution: 'Un annuaire en ligne avec une carte des acteurs et une recherche par thématique, par quartier ou par nom. Le projet fait partie du programme Quartiers 2030.',
    tags: ['Next.js', 'Cartographie', 'Filtres'],
    link: 'https://acteurs-qpv-grandavignon.fr/',
    image: '/projects/acteurs-qpv.png',
  },
  {
    title: 'Studio web en duo',
    problem: 'Beaucoup de commerçants, d’artisans et d’associations n’ont toujours pas de site. Souvent faute de temps, ou parce qu’ils pensent que ça coûte trop cher.',
    solution: 'Avec un associé, on prépare une offre de sites simples, à petit prix et livrés vite, pour ceux qui partent de zéro.',
    tags: ['Next.js', 'Offre clé en main'],
    soon: true,
  },
]

export const steps = [
  {
    title: 'On en parle',
    description: 'Un premier appel pour comprendre votre activité et ce que vous attendez. On fait le tri ensemble entre ce qui est vraiment utile et ce qui peut attendre.',
  },
  {
    title: 'Le devis',
    description: 'Je vous envoie un devis détaillé : ce qui est compris, le prix et le planning. Vous savez ce que vous payez avant de vous engager.',
  },
  {
    title: 'Le développement',
    description: 'J’avance par étapes et je vous montre régulièrement où j’en suis. Si quelque chose ne vous convient pas, on le change tout de suite, pas à la fin.',
  },
  {
    title: 'La mise en ligne',
    description: 'Je mets le site en ligne et je vous montre comment vous en servir. Les corrections sont incluses pendant un temps, puis je peux m’occuper de la maintenance.',
  },
]

export const skills = ['React', 'Next.js', 'TypeScript', 'Symfony', 'ASP.NET / C#', 'Node.js', 'Docker', 'CI/CD']

export const faqs = [
  {
    question: 'Pour quels types de projets peut-on vous contacter ?',
    answer: 'Surtout des sites vitrines, des applications métier, des refontes et de la maintenance. Je travaille avec des indépendants, des TPE, des associations et des collectivités.',
  },
  {
    question: 'Combien coûte un site vitrine ?',
    answer: 'À partir de 1 000 € pour un site de quelques pages, adapté au mobile et optimisé pour Google. La plupart de mes projets se situent entre 1 200 € et 2 500 €, selon le nombre de pages et ce qu’on y met (formulaire de devis, blog, plusieurs langues…). Le devis est gratuit et ne vous engage à rien.',
  },
  {
    question: 'Et pour une application métier ou un outil sur mesure ?',
    answer: 'Ça dépend beaucoup de ce qu’il faut construire, mais comptez en général à partir de 3 000 €. Après un premier échange, je vous fais un devis au forfait. Pour les missions longues, je peux aussi facturer au temps passé, à 350 € la journée.',
  },
  {
    question: 'Combien de temps faut-il pour créer un site ?',
    answer: 'Comptez 2 à 4 semaines pour un site vitrine et 1 à 3 mois pour une application métier. Le planning précis est indiqué dans le devis, et je vous tiens au courant tout au long du projet.',
  },
  {
    question: 'Travaillez-vous uniquement à Avignon ?',
    answer: 'Non. Je suis entre Avignon et Aix-en-Provence, et je travaille à distance avec des clients partout en France. Je me déplace aussi volontiers dans le Vaucluse, les Bouches-du-Rhône et le Gard : Avignon, Aix-en-Provence, Marseille, Nîmes…',
  },
  {
    question: 'Mon site sera-t-il bien référencé sur Google ?',
    answer: 'Les bases sont comprises dans chaque site : pages rapides, affichage soigné sur mobile, balises bien remplies, sitemap et données structurées. Si vous avez un commerce local, je vous aide aussi à remplir votre fiche Google Business Profile.',
  },
  {
    question: 'Comment se passe le paiement ?',
    answer: '30 % d’acompte au démarrage, le reste à la livraison. Pour les projets plus longs, on peut payer par étapes. Vous pouvez aussi passer par Malt si vous préférez.',
  },
  {
    question: 'Que se passe-t-il après la livraison ?',
    answer: 'Une période de corrections est comprise. Ensuite, si vous le souhaitez, je m’occupe de la maintenance (mises à jour, sauvegardes, petites modifications) à partir de 50 € par mois, sans engagement.',
  },
  {
    question: 'Pouvez-vous reprendre un projet existant ?',
    answer: 'Oui. Je commence par regarder le code pour comprendre comment il est fait et ce qui coince, puis on décide ensemble par quoi commencer. React, Next.js, Symfony ou ASP.NET, je connais.',
  },
]

export const projectTypes = ['Site vitrine', 'Application métier', 'Refonte ou maintenance', 'Autre besoin']

export const budgets = ['Moins de 1 000 €', '1 000 € – 2 000 €', '2 000 € – 3 500 €', 'Plus de 3 500 €', 'Je ne sais pas encore']
