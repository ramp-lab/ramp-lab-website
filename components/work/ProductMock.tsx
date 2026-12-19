import { cn } from "@/lib/utils";

/**
 * Stylised interface illustrations for RampLab projects.
 * These are original diagrams evoking each product's domain —
 * they are NOT screenshots. No real client UI is reproduced.
 */
export function ProductMock({
  variant,
  className,
  figLabel,
}: {
  variant:
    | "legal-intelligence"
    | "inventory-invoicing"
    | "proiq-academy"
    | "ats-checker"
    | "lyk-social"
    | "doctor-practice"
    | "agency-landing";
  className?: string;
  figLabel?: string;
}) {
  return (
    <figure
      aria-hidden="true"
      className={cn(
        "overflow-hidden bg-white shadow-[inset_0_0_0_1px_#ebe9e4]",
        className
      )}
    >
      {/* window chrome */}
      <div className="flex items-center gap-1.5 border-b border-[#ebe9e4] bg-[#fbfaf7] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ebe9e4]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ebe9e4]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#acdf40]" />
        <span className="ml-3 hidden rounded-full bg-white px-3 py-0.5 text-[11px] text-muted-foreground shadow-[inset_0_0_0_1px_#ebe9e4] sm:block">
          {figLabel ?? "ramplab — production build"}
        </span>
      </div>
      <div className="p-4 sm:p-5">{renderVariant(variant)}</div>
    </figure>
  );
}

function Shell({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div>
      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </p>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Bar({ w, tone = "default" }: { w: string; tone?: "default" | "accent" | "faint" }) {
  return (
    <div
      className={cn(
        "h-2 rounded-full",
        tone === "accent" && "bg-[#9c84f4]",
        tone === "default" && "bg-[#d9d7d2]",
        tone === "faint" && "bg-[#ebe9e4]"
      )}
      style={{ width: w }}
    />
  );
}

function renderVariant(
  variant: "legal-intelligence" | "inventory-invoicing" | "proiq-academy" | "ats-checker" | "lyk-social" | "doctor-practice" | "agency-landing"
) {
  switch (variant) {
    case "legal-intelligence":
      return (
        <Shell label="audit findings — flagged anomalies">
          {[
            { id: "TXN-8841", tag: "duplicate vendor payment", level: "high", w: "92%" },
            { id: "TXN-7719", tag: "missing approval chain", level: "high", w: "78%" },
            { id: "TXN-6530", tag: "off-cycle journal entry", level: "medium", w: "54%" },
            { id: "TXN-5422", tag: "rounded-amount pattern", level: "low", w: "31%" },
          ].map((row) => (
            <div key={row.id} className="rounded-xl bg-[#fdfdfc] p-3 shadow-[inset_0_0_0_1px_#ebe9e4]">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-foreground">{row.id}</span>
                <span
                  className={cn(
                    "font-mono text-[10px] uppercase tracking-[0.14em]",
                    "rounded-full px-2 py-0.5",
                    row.level === "high" && "bg-[#ffe3e9] text-[#b4234f]",
                    row.level === "medium" && "bg-[#ffecd9] text-[#a14d0d]",
                    row.level === "low" && "bg-secondary text-muted-foreground"
                  )}
                >
                  {row.level} risk
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{row.tag}</p>
              <div className="mt-2 h-1 rounded-full bg-[#f1efea]">
                <div
                  className={cn("h-1 rounded-full", row.level === "high" ? "bg-[#ef6f98]" : row.level === "medium" ? "bg-[#ff964a]" : "bg-[#cfcdc8]")}
                  style={{ width: row.w }}
                />
              </div>
            </div>
          ))}
        </Shell>
      );

    case "inventory-invoicing":
      return (
        <Shell label="INV-2026-0141 — intra-state · cgst + sgst">
          {[
            { item: "Bearing unit — 6204-ZZ", qty: "40 pcs", amt: "₹18,400" },
            { item: "Grease cartridge — EP2", qty: "120 pcs", amt: "₹9,600" },
            { item: "V-belt — B-section", qty: "25 pcs", amt: "₹6,250" },
          ].map((row) => (
            <div
              key={row.item}
              className="flex items-center justify-between gap-3 rounded-xl bg-[#fdfdfc] px-3 py-2.5 shadow-[inset_0_0_0_1px_#ebe9e4]"
            >
              <div>
                <p className="text-xs text-foreground">{row.item}</p>
                <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">{row.qty} · in stock</p>
              </div>
              <span className="font-mono text-xs text-foreground">{row.amt}</span>
            </div>
          ))}
          <div className="space-y-1.5 rounded-xl bg-[#f4fbe1] p-3 font-mono text-[11px] shadow-[inset_0_0_0_1px_#dcefae]">
            <div className="flex justify-between text-muted-foreground"><span>CGST @ 9%</span><span>₹3,082</span></div>
            <div className="flex justify-between text-muted-foreground"><span>SGST @ 9%</span><span>₹3,082</span></div>
            <div className="flex justify-between text-foreground"><span>Total</span><span>₹40,414</span></div>
          </div>
        </Shell>
      );

    case "proiq-academy":
      return (
        <Shell label="cohort progress — web dev batch 04">
          {[
            { course: "React fundamentals", pct: "86%", done: "12/14 modules" },
            { course: "APIs & databases", pct: "64%", done: "9/14 modules" },
            { course: "Deployment & DevOps", pct: "38%", done: "5/13 modules" },
          ].map((row) => (
            <div key={row.course} className="rounded-xl bg-[#fdfdfc] p-3 shadow-[inset_0_0_0_1px_#ebe9e4]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-foreground">{row.course}</p>
                <span className="font-mono text-[11px] text-[#6b55d6]">{row.pct}</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-[#f1efea]">
                <div className="h-1.5 rounded-full bg-gradient-to-r from-[#d2c3ff] to-[#9c84f4]" style={{ width: row.pct }} />
              </div>
              <p className="mt-1.5 font-mono text-[11px] text-muted-foreground">{row.done}</p>
            </div>
          ))}
        </Shell>
      );

    case "ats-checker":
      return (
        <Shell label="resume score — live analysis">
          <div className="flex items-center gap-4 rounded-xl bg-[#fdfdfc] p-4 shadow-[inset_0_0_0_1px_#ebe9e4]">
            <div className="font-display text-5xl tracking-[-0.04em] text-foreground">82</div>
            <div className="space-y-1.5">
              <Bar w="120px" tone="accent" />
              <Bar w="90px" />
              <Bar w="105px" tone="faint" />
            </div>
          </div>
          {[
            { k: "Keyword coverage", v: "Good — 18/22 matched" },
            { k: "Section completeness", v: "Missing: certifications" },
          ].map((row) => (
            <div key={row.k} className="rounded-xl bg-[#fdfdfc] px-3 py-2.5 shadow-[inset_0_0_0_1px_#ebe9e4]">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">{row.k}</p>
              <p className="mt-1 text-xs text-foreground">{row.v}</p>
            </div>
          ))}
        </Shell>
      );

    case "lyk-social":
      return (
        <Shell label="discovery feed — realtime">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex gap-3 rounded-xl bg-[#fdfdfc] p-3 shadow-[inset_0_0_0_1px_#ebe9e4]">
              <div className={cn("h-8 w-8 shrink-0 rounded-full", ["ic-k", "ic-b", "ic-t"][i])} />
              <div className="flex-1 space-y-1.5">
                <Bar w="45%" />
                <Bar w="85%" tone="faint" />
                <div className="flex gap-3 pt-1 font-mono text-[10px] text-muted-foreground">
                  <span>♥ 214</span><span>↻ 32</span><span className="text-[#4d7c0f]">● live</span>
                </div>
              </div>
            </div>
          ))}
        </Shell>
      );

    case "doctor-practice":
      return (
        <Shell label="today's clinic — appointments">
          {[
            { t: "09:30", p: "Follow-up — hypertension review", s: "confirmed" },
            { t: "10:15", p: "New patient — intake + records", s: "checked in" },
            { t: "11:00", p: "Prescription renewal + labs", s: "confirmed" },
          ].map((row) => (
            <div key={row.t} className="flex items-center gap-3 rounded-xl bg-[#fdfdfc] px-3 py-2.5 shadow-[inset_0_0_0_1px_#ebe9e4]">
              <span className="rounded-md bg-[#e6efff] px-1.5 py-0.5 font-mono text-xs text-[#2f5fc4]">{row.t}</span>
              <p className="flex-1 text-xs text-foreground">{row.p}</p>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{row.s}</span>
            </div>
          ))}
        </Shell>
      );

    case "agency-landing":
      return (
        <Shell label="landing — above the fold">
          <div className="rounded-xl bg-[#fdfdfc] p-4 shadow-[inset_0_0_0_1px_#ebe9e4]">
            <Bar w="30%" tone="accent" />
            <div className="mt-3 space-y-1.5">
              <Bar w="90%" />
              <Bar w="70%" />
            </div>
            <div className="mt-4 flex gap-2">
              <div className="rounded-full bg-[#141414] px-4 py-1.5 text-[10px] font-medium text-white">Get started</div>
              <div className="rounded-full px-4 py-1.5 text-[10px] font-medium text-muted-foreground shadow-[inset_0_0_0_1px_#ebe9e4]">View work</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["LCP 0.9s", "CLS 0.01", "INP 42ms"].map((m) => (
              <div key={m} className="rounded-xl bg-[#f4fbe1] px-2 py-2 text-center font-mono text-[10px] text-[#4d7c0f]">
                {m}
              </div>
            ))}
          </div>
        </Shell>
      );
  }
}
