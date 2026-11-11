import { Chip } from "@rtdui/core";

export default function Demo() {
  return (
    <div className="flex flex-col gap-4 lg:justify-center">
      disabled:
      <Chip label="xl" disabled onDelete={() => {}} />
      readOnly:
      <Chip label="xl" readOnly onDelete={() => {}} />
    </div>
  );
}
Demo.displayName = "ChipDisabledAndReadOnlyDemo";
