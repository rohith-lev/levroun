import { Photo } from "./Photo";
import type { Copy } from "@/lib/pages";
export function GuideVisual({ copy }: { copy: Copy }) {
  return (
    <aside className="illustration">
      <Photo copy={copy} slot="Example" />
      <h3>{copy.exampleTitle}</h3>
      <p>{copy.example}</p>
    </aside>
  );
}
export function AreaCase({ copy }: { copy: Copy }) {
  return (
    <>
      <Photo copy={copy} slot="Example" />
      <div className="areaCase">
        {["Customer request", "Software task", "Film brief"].map((label, i) => (
          <div key={label}>
            <small>{label}</small>
            <strong>{copy["task" + i]}</strong>
          </div>
        ))}
      </div>
      <p>{copy.example}</p>
    </>
  );
}
