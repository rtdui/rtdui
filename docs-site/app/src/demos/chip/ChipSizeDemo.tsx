import { Chip } from "@rtdui/core";

export default function Demo() {
  return (
    <div className="flex gap-4 items-center lg:justify-center">
      <Chip label="xl" onDelete={() => {}} size="xl" />
      <Chip label="lg" onDelete={() => {}} size="lg" />
      <Chip label="md(默认)" onDelete={() => {}} size="md" />
      <Chip label="sm" onDelete={() => {}} size="sm" />
      <Chip label="xs" onDelete={() => {}} size="xs" />
    </div>
  );
}
Demo.displayName = "ChipSizeDemo";
