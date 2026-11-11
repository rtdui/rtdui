import { Grid } from "@rtdui/core";
import { Cell } from "./Cell";

export default function Demo() {
  return (
    <div>
      <pre className="pb-4">
        mode = "media"
        <br />
        colGap = &#123; base: 1, md: 6, lg: 12 &#125;
        <br />
        span = &#123; base:6, md:4, xl:2 &#125;
      </pre>
      <Grid colGap={{ base: 1, md: 6, lg: 12 }}>
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <Grid.Col key={index} span={{ base: 6, md: 4, xl: 2 }}>
            <Cell tone={index}>#{index + 1}</Cell>
          </Grid.Col>
        ))}
      </Grid>
    </div>
  );
}
Demo.displayName = "GridMediaModeDemo";
