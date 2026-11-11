import { JoinGroup, Button } from "@rtdui/core";

export default function Demo() {
  return (
    <JoinGroup>
      {(cssClass) =>
        ["a", "b", "c"].map((d) => (
          <Button key={d} className={cssClass}>
            {d}
          </Button>
        ))
      }
    </JoinGroup>
  );
}
Demo.displayName = "JoinGroupButtonsDemo";
