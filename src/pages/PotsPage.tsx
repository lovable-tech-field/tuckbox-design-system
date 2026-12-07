import { Plus } from "lucide-react";
import { Badge, Button, Container, Grid, GridItem, PageHeader, PotCard } from "../index";
import { pots } from "./data";

export function PotsPage() {
  return (
    <Container style={{ display: "flex", flexDirection: "column", gap: "var(--layout-section-gap)" }}>
      <PageHeader title="Pots" description="Money set aside for things you want. Round-ups go to one pot at a time." actions={<Button><Plus /> New pot</Button>} />
      <Grid>
        {pots.map((p) => (
          <GridItem key={p.id} span={4} spanMd={4} spanXl={4}>
            <PotCard name={p.name} saved={p.saved} goal={p.goal} goalNote={p.goalNote} tone={p.tone} note={p.note} tag={<Badge tone={p.tone === "highlight" ? "highlight" : p.tone === "money-in" ? "money-in" : "info"}>{p.tag}</Badge>} />
          </GridItem>
        ))}
      </Grid>
    </Container>
  );
}
