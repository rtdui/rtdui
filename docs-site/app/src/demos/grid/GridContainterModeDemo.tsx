import { Grid } from "@rtdui/core";
import { Cell } from "./Cell";

export default function Demo() {
  return (
    <div>
      <pre className="pb-4">
        mode = "container"
        <br />
        colGap = &#123; base: 1, md: 6, "2xl": 12 &#125;
        <br />
        span = &#123; base: 6, md: 4, 2xl: 2 &#125;
      </pre>
      <div className="rounded border border-dashed border-gray-300 p-3 resize-x overflow-auto">
        <Grid
          mode="container"
          colGap={{ base: 1, md: 6, "2xl": 12 }}
          rowGap={2}
        >
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <Grid.Col key={index} span={{ base: 6, md: 4, "2xl": 2 }}>
              <Cell tone={index}>#{index + 1}</Cell>
            </Grid.Col>
          ))}
        </Grid>
      </div>
    </div>
  );
}

Demo.displayName = "GridContainterModeDemo";
