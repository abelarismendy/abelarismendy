"use client";

import { useEffect, useRef, useState } from "react";
import type { FieldTone, Figure } from "@/lib/case-studies";

type FigureOf<K extends Figure["kind"]> = Extract<Figure, { kind: K }>;

export function FieldStates({ items }: { items: FigureOf<"states">["items"] }) {
  const mark: Record<FieldTone, string> = { empty: "", focus: "", error: "!", disabled: "✓" };

  return (
    <ul className="field-states">
      {items.map((item) => (
        <li key={item.state} className={`field-state field-state--${item.tone}`}>
          <span className="field-state__name">{item.state}</span>
          <span className="field-state__box">
            <span>
              {item.value}
              {item.tone === "focus" ? <i className="field-state__caret" aria-hidden="true" /> : null}
            </span>
            {mark[item.tone] ? <b aria-hidden="true">{mark[item.tone]}</b> : null}
          </span>
          <span className="field-state__hint">{item.hint}</span>
        </li>
      ))}
    </ul>
  );
}

function ProposalDemo({ figure }: { figure: FigureOf<"proposal"> }) {
  const [step, setStep] = useState<"asking" | "done" | "undone" | "dismissed">("asking");
  const nextButton = useRef<HTMLButtonElement>(null);
  const touched = useRef(false);

  // The pressed button disappears, so keyboard focus moves to the next available action.
  useEffect(() => {
    if (touched.current) nextButton.current?.focus();
  }, [step]);

  const go = (next: typeof step) => {
    touched.current = true;
    setStep(next);
  };
  const status = { asking: "", done: figure.done, undone: figure.undone, dismissed: figure.dismissed }[step];

  return (
    <div className="proposal">
      <p className="proposal__ask">{figure.ask}</p>
      <div className="proposal__card">
        {step === "asking" ? (
          <>
            <p className="proposal__title">{figure.proposal}</p>
            <p className="proposal__detail">{figure.detail}</p>
          </>
        ) : null}
        <p className="proposal__status" role="status">
          {status}
        </p>
        <div className="proposal__actions">
          {step === "asking" ? (
            <>
              <button ref={nextButton} type="button" className="button-link button-link--primary" onClick={() => go("done")}>
                {figure.confirm}
              </button>
              <button type="button" className="button-link button-link--quiet" onClick={() => go("dismissed")}>
                {figure.dismiss}
              </button>
            </>
          ) : (
            <button
              ref={nextButton}
              type="button"
              className="button-link button-link--quiet"
              onClick={() => go(step === "done" ? "undone" : "asking")}
            >
              {step === "done" ? figure.undo : figure.restart}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function FigureContent({ figure, priority }: { figure: Figure; priority: boolean }) {
  switch (figure.kind) {
    case "image":
      return (
        <picture>
          {figure.mobile ? (
            <source
              media="(max-width: 760px)"
              srcSet={figure.mobile.src}
              width={figure.mobile.width}
              height={figure.mobile.height}
            />
          ) : null}
          <img
            src={figure.src}
            width={figure.width}
            height={figure.height}
            alt={figure.alt}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding={priority ? "auto" : "async"}
          />
        </picture>
      );
    case "states":
      return <FieldStates items={figure.items} />;
    case "flow":
      return (
        <ol className="case-flow">
          {figure.steps.map((step, index) => (
            <li key={step}>
              <span aria-hidden="true">{index + 1}</span>
              <strong>{step}</strong>
            </li>
          ))}
        </ol>
      );
    case "odds":
      return (
        <table className="case-odds">
          <thead>
            <tr>
              {figure.head.map((cell) => (
                <th key={cell} scope="col">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {figure.rows.map(([name, ...cells]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {cells.map((cell) => (
                  <td key={cell}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "proposal":
      return <ProposalDemo figure={figure} />;
  }
}

export function CaseFigure({ figure, priority = false }: { figure: Figure; priority?: boolean }) {
  return (
    <figure className={`case-figure case-figure--${figure.kind}`}>
      <div className="case-figure__frame">
        <FigureContent figure={figure} priority={priority} />
      </div>
      <figcaption>{figure.caption}</figcaption>
    </figure>
  );
}
