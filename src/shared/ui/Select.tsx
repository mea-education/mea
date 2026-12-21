import { Dropdown, type DropdownOption } from "./Dropdown";
import { filterInput } from "./fields";

/** A filter dropdown in the site's style. `label` is read out by screen readers. */
export function Select({ label, options, value, onChange, className = "" }: { label: string; options: DropdownOption[]; value: string; onChange: (value: string) => void; className?: string }) {
  return (
    <div className={className}>
      <Dropdown label={label} options={options} value={value} onChange={onChange} className={filterInput} />
    </div>
  );
}
