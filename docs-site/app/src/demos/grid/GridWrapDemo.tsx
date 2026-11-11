import { Grid } from "@rtdui/core";
import { Cell } from "./Cell";

export default function Demo() {
  return (
    <Grid>
      <Grid.Col span={4}>
        <Cell tone={0}>span 4</Cell>
      </Grid.Col>
      <Grid.Col span={4}>
        <Cell tone={1}>span 4</Cell>
      </Grid.Col>
      <Grid.Col span={4}>
        <Cell tone={2}>span 4</Cell>
      </Grid.Col>
      <Grid.Col span={4}>
        <Cell tone={3}>span 4</Cell>
      </Grid.Col>
    </Grid>
  );
}
Demo.displayName = "GridWrapDemo";
