import { Link } from "@rtdui/core";

export default function Demo() {
  return (
    <div className="flex gap-4 items-center">
      <Link href="/" hover color="primary">
        Link
      </Link>
    </div>
  );
}
Demo.displayName = "LinkHoverDemo";
