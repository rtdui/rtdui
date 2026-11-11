import { Divider, FloatingSelect, Splitter } from "@rtdui/core";

export default function Demo() {
  return (
    <div className="flex flex-col gap-4">
      nearest:
      <Splitter redistribute="nearest" className="h-40">
        <Splitter.Pane defaultSize={25} min={15}>
          <div className="h-full bg-primary text-primary-content flex justify-center items-center">
            Pane A
          </div>
        </Splitter.Pane>
        <Splitter.Pane defaultSize={25} min={15}>
          <div className="h-full bg-secondary text-secondary-content flex justify-center items-center">
            Pane B
          </div>
        </Splitter.Pane>
        <Splitter.Pane defaultSize={25} min={15}>
          <div className="h-full bg-accent text-accent-content flex justify-center items-center">
            Pane C
          </div>
        </Splitter.Pane>
        <Splitter.Pane defaultSize={25} min={15}>
          <div className="h-full bg-warning text-warning-content flex justify-center items-center">
            Pane D
          </div>
        </Splitter.Pane>
      </Splitter>
      <Divider direction="horizontal" />
      equal:
      <Splitter redistribute="equal" className="h-40">
        <Splitter.Pane defaultSize={25} min={15}>
          <div className="h-full bg-primary text-primary-content flex justify-center items-center">
            Pane A
          </div>
        </Splitter.Pane>
        <Splitter.Pane defaultSize={25} min={15}>
          <div className="h-full bg-secondary text-secondary-content flex justify-center items-center">
            Pane B
          </div>
        </Splitter.Pane>
        <Splitter.Pane defaultSize={25} min={15}>
          <div className="h-full bg-accent text-accent-content flex justify-center items-center">
            Pane C
          </div>
        </Splitter.Pane>
        <Splitter.Pane defaultSize={25} min={15}>
          <div className="h-full bg-warning text-warning-content flex justify-center items-center">
            Pane D
          </div>
        </Splitter.Pane>
      </Splitter>
    </div>
  );
}
Demo.displayName = "SplitterRedistributeDemo";
