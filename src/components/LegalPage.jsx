import { useEffect } from 'react';
import { getCredits } from '../legal/credits';

const UPDATED = '11 décembre 2026';

// Information à fournir par l'exploitant avant la mise en ligne
const Todo = ({ children }) => <mark className="legal__todo">{children}</mark>;

export const LEGAL_PAGES = [
  { route: 'mentions-legales', label: 'Mentions légales' },
  { route: 'confidentialite', label: 'Politique de confidentialité' },
  { route: 'cgu', label: 'Conditions générales (CGU / CGV)' },
];

function MentionsLegales() {
  const { site, products, licenses } = getCredits();
  return (
    <>
      <h2>Éditeur du site</h2>
      <p>
        Le site GreenBowl est édité par <Todo>raison sociale</Todo>, <Todo>forme juridique</Todo> au
        capital de <Todo>montant</Todo> €, immatriculée au RCS de <Todo>ville</Todo> sous le
        numéro <Todo>SIREN</Todo>, dont le siège social est situé <Todo>adresse</Todo>.
      </p>
      <ul>
        <li>Numéro de TVA intracommunautaire : <Todo>numéro de TVA</Todo></li>
        <li>Directeur ou directrice de la publication : <Todo>nom et fonction</Todo></li>
        <li>Contact : <Todo>adresse e-mail</Todo> · <Todo>téléphone</Todo></li>
      </ul>

      <h2>Hébergement</h2>
      <p>
        Le site est hébergé par <Todo>nom de l’hébergeur</Todo>, <Todo>adresse de l’hébergeur</Todo>,{' '}
        <Todo>téléphone de l’hébergeur</Todo>.
      </p>

      <h2>Hygiène et sécurité alimentaire</h2>
      <p>
        Les plats sont préparés dans un atelier déclaré auprès de la direction départementale
        de la protection des populations (DDPP) sous le numéro <Todo>numéro d’agrément ou de déclaration</Todo>.
        La liste des allergènes de chaque produit figure sur sa fiche, sur l’étiquette et sur
        l’écran du distributeur.
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes, le logo GreenBowl, la mascotte et la mise en page du site sont la propriété
        de l’éditeur. Toute reproduction sans autorisation écrite est interdite. Le logo a été
        réalisé avec Canva et son utilisation est soumise à la licence de contenu de Canva.
      </p>

      <h2 id="credits">Crédits photos et vidéo</h2>
      <p>
        Les photos et la vidéo du site sont des contenus libres de droits, utilisés selon les
        licences de{' '}
        <a href={licenses.Pexels} target="_blank" rel="noreferrer">Pexels</a>,{' '}
        <a href={licenses.Unsplash} target="_blank" rel="noreferrer">Unsplash</a> et{' '}
        <a href={licenses.Pixabay} target="_blank" rel="noreferrer">Pixabay</a>. Ces licences
        n’imposent pas de citer l’auteur ; nous indiquons tout de même la provenance de chaque
        visuel. Les photos illustrent les recettes : la présentation réelle peut varier.
      </p>

      <h3>Visuels du site</h3>
      <ul className="legal__credits">
        {site.map((c) => (
          <li key={c.label}>
            <span>{c.label}</span>
            <a href={c.url} target="_blank" rel="noreferrer">{c.source}</a>
          </li>
        ))}
      </ul>

      {products.map((g) => (
        <div key={g.category}>
          <h3>Photos produits · {g.category}</h3>
          <ul className="legal__credits">
            {g.items.map((c) => (
              <li key={c.label}>
                <span>{c.label}</span>
                {c.url ? <a href={c.url} target="_blank" rel="noreferrer">{c.source}</a> : <span>{c.source}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

function Confidentialite() {
  return (
    <>
      <p className="legal__intro">
        Notre engagement tient en une phrase : nous collectons le moins de données possible,
        nous ne les vendons jamais, et tu peux tout supprimer à tout moment.
      </p>

      <h2>Nos engagements</h2>
      <ul className="legal__checks">
        <li><strong>Aucune publicité, aucun traceur publicitaire</strong> : le site ne dépose aucun cookie de mesure d’audience ni de réseau social.</li>
        <li><strong>Aucune revente</strong> ni location de tes données, à qui que ce soit.</li>
        <li><strong>Aucun service tiers au chargement</strong> : les polices, les images et la vidéo sont hébergées par nos soins.</li>
        <li><strong>Données des mineurs protégées</strong> : aucune donnée n’est utilisée pour du profilage ou du marketing ciblé.</li>
        <li><strong>Hébergement dans l’Union européenne</strong> pour les comptes et les réservations.</li>
        <li><strong>Suppression du compte en un clic</strong>, effective sous 72 heures.</li>
      </ul>

      <h2>Responsable du traitement</h2>
      <p>
        <Todo>raison sociale</Todo>, <Todo>adresse</Todo>. Pour toute question sur tes données,
        écris à notre référent ou référente données personnelles : <Todo>adresse e-mail dédiée</Todo>.
        Nous répondons sous 15 jours au plus, alors que la loi accorde un mois.
      </p>

      <h2>Les données que nous utilisons</h2>
      <div className="legal__table-wrap">
        <table className="legal__table">
          <thead>
            <tr><th>Usage</th><th>Données</th><th>Base légale</th><th>Durée de conservation</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>Panier de réservation sur le site</td>
              <td>Produits choisis, stockés uniquement dans ton navigateur</td>
              <td>Nécessaire au service demandé</td>
              <td>Jusqu’à ce que tu vides ta réservation</td>
            </tr>
            <tr>
              <td>Compte et réservations</td>
              <td>Prénom, e-mail, établissement, historique des réservations</td>
              <td>Exécution du contrat</td>
              <td>Durée du compte, puis suppression après 12 mois d’inactivité</td>
            </tr>
            <tr>
              <td>Paiement</td>
              <td>Montant, date, référence de transaction (jamais ton numéro de carte)</td>
              <td>Exécution du contrat, obligation légale</td>
              <td>10 ans pour les pièces comptables, comme l’exige la loi</td>
            </tr>
            <tr>
              <td>Service client et réclamations</td>
              <td>Messages échangés, photo éventuelle du produit</td>
              <td>Exécution du contrat</td>
              <td>12 mois après la clôture de la demande</td>
            </tr>
            <tr>
              <td>Lettre d’information (facultative)</td>
              <td>E-mail</td>
              <td>Consentement, retirable à tout moment</td>
              <td>Jusqu’à ton désabonnement</td>
            </tr>
            <tr>
              <td>Demande d’installation d’un établissement</td>
              <td>Nom, fonction, e-mail et téléphone professionnels</td>
              <td>Intérêt légitime (réponse à la demande)</td>
              <td>3 ans après le dernier contact</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Les distributeurs ne comportent ni caméra ni reconnaissance faciale. Les paiements par
        carte sont traités par un prestataire de paiement certifié PCI-DSS : <Todo>nom du prestataire</Todo>.
      </p>

      <h2>Cookies et stockage local</h2>
      <p>
        Le site n’utilise que le stockage local de ton navigateur pour retenir ta réservation
        en cours. Ce stockage est strictement nécessaire au service et ne demande donc pas de
        consentement. Il n’y a aucun bandeau cookies, parce qu’il n’y a aucun cookie à accepter.
      </p>

      <h2>Élèves mineurs</h2>
      <p>
        Avant 15 ans, la création d’un compte nécessite l’accord d’un parent ou représentant
        légal, conformément à l’article 45 de la loi Informatique et Libertés. Le parent peut à
        tout moment consulter, corriger ou supprimer les données de son enfant. Les données des
        élèves ne sont jamais partagées avec l’établissement, sauf statistiques anonymes de
        consommation.
      </p>

      <h2>Destinataires</h2>
      <p>
        Seules les équipes GreenBowl qui en ont besoin accèdent à tes données, ainsi que nos
        sous-traitants techniques (hébergement, paiement, envoi d’e-mails), liés par contrat et
        situés dans l’Union européenne. Aucune donnée n’est transférée hors de l’Union européenne.
      </p>

      <h2>Tes droits</h2>
      <p>
        Tu peux accéder à tes données, les corriger, les supprimer, les récupérer dans un
        fichier, t’opposer à leur utilisation ou en limiter l’usage. Tu peux aussi définir ce
        qu’elles deviennent après ton décès. Écris-nous à <Todo>adresse e-mail dédiée</Todo> :
        aucune pièce d’identité n’est demandée si tu écris depuis l’adresse de ton compte. Si
        notre réponse ne te satisfait pas, tu peux saisir la CNIL
        (<a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noreferrer">cnil.fr/plaintes</a>).
      </p>

      <h2>Sécurité</h2>
      <p>
        Les échanges avec le site sont chiffrés (HTTPS), les mots de passe sont stockés sous
        forme chiffrée irréversible et l’accès aux données est limité et journalisé. En cas de
        violation de données présentant un risque, nous te prévenons directement, sans attendre.
      </p>
    </>
  );
}

function Conditions() {
  return (
    <>
      <p className="legal__intro">
        Ces conditions encadrent l’utilisation du site et l’achat des produits GreenBowl, au
        distributeur ou sur réservation. Nous les avons voulues plus protectrices que celles
        du marché : tu en trouveras le résumé ci-dessous.
      </p>

      <h2>L’essentiel</h2>
      <ul className="legal__checks">
        <li><strong>Annulation gratuite</strong> d’une réservation jusqu’au moment du retrait, remboursée en totalité.</li>
        <li><strong>Réservation non retirée</strong> : remboursée automatiquement sous 48 heures, sans démarche.</li>
        <li><strong>Produit manquant, abîmé ou distributeur en panne</strong> : remboursement intégral ou remplacement, au choix, sous 48 heures.</li>
        <li><strong>Garantie « pas à ton goût »</strong> : un plat par mois remboursé sans justification.</li>
        <li><strong>Pass Élève sans engagement</strong> : résiliable en un clic, et le premier mois est remboursé si tu arrêtes dans les 30 jours.</li>
        <li><strong>Consigne du bocal</strong> rendue immédiatement au distributeur, sans date limite.</li>
        <li><strong>Aucun frais caché</strong> : pas de frais de service, de réservation ni de paiement par carte.</li>
      </ul>

      <h2>1. Objet et acceptation</h2>
      <p>
        Les présentes conditions générales d’utilisation et de vente s’appliquent au site
        GreenBowl et à tout achat effectué sur le site ou dans un distributeur GreenBowl, entre
        l’éditeur désigné dans les <a href="#/mentions-legales">mentions légales</a> et toute
        personne qui utilise le service (« tu »). Elles sont acceptées lors de la création d’un
        compte ou du premier achat. En cas de modification, la version applicable est celle en
        vigueur à la date de l’achat, et tu es prévenu par e-mail 30 jours avant tout changement
        qui te concerne.
      </p>

      <h2>2. Accès au service</h2>
      <p>
        La consultation de la carte est libre et gratuite. La réservation en ligne et le Pass
        Élève nécessitent un compte. Pour les élèves de moins de 15 ans, l’ouverture d’un compte
        et la souscription du Pass Élève demandent l’accord d’un parent ou représentant légal.
        Les distributeurs sont accessibles aux horaires d’ouverture de l’établissement qui les
        accueille.
      </p>

      <h2>3. Produits et informations</h2>
      <p>
        Chaque produit est présenté avec sa composition, ses allergènes, ses valeurs
        nutritionnelles indicatives, son prix et ses conditions de conservation. Les produits
        sont préparés le jour même et déposés dans des distributeurs réfrigérés maintenus entre
        0 et 4 °C. Un produit dont la date limite est dépassée est retiré automatiquement de la
        vente. Les photos illustrent les recettes et ne sont pas contractuelles.
      </p>

      <h2>4. Prix et paiement</h2>
      <p>
        Les prix sont indiqués en euros toutes taxes comprises. Aucun frais de service, de
        réservation ou de paiement n’est ajouté. Le paiement s’effectue par carte bancaire,
        paiement mobile ou carte de l’établissement lorsqu’elle est acceptée. Une réservation
        n’est débitée qu’au moment de sa confirmation ; en cas d’annulation, le remboursement
        est intégral.
      </p>

      <h2>5. Réservation, retrait et annulation</h2>
      <p>
        Une réservation met un produit de côté dans le distributeur choisi, pour le créneau
        indiqué. Tu la retires avec le code reçu par e-mail. Tu peux l’annuler gratuitement
        depuis ton compte jusqu’au moment du retrait. Une réservation non retirée à la fin du
        créneau est remboursée automatiquement sous 48 heures sur ton moyen de paiement, sans
        démarche de ta part.
      </p>
      <p>
        Les denrées périssables ne bénéficient pas du droit de rétractation légal
        (article L221-28 du Code de la consommation). Les engagements d’annulation et de
        remboursement ci-dessus sont donc des garanties commerciales GreenBowl, qui s’ajoutent
        à tes droits légaux.
      </p>

      <h2>6. Garanties et réclamations</h2>
      <p>
        Si un produit est manquant, abîmé, non conforme, ou si le distributeur ne délivre pas ton
        achat, signale-le dans les 7 jours depuis le site ou l’écran du distributeur. Une photo
        est la bienvenue mais pas obligatoire. Tu choisis entre un remboursement intégral sur ton
        moyen de paiement et un remplacement, traité sous 48 heures.
      </p>
      <p>
        Garantie « pas à ton goût » : une fois par mois, tu peux te faire rembourser un plat qui
        ne t’a pas plu, sans avoir à te justifier.
      </p>
      <p>
        Ces garanties commerciales s’ajoutent à la garantie légale de conformité
        (articles L217-3 et suivants du Code de la consommation) et à la garantie des vices
        cachés (articles 1641 et suivants du Code civil), qui restent pleinement applicables.
      </p>

      <h2>7. Pass Élève</h2>
      <p>
        Le Pass Élève coûte 29 € par mois. Il donne droit à 20 % de réduction sur toute la carte,
        à la réservation garantie de tes plats, à un smoothie offert chaque lundi et à l’accès
        en avant-première aux nouveaux plats. Il est sans engagement : tu le résilies en un clic
        depuis ton compte, la résiliation prend effet à la fin du mois en cours et aucun
        prélèvement n’a lieu ensuite. Si tu résilies dans les 30 jours qui suivent ta première
        souscription, ton premier mois t’est remboursé en totalité. Tu es prévenu par e-mail
        7 jours avant chaque renouvellement.
      </p>

      <h2>8. Consigne des bocaux</h2>
      <p>
        Les plats sont servis en bocaux en verre consignés 1 €. La consigne est rendue
        immédiatement lorsque tu déposes le bocal vide dans n’importe quel distributeur
        GreenBowl, sans limite de durée.
      </p>

      <h2>9. Utilisation du site</h2>
      <p>
        Tu t’engages à utiliser le site et les distributeurs de manière normale, à ne pas
        tenter d’en perturber le fonctionnement et à garder ton code de retrait pour toi. Nous
        pouvons suspendre un compte en cas d’usage frauduleux avéré, après t’avoir prévenu et
        permis de t’expliquer, sauf urgence.
      </p>

      <h2>10. Responsabilité</h2>
      <p>
        Nous mettons tout en œuvre pour que le site et les distributeurs fonctionnent sans
        interruption. En cas de panne, les réservations concernées sont remboursées
        automatiquement. Notre responsabilité ne peut être limitée en cas de dommage causé par
        un produit défectueux ou d’atteinte à la santé.
      </p>

      <h2>11. Données personnelles</h2>
      <p>
        L’utilisation de tes données est détaillée dans notre{' '}
        <a href="#/confidentialite">politique de confidentialité</a>.
      </p>

      <h2>12. Médiation et litiges</h2>
      <p>
        En cas de désaccord, contacte d’abord notre service client à <Todo>adresse e-mail</Todo>,
        qui te répond sous 48 heures ouvrées. Si aucune solution n’est trouvée, tu peux saisir
        gratuitement le médiateur de la consommation : <Todo>nom et site du médiateur</Todo>
        (articles L612-1 et suivants du Code de la consommation). Les présentes conditions sont
        soumises au droit français. Tu peux saisir le tribunal de ton domicile.
      </p>
    </>
  );
}

const CONTENT = {
  'mentions-legales': { title: 'Mentions légales', Body: MentionsLegales },
  confidentialite: { title: 'Politique de confidentialité', Body: Confidentialite },
  cgu: { title: 'Conditions générales d’utilisation et de vente', Body: Conditions },
};

export default function LegalPage({ route }) {
  const page = CONTENT[route] ?? CONTENT['mentions-legales'];
  const { Body } = page;

  useEffect(() => {
    document.title = `${page.title} — GreenBowl`;
    window.scrollTo({ top: 0, behavior: 'instant' });
    return () => { document.title = 'GreenBowl — Plats sains en distributeur dans ton établissement'; };
  }, [page]);

  return (
    <main className="legal">
      <div className="container legal__layout">
        <aside className="legal__nav" aria-label="Pages légales">
          <a href="#top" className="legal__back">← Retour au site</a>
          {LEGAL_PAGES.map((p) => (
            <a key={p.route} href={`#/${p.route}`} className={p.route === route ? 'is-active' : ''} aria-current={p.route === route ? 'page' : undefined}>
              {p.label}
            </a>
          ))}
        </aside>
        <article className="legal__doc">
          <p className="eyebrow">Informations légales</p>
          <h1>{page.title}</h1>
          <p className="legal__updated">Dernière mise à jour : {UPDATED}</p>
          <Body />
        </article>
      </div>
    </main>
  );
}
