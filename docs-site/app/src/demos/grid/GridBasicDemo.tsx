import { Grid } from "@rtdui/core";
import { Cell } from "./Cell";

export default function Demo() {
  return (
    <Grid>
      <Grid.Col span={8}>
        <Cell tone={0}>span 8</Cell>
      </Grid.Col>
      <Grid.Col span={4}>
        <Cell tone={1}>span 4</Cell>
      </Grid.Col>
      <Grid.Col span={7}>
        <Cell tone={2}>span 7</Cell>
      </Grid.Col>
      <Grid.Col span={5}>
        <Cell tone={3}>span 5</Cell>
      </Grid.Col>
      <Grid.Col span={6}>
        <Cell tone={4}>span 6</Cell>
      </Grid.Col>
      <Grid.Col span={3}>
        <Cell tone={5}>span 3</Cell>
      </Grid.Col>
      <Grid.Col span={3}>
        <Cell tone={6}>span 3</Cell>
      </Grid.Col>
      <Grid.Col span={10}>
        <Cell tone={7}>span 10</Cell>
      </Grid.Col>
      <Grid.Col span={2}>
        <Cell tone={8}>span 2</Cell>
      </Grid.Col>
    </Grid>
  );
}
Demo.displayName = "GridBasicDemo";
