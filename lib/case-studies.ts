import type { Locale } from "./i18n";

export type Figure = { caption: string } & (
  | {
      kind: "image";
      src: string;
      width: number;
      height: number;
      alt: string;
      /** Taller version for narrow screens, when the wide one stops being legible. */
      mobile?: { src: string; width: number; height: number };
    }
  | { kind: "flow"; steps: string[] }
  | { kind: "states"; items: { state: string; value: string; hint: string; tone: FieldTone }[] }
  | { kind: "odds"; head: [string, string, string]; rows: [string, string, string][] }
  | {
      kind: "proposal";
      id: string;
      ask: string;
      proposal: string;
      detail: string;
      confirm: string;
      dismiss: string;
      done: string;
      undo: string;
      undone: string;
      dismissed: string;
      restart: string;
    }
);
export type FieldTone = "empty" | "focus" | "error" | "disabled";

export type CaseSection = {
  label?: string;
  title: string;
  body: string[];
  figures?: Figure[];
};

export type CaseStudyContent = {
  company: string;
  title: string;
  intro: string;
  facts: [label: string, value: string][];
  hero: Figure;
  sections: CaseSection[];
  note?: string;
  link?: { label: string; href: string };
};

type CaseStudyEntry = { indexable: boolean } & Record<Locale, CaseStudyContent>;

const caseStudies = {
  chamo: {
    indexable: true,
    en: {
      company: "Chamo",
      title: "When a finance app should act, and when it should ask",
      intro:
        "Chamo reads your bank's alerts and sorts your spending. It records what's clear on its own, and stops to ask about the rest.",
      facts: [
        ["Role", "Product design and engineering"],
        ["Type", "My own product"],
        ["Status", "In active development"],
        ["Tools", "Next.js, React Native, Convex"]
      ],
      hero: {
        kind: "image",
        src: "/work/chamo-steps-en.webp",
        width: 1788,
        height: 586,
        mobile: { src: "/work/chamo-steps-en-mobile.webp", width: 630, height: 1730 },
        alt: "Three steps in Chamo: a bank alert is forwarded, the app reads amount, merchant, category and account, and the person approves the expense.",
        caption: "From an email to an approved expense. Image from chamo.co, with sample data."
      },
      sections: [
        {
          title: "The problem",
          body: [
            "Writing down every expense is tedious, so Chamo reads the bank's email alert, or a screenshot, and fills in the rest.",
            "But software that reads your money can get it wrong. An amount, a category or an account has to be easy to check, without turning each purchase into another form."
          ]
        },
        {
          label: "Decision 1",
          title: "Act when it's clear, ask when it isn't",
          body: [
            "A purchase goes in on its own only when nothing about it is in doubt: the account is known, it doesn't look like a repeat, and there's a solid reason for the category, such as a rule you set or how you've sorted that merchant before.",
            "Everything else waits for you. The card puts together the four things you need to recognize a purchase: merchant, amount, category and account. If it all looks right, it takes one tap."
          ],
          figures: [
            {
              kind: "image",
              src: "/work/chamo-review-en.webp",
              width: 1120,
              height: 1140,
              alt: "Chamo's review card with an expense of 45,000 pesos at Rappi, the Food category, a credit card and the Approve button.",
              caption: "The review card. Image from chamo.co, with sample data."
            }
          ]
        },
        {
          label: "Decision 2",
          title: "Say what will change, in plain words",
          body: [
            "The app also has an assistant that can propose changes. Each proposal is a card that says what would change, and nothing does until the person confirms it.",
            "You should be able to read the card once, know what will happen, and say yes or no."
          ],
          figures: [
            {
              kind: "proposal",
              id: "rappi",
              ask: "“The Rappi one was food”",
              proposal: "Move Rappi from Transport to Food",
              detail: "$45.000 · yesterday · credit card",
              confirm: "Confirm",
              dismiss: "Not now",
              done: "Done. Rappi is now in Food.",
              undo: "Undo",
              undone: "Undone. Rappi is back in Transport.",
              dismissed: "Nothing changed. Rappi is still in Transport.",
              restart: "Try again",
              caption: "Try it. This is a simplified version made for this page, with made-up data."
            }
          ]
        },
        {
          label: "Decision 3",
          title: "Keep the reason and the way back",
          body: [
            "Every entry the app makes on its own keeps the reason behind it, and you can undo it. The assistant's card works the same way: once the change is made, it offers Undo.",
            "Not every undo can go through. If something changed afterwards, the app says so and points you to where you can fix it."
          ]
        },
        {
          title: "What's worth testing next",
          body: [
            "Three questions need people, not code. Can someone explain a proposal before confirming it? Do they notice a wrong category? Do they find undo when they need it?"
          ]
        },
        {
          title: "The takeaway",
          body: [
            "With money, a correct answer isn't enough if the person can't tell what changed. The sentence on the card and the way back matter as much as the automation."
          ]
        }
      ],
      note: "Chamo's code is private. Every amount on this page is made up, and the brands shown are only examples: Chamo isn't affiliated with them.",
      link: { label: "Visit chamo.co", href: "https://www.chamo.co" }
    },
    es: {
      company: "Chamo",
      title: "Cuándo una app de finanzas debe actuar y cuándo debe preguntar",
      intro:
        "Chamo lee los avisos de tu banco y ordena tus gastos. Registra solo lo que está claro y se detiene a preguntar por lo demás.",
      facts: [
        ["Rol", "Diseño de producto e ingeniería"],
        ["Tipo", "Producto propio"],
        ["Estado", "En desarrollo activo"],
        ["Herramientas", "Next.js, React Native, Convex"]
      ],
      hero: {
        kind: "image",
        src: "/work/chamo-steps-es.webp",
        width: 1788,
        height: 586,
        mobile: { src: "/work/chamo-steps-es-mobile.webp", width: 630, height: 1730 },
        alt: "Tres pasos en Chamo: se reenvía un aviso del banco, la app lee monto, comercio, categoría y cuenta, y la persona aprueba el gasto.",
        caption: "De un correo a un gasto aprobado. Imagen de chamo.co, con datos de ejemplo."
      },
      sections: [
        {
          title: "El problema",
          body: [
            "Anotar cada gasto es tedioso, así que Chamo lee el correo del banco, o un pantallazo, y llena lo demás.",
            "Pero un programa que lee tu plata se puede equivocar. Un monto, una categoría o una cuenta tienen que ser fáciles de revisar, sin convertir cada compra en otro formulario."
          ]
        },
        {
          label: "Decisión 1",
          title: "Actuar cuando está claro, preguntar cuando no",
          body: [
            "Una compra entra sola únicamente cuando nada en ella genera dudas: la cuenta se conoce, no parece repetida y hay una buena razón para su categoría, como una regla tuya o la forma en que has ordenado ese comercio antes.",
            "Todo lo demás te espera. La tarjeta reúne las cuatro cosas que necesitas para reconocer una compra: comercio, monto, categoría y cuenta. Si todo está bien, es un toque."
          ],
          figures: [
            {
              kind: "image",
              src: "/work/chamo-review-es.webp",
              width: 1120,
              height: 1140,
              alt: "Tarjeta de revisión de Chamo con un gasto de 45.000 pesos en Rappi, la categoría Comida, una tarjeta de crédito y el botón Aprobar.",
              caption: "La tarjeta de revisión. Imagen de chamo.co, con datos de ejemplo."
            }
          ]
        },
        {
          label: "Decisión 2",
          title: "Decir qué va a cambiar, en palabras normales",
          body: [
            "La app también tiene un asistente que puede proponer cambios. Cada propuesta es una tarjeta que dice qué cambiaría, y nada cambia hasta que la persona confirma.",
            "Deberías poder leer la tarjeta una vez, saber qué va a pasar y decir sí o no."
          ],
          figures: [
            {
              kind: "proposal",
              id: "rappi",
              ask: "«Lo de Rappi era comida»",
              proposal: "Pasar Rappi de Transporte a Comida",
              detail: "$45.000 · ayer · tarjeta de crédito",
              confirm: "Confirmar",
              dismiss: "Ahora no",
              done: "Listo. Rappi quedó en Comida.",
              undo: "Deshacer",
              undone: "Deshecho. Rappi volvió a Transporte.",
              dismissed: "No cambió nada. Rappi sigue en Transporte.",
              restart: "Probar otra vez",
              caption: "Pruébalo. Es una versión simplificada hecha para esta página, con datos inventados."
            }
          ]
        },
        {
          label: "Decisión 3",
          title: "Guardar la razón y el camino de vuelta",
          body: [
            "Cada registro que la app hace sola guarda la razón, y lo puedes deshacer. La tarjeta del asistente funciona igual: cuando el cambio queda hecho, ofrece Deshacer.",
            "No siempre se puede deshacer. Si algo cambió después, la app lo dice y te muestra dónde corregirlo."
          ]
        },
        {
          title: "Qué vale la pena probar ahora",
          body: [
            "Hay tres preguntas que necesitan personas, no código. ¿Alguien puede explicar una propuesta antes de confirmarla? ¿Nota una categoría equivocada? ¿Encuentra cómo deshacer cuando lo necesita?"
          ]
        },
        {
          title: "La conclusión",
          body: [
            "Con la plata, una respuesta correcta no basta si la persona no entiende qué cambió. La frase de la tarjeta y el camino de vuelta importan tanto como la automatización."
          ]
        }
      ],
      note: "El código de Chamo es privado. Todos los montos de esta página son inventados y las marcas que aparecen son solo ejemplos: Chamo no está afiliado a ellas.",
      link: { label: "Visitar chamo.co", href: "https://www.chamo.co" }
    }
  }
} satisfies Record<string, CaseStudyEntry>;

export type CaseSlug = keyof typeof caseStudies;
export const caseSlugs = Object.keys(caseStudies) as CaseSlug[];
export const getCaseStudy = (slug: CaseSlug): CaseStudyEntry => caseStudies[slug];
