import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/business";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Comment Pâtisserie Les Jumeaux traite les données du site et des échanges WhatsApp, et comment exercer vos droits.",
  alternates: { canonical: siteUrl("/politique-de-confidentialite") },
};

export default function PrivacyPolicyPage() {
  const email = BUSINESS_INFO.contact.email;

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Politique de confidentialité</h1>
      <p className="mt-5 leading-relaxed">
        Pâtisserie Les Jumeaux traite les données décrites sur cette page pour exploiter son site,
        répondre à vos demandes et assurer le suivi de ses commandes et candidatures.
      </p>

      <div className="mt-10 space-y-9 leading-relaxed [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_a]:underline">
        <section>
          <h2>Compte, commandes et demandes</h2>
          <ul className="list-disc space-y-3 pl-5">
            <li>Clerk gère la connexion, le compte et la vérification de l’adresse e-mail. Le site utilise les informations du compte pour reconnaître votre session et permettre la commande.</li>
            <li>Pour traiter une commande, le site reçoit vos coordonnées, les articles choisis et les informations de livraison. Ces éléments servent à transmettre la demande à l’équipe et à vous adresser une confirmation par e-mail. Le paiement prévu par le formulaire de commande est le paiement à la livraison.</li>
            <li>Pour un gâteau personnalisé, vos coordonnées, les détails de l’événement et la photo de référence si vous en joignez une sont transmis par e-mail à l’équipe pour étudier votre demande et vous répondre.</li>
            <li>Les coordonnées, les informations professionnelles et le CV d’une candidature sont envoyés par e-mail à l’équipe recrutement pour l’étudier et, le cas échéant, vous recontacter.</li>
          </ul>
        </section>

        <section>
          <h2>WhatsApp et assistant IA</h2>
          <p>
            L’équipe Les Jumeaux reçoit les messages dans WhatsApp Business sur son téléphone. Meta fournit
            le service de messagerie. <strong>Le chatbot IA est actuellement désactivé</strong> dans l’attente
            de Coexistence, qui permettrait d’utiliser l’application mobile et Cloud API avec le même numéro.
          </p>
          <p className="mt-3">
            Si le chatbot est réactivé, Cloud API lui transmettra le numéro de l’expéditeur, les messages
            pris en charge et leurs identifiants. Le chatbot utilisera ces données pour répondre aux
            questions, trouver des produits, préparer une commande ou transmettre une demande à l’équipe.
            Une localisation partagée pourra servir à préciser une livraison.
          </p>
          <p className="mt-3">
            Si le chatbot sollicite l’IA après sa réactivation, OpenRouter acheminera le texte et le contexte
            utile vers le fournisseur du modèle configuré. Ce contexte peut inclure des messages récents et
            les informations d’un brouillon de commande. Upstash Redis servira à garder le contexte et le
            suivi de la commande et à éviter les traitements en double. L’équipe pourra recevoir une
            notification par e-mail pour une commande confirmée ou une demande de reprise.
          </p>
          <p className="mt-3">Vous pouvez écrire directement à <a href={`mailto:${email}`}>{email}</a> si vous préférez échanger avec l’équipe.</p>
        </section>

        <section>
          <h2>Prestataires et mesure d’audience</h2>
          <p>
            Vercel héberge le site et ses routes serveur. Les prestataires de messagerie électronique
            acheminent les demandes, candidatures et confirmations. Google Analytics mesure l’audience des
            pages publiques où il est chargé. Votre navigateur peut conserver votre choix de langue,
            le panier et des informations de confirmation de commande. Vous pouvez effacer ces éléments
            depuis les paramètres de votre navigateur.
          </p>
        </section>

        <section>
          <h2>Conservation</h2>
          <p>
            Le besoin de conserver les données dépend de leur usage. Pour un compte, il s’agit de permettre
            l’accès au service. Pour une commande, une demande, une candidature ou un échange WhatsApp, il
            s’agit du temps nécessaire pour traiter le dossier et en assurer le suivi. Les obligations légales
            applicables peuvent aussi déterminer la conservation de certaines données. Vous pouvez nous
            écrire pour demander la durée qui s’applique à vos données.
          </p>
          <p className="mt-3">
            La configuration du chatbot prévoit une expiration dans Redis de 24 heures après la dernière
            écriture du contexte ou du brouillon, de 7 jours pour les états de déduplication et de 365 jours
            pour les enregistrements de commandes confirmées. Les délais s’appliquent aux enregistrements
            Redis concernés. Les copies dans WhatsApp, les boîtes e-mail et les services des prestataires
            suivent leurs propres règles de conservation.
          </p>
        </section>

        <section>
          <h2>Vos droits</h2>
          <p>
            Conformément à la loi marocaine n° 09-08, vous pouvez demander l’accès à vos données et leur
            rectification. Vous pouvez aussi demander leur effacement ou vous opposer à leur traitement
            dans les cas prévus par la loi. Écrivez à <a href={`mailto:${email}`}>{email}</a>. Pour une candidature, vous pouvez
            écrire à <a href="mailto:recrutement@lesjumeaux.ma">recrutement@lesjumeaux.ma</a>. Vous pouvez aussi
            consulter les informations sur vos droits auprès de la <a href="https://www.cndp.ma/">CNDP</a>.
          </p>
        </section>
      </div>
    </article>
  );
}
