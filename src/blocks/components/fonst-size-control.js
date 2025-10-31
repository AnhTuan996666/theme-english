import { FontSizePicker } from "@wordpress/components";

export function FontsSizeControl({ fontSizes, onChange }) {
  return (
    <div className="admin-fonts-size-control">
      <FontSizePicker
        value={ fontSizes }
        onChange={(value) => onChange(value)}
      />
    </div>
  );
}
