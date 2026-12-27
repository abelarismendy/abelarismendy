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
  return (
    <div className="proposal" data-proposal={figure.id}>
      <p className="proposal__ask">{figure.ask}</p>
      <div className="proposal__card">
        <p className="proposal__title" data-show="asking">{figure.proposal}</p>
        <p className="proposal__detail" data-show="asking">{figure.detail}</p>
        <p
          className="proposal__status"
          role="status"
          data-done={figure.done}
          data-undone={figure.undone}
          data-dismissed={figure.dismissed}
        />
        <div className="proposal__actions">
          <button type="button" className="button-link button-link--primary" data-show="asking" value="done">
            {figure.confirm}
          </button>
          <button type="button" className="button-link button-link--quiet" data-show="asking" value="dismissed">
            {figure.dismiss}
          </button>
          <button type="button" className="button-link button-link--quiet" data-show="done" value="undone" hidden>
            {figure.undo}
          </button>
          <button type="button" className="button-link button-link--quiet" data-show="undone dismissed" value="asking" hidden>
            {figure.restart}
          </button>
        </div>
      </div>
    </div>
  );
}

// Keep the translated copy at the same step, moving focus only in the active one.
export function ProposalControls() {
  const script = `document.addEventListener('click', event => {
  const button = event.target.closest('.proposal button');
  if (!button) return;
  const step = button.value;
  const active = button.closest('.proposal');
  for (const demo of document.querySelectorAll('.proposal')) {
    if (demo.dataset.proposal !== active.dataset.proposal) continue;
    for (const item of demo.querySelectorAll('[data-show]')) {
      item.hidden = !item.dataset.show.split(' ').includes(step);
    }
    const status = demo.querySelector('[role="status"]');
    status.textContent = status.dataset[step] || '';
  }
  active.querySelector('button:not([hidden])').focus();
});`;
  return <script id="proposal-controls" dangerouslySetInnerHTML={{ __html: script }} />;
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
            loading="lazy"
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
