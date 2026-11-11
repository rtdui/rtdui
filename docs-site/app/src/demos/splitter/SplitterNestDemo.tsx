import { Splitter } from "@rtdui/core";

export default function Demo() {
  return (
    <Splitter className="h-40">
      <Splitter.Pane defaultSize={20} min={15}>
        <div className="h-full bg-primary text-primary-content flex justify-center items-center">
          Left Initial 20%, min 15%
        </div>
      </Splitter.Pane>
      <Splitter.Pane defaultSize={80}>
        <Splitter orientation="vertical" className="h-full">
          <Splitter.Pane defaultSize={50} className="bg-secondary">
            <div className="h-full bg-secondary text-secondary-content flex justify-center items-center">
              Right-UP 50%
            </div>
          </Splitter.Pane>
          <Splitter.Pane defaultSize={50}>
            <div className="h-full bg-accent text-accent-content flex justify-center items-center">
              Right-Down 50%
            </div>
          </Splitter.Pane>
        </Splitter>
      </Splitter.Pane>
    </Splitter>
  );
}
Demo.displayName = "SplitterNestDemo";
