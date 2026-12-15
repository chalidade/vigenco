import type { CSSProperties, FC, ReactNode } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { SceneProps } from "../../lib/Story";
import { Appear, C, Chip, FONT, Frame, Line, MONO, PARTS, Panel, Ticket, Type, TypeIcon, clamp, sp, useCues, W, H } from "./parts";

const TOTAL = 20;
const abs = (x: number, y: number, w?: number, h?: number): CSSProperties => ({ position: "absolute", left: x, top: y, width: w, height: h });
const Small: FC<{ children: ReactNode; style?: CSSProperties }> = ({ children, style }) => (
  <div style={{ fontSize: 22, fontWeight: 600, color: C.muted, letterSpacing: "0.01em", ...style }}>{children}</div>
);
const Body: FC<{ children: ReactNode; style?: CSSProperties }> = ({ children, style }) => (
  <div style={{ fontSize: 30, lineHeight: 1.35, color: C.ink, ...style }}>{children}</div>
);

// 1 · title
const Title: FC<SceneProps> = (p) => {
  const f = useCurrentFrame(), cue = useCues(p);
  const floaters: [("epic" | "story" | "task" | "bug" | "sub"), string, number, number][] =
    [["epic", "Epic", 220, 250], ["story", "Story", 1480, 220], ["task", "Task", 1560, 760], ["bug", "Bug", 260, 780], ["sub", "Sub-task", 1250, 900]];
  return (
    <Frame idx={1} total={TOTAL} part={PARTS[0]} frames={p.frames}>
      {floaters.map(([k, label, x, y], i) => (
        <Appear key={k} at={8 + i * 5} scale style={{ ...abs(x, y + Math.sin((f + i * 40) / 45) * 10), opacity: 0.9 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 22px", background: C.panel, borderRadius: 16, boxShadow: "0 14px 30px -18px rgba(20,26,38,.35)" }}>
            <TypeIcon kind={k} size={30} /><span style={{ fontSize: 26, fontWeight: 700 }}>{label}</span>
          </div>
        </Appear>
      ))}
      <div style={{ ...abs(0, 330, W), display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <Appear at={4}><Chip color={C.indigo} size={26}>Learning guide</Chip></Appear>
        <Appear at={10} style={{ marginTop: 34 }}><div style={{ fontSize: 112, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1 }}>Jira setup &amp;</div></Appear>
        <Appear at={16}><div style={{ fontSize: 112, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1.08, color: C.indigo }}>writing user stories</div></Appear>
        <Appear at={cue("short", 0, 0.4)} style={{ marginTop: 36 }}>
          <Body style={{ color: C.muted, fontSize: 34 }}>From an empty Jira site to stories your team can build and test.</Body>
        </Appear>
      </div>
    </Frame>
  );
};

// 2 · roadmap
const Roadmap: FC<SceneProps> = (p) => {
  const cue = useCues(p);
  const cols: [string, string, string[], number][] = [
    ["Set up Jira", C.task, ["Core concepts", "Setting up a project", "Configuring the project"], cue("set", 0, 0.1)],
    ["Write stories", C.story, ["User story fundamentals", "Writing the story body", "Worked example", "Quick reference"], cue("learn", 0, 0.5)],
  ];
  return (
    <Frame idx={2} total={TOTAL} part={PARTS[0]} frames={p.frames} title="What you'll learn">
      {cols.map(([head, col, items, at], c) => (
        <Appear key={head} at={at} style={abs(80 + c * 900, 290, 860)}>
          <Panel style={{ padding: "40px 48px", height: 600 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 16, height: 52, borderRadius: 8, background: col }} />
              <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: "-0.03em" }}>{head}</div>
            </div>
            <div style={{ marginTop: 36, display: "flex", flexDirection: "column", gap: 22 }}>
              {items.map((it, i) => (
                <Appear key={it} at={at + 8 + i * 6} dx={-20} dy={0}>
                  <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                    <span style={{ width: 54, height: 54, borderRadius: 14, background: `${col}1F`, color: col, display: "grid", placeItems: "center", fontSize: 26, fontWeight: 800 }}>{c === 0 ? i + 1 : i + 4}</span>
                    <span style={{ fontSize: 34, fontWeight: 600 }}>{it}</span>
                  </div>
                </Appear>
              ))}
            </div>
          </Panel>
        </Appear>
      ))}
    </Frame>
  );
};

// 3 · terminology
const Terms: FC<SceneProps> = (p) => {
  const f = useCurrentFrame(), cue = useCues(p);
  const rows: [string, string, number][] = [["Project", "Space", cue("projects", 0, 0.25)], ["Issue", "Work item", cue("issues", 0, 0.4)], ["Issue type", "Work type", cue("issue", 1, 0.55)]];
  return (
    <Frame idx={3} total={TOTAL} part={PARTS[0]} frames={p.frames} title="Same thing, two names">
      <Small style={abs(330, 290)}>Older term</Small>
      <Small style={abs(1110, 290)}>Newer term in Atlassian's docs</Small>
      {rows.map(([a, b, at], i) => (
        <div key={a}>
          <Appear at={at} dx={-30} dy={0} style={abs(330, 340 + i * 160, 480)}>
            <Panel style={{ padding: "30px 36px", fontSize: 44, fontWeight: 700 }}>{a}</Panel>
          </Appear>
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            <Line x1={850} y1={392 + i * 160} x2={1060} y2={392 + i * 160} at={at + 6} color={C.indigo} w={5} />
            <path d={`M1046 ${380 + i * 160} l16 12 -16 12`} stroke={C.indigo} strokeWidth={5} fill="none" strokeLinecap="round" opacity={clamp((f - at - 18) / 6)} />
          </svg>
          <Appear at={at + 12} dx={30} dy={0} style={abs(1110, 340 + i * 160, 480)}>
            <Panel style={{ padding: "30px 36px", fontSize: 44, fontWeight: 700, color: C.indigo, background: C.indigoSoft }}>{b}</Panel>
          </Appear>
        </div>
      ))}
      <Appear at={cue("most", 0, 0.85)} style={abs(330, 860, 1260)}>
        <Body style={{ color: C.muted }}>This guide uses the older names, because most teams still say them.</Body>
      </Appear>
    </Frame>
  );
};

// 4 · projects and keys
const Keys: FC<SceneProps> = (p) => {
  const f = useCurrentFrame(), cue = useCues(p);
  const t0 = cue("project", 0, 0.1), t4 = cue("fourth", 0, 0.55), tk = cue("prefix", 0, 0.35);
  const titles = ["Copy course sections", "Filter course list", "Course completion report", "Admin changes a learner's email", "Certificate shows wrong date", "Prepare staging accounts"];
  const kinds = ["story", "story", "story", "story", "bug", "task"] as const;
  const hot = clamp(sp(f, t4));
  return (
    <Frame idx={4} total={TOTAL} part={PARTS[1]} frames={p.frames} title="Projects and keys">
      <Appear at={t0} style={abs(80, 270, 920)}>
        <Panel style={{ padding: 36, height: 650 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Chip color={C.indigo} solid size={26}>LPE</Chip>
            <div style={{ fontSize: 34, fontWeight: 800 }}>Lerero Platform Enhancement</div>
          </div>
          <Small style={{ marginTop: 8 }}>One project holds the work of one team or product</Small>
          <div style={{ marginTop: 26, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            {titles.map((t, i) => (
              <Appear key={i} at={t0 + 8 + i * 5} scale>
                <Ticket k={`LPE-${i + 1}`} title={t} kind={kinds[i]} hot={i === 3 ? hot : 0} style={{ width: "auto", padding: "16px 20px", transform: i === 3 ? `scale(${1 + 0.04 * hot})` : undefined }} />
              </Appear>
            ))}
          </div>
        </Panel>
      </Appear>
      <Appear at={tk} scale style={abs(1110, 330, 730)}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", fontWeight: 800, fontSize: 200, letterSpacing: "-0.05em" }}>
          <span style={{ color: C.indigo }}>LPE</span><span style={{ color: C.ink }}>-4</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 8 }}>
          <Chip color={C.indigo} size={26}>project key</Chip><Chip color={C.ink} size={26}>issue number</Chip>
        </div>
      </Appear>
      <Appear at={cue("pick", 0, 0.85)} style={abs(1110, 690, 730)}>
        <Panel style={{ padding: "28px 34px", background: "#FFF6E5" }}>
          <Body><b>Pick the key carefully.</b> It appears in every ticket reference, link and report.</Body>
        </Panel>
      </Appear>
    </Frame>
  );
};

// 5 · hierarchy
const Hierarchy: FC<SceneProps> = (p) => {
  const cue = useCues(p);
  const tE = cue("epic", 0, 0.25), tS = cue("stories", 0, 0.5), tSub = cue("sub", 0, 0.75);
  const box = (x: number, y: number, kind: "epic" | "story" | "task" | "bug" | "sub", label: string, at: number, hl = false) => (
    <Appear at={at} scale style={abs(x - 150, y - 50, 300)}>
      <div style={{ height: 100, borderRadius: 20, background: hl ? C.indigoSoft : C.panel, boxShadow: `0 0 0 ${hl ? 4 : 2}px ${hl ? C.indigo : C.line}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, fontSize: 36, fontWeight: 800 }}>
        <TypeIcon kind={kind} size={38} />{label}
      </div>
    </Appear>
  );
  const mids: [number, "story" | "task" | "bug", string][] = [[850, "story", "Story"], [1200, "task", "Task"], [1550, "bug", "Bug"]];
  return (
    <Frame idx={5} total={TOTAL} part={PARTS[1]} frames={p.frames} title="Three levels">
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        {mids.map(([x], i) => <Line key={i} x1={1200} y1={380} x2={x} y2={530} at={tS - 8 + i * 3} />)}
        {mids.map(([x], i) => <Line key={`s${i}`} x1={x} y1={630} x2={1200} y2={780} at={tSub - 8 + i * 3} />)}
      </svg>
      {box(1200, 330, "epic", "Epic", tE)}
      {mids.map(([x, k, l], i) => box(x, 580, k, l, tS + i * 4, k === "story"))}
      {box(1200, 830, "sub", "Sub-task", tSub)}
      {([["Groups the work for one outcome", 330, tE], ["Daily work", 580, tS], ["Can only be a child", 830, tSub]] as [string, number, number][]).map(([t, y, at]) => (
        <Appear key={t} at={at + 6} dx={-20} dy={0} style={abs(120, y - 22, 520)}><Body style={{ color: C.muted, fontWeight: 600 }}>{t}</Body></Appear>
      ))}
      <Appear at={tSub + 30} style={abs(120, 930, 1700)}>
        <Small>Parent and child describe position, not type. An issue shows up to 500 child issues.</Small>
      </Appear>
    </Frame>
  );
};

// 6 · which type
const Types: FC<SceneProps> = (p) => {
  const cue = useCues(p);
  const cards: ["story" | "task" | "bug", string, string, string, number][] = [
    ["story", "Story", "Behaviour a user can see", "An admin changes a learner's email and keeps their progress", cue("story", 0, 0.1)],
    ["task", "Task", "Work with no user-facing behaviour", "Prepare test accounts in the staging environment", cue("task", 0, 0.45)],
    ["bug", "Bug", "A defect", "The certificate shows the wrong completion date", cue("bug", 0, 0.75)],
  ];
  return (
    <Frame idx={6} total={TOTAL} part={PARTS[3]} frames={p.frames} title="Story, Task or Bug?">
      {cards.map(([k, name, rule, ex, at], i) => (
        <Appear key={k} at={at} style={abs(80 + i * 600, 290, 560)}>
          <Panel style={{ padding: 40, height: 600, borderTop: `10px solid ${C[k]}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 44, fontWeight: 800 }}><TypeIcon kind={k} size={46} />{name}</div>
            <div style={{ marginTop: 30, fontSize: 40, fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.02em", minHeight: 150 }}>{rule}</div>
            <Small style={{ marginTop: 40 }}>On a learning platform</Small>
            <Body style={{ marginTop: 10, color: C.muted }}>{ex}</Body>
          </Panel>
        </Appear>
      ))}
    </Frame>
  );
};

// 7 · statuses and boards
const Board: FC<SceneProps> = (p) => {
  const f = useCurrentFrame(), cue = useCues(p);
  const tT = cue("to", 0, 0.2), tP = cue("progress", 0, 0.3), tD = cue("done", 0, 0.4), tM = cue("maps", 0, 0.8);
  const cols: [string, string, number][] = [["To Do", C.todo, tT], ["In Progress", C.prog, tP], ["Done", C.done, tD]];
  const x = 120 + 580 * sp(f, tP) + 580 * sp(f, tD);
  return (
    <Frame idx={7} total={TOTAL} part={PARTS[1]} frames={p.frames} title="Statuses and boards">
      {cols.map(([name, col, at], i) => (
        <div key={name}>
          <Appear at={4 + i * 4} style={abs(80 + i * 580, 270, 540)}>
            <div style={{ height: 640, borderRadius: 24, background: "#E2E7F0", padding: 24 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ fontSize: 30, fontWeight: 800 }}>{name}</div>
                <Appear at={at} scale><Chip color={col} size={22}>{["To do", "In progress", "Done"][i]}</Chip></Appear>
              </div>
              <Appear at={tM + i * 5} style={{ marginTop: 6 }}><Small>status category</Small></Appear>
            </div>
          </Appear>
          {[0, 1].map((r) => (
            <Appear key={r} at={10 + i * 4 + r * 3} style={abs(104 + i * 580, 580 + r * 160, 492)}>
              <Ticket k={`LPE-${[7, 8, 2, 9, 1, 3][i * 2 + r]}`} title={[["Filter course list by status", "Export user list"], ["Course completion report", "Bulk enrol learners"], ["Copy course sections", "Certificate PDF"]][i][r]}
                kind={r ? "task" : "story"} style={{ width: "auto", opacity: 0.8 }} />
            </Appear>
          ))}
        </div>
      ))}
      <Appear at={8} style={{ ...abs(x - 16, 410, 492) }}>
        <Ticket k="LPE-4" title="Admin changes a learner's email" kind="story" hot={1} style={{ width: "auto", transform: `rotate(${(Math.sin(f / 20) * 0.6).toFixed(2)}deg)` }} />
      </Appear>
      <Appear at={tM} style={abs(80, 930, 1760)}>
        <Small>Each column maps to one or more statuses. Scrum boards work in sprints; Kanban boards show a continuous flow.</Small>
      </Appear>
    </Frame>
  );
};

// 8 · team-managed vs company-managed
const Managed: FC<SceneProps> = (p) => {
  const cue = useCues(p);
  const panes: [string, string, [string, string][], number][] = [
    ["Team-managed", C.story, [["Set up by", "Anyone on the team"], ["Configuration", "Simpler; project admins, no Jira admin needed"], ["Choose it when", "You want to start quickly in a self-contained project"]], cue("team", 0, 0.35)],
    ["Company-managed", C.epic, [["Set up by", "Jira admins"], ["Configuration", "Shared schemes and screens across projects"], ["Choose it when", "You need one standard setup or complex permissions"]], cue("company", 0, 0.65)],
  ];
  return (
    <Frame idx={8} total={TOTAL} part={PARTS[2]} frames={p.frames} title="Who runs the project?">
      {panes.map(([name, col, rows, at], i) => (
        <Appear key={name} at={at} style={abs(80 + i * 900, 280, 860)}>
          <Panel style={{ padding: 44, height: 620 }}>
            <Chip color={col} solid size={30}>{name}</Chip>
            <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 30 }}>
              {rows.map(([k, v], r) => (
                <Appear key={k} at={at + 8 + r * 6}>
                  <Small>{k}</Small>
                  <div style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.25, marginTop: 6, letterSpacing: "-0.01em" }}>{v}</div>
                </Appear>
              ))}
            </div>
          </Panel>
        </Appear>
      ))}
      <Appear at={cue("decide", 0, 0.1)} style={abs(80, 930, 1760)}><Small>Decide this first: it sets who can configure the project later.</Small></Appear>
    </Frame>
  );
};

// 9 · create the project
const Create: FC<SceneProps> = (p) => {
  const f = useCurrentFrame(), cue = useCues(p);
  const steps = ["Create space", "Pick a template", "Name it", "Team- or company-managed", "Review defaults", "Set access", "Create"];
  const at = [2, cue("template", 0, 0.1), cue("name", 0, 0.55), cue("name", 0, 0.55) + 12, cue("name", 0, 0.55) + 24, cue("access", 0, 0.7), cue("create", 0, 0.85)];
  const sW = 250;
  return (
    <Frame idx={9} total={TOTAL} part={PARTS[2]} frames={p.frames} title="Create the project">
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <line x1={205} y1={330} x2={205 + sW * 6} y2={330} stroke={C.line} strokeWidth={6} />
        <line x1={205} y1={330} x2={205 + sW * 6 * clamp(interpolate(f, [at[0], at[6]], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))} y2={330} stroke={C.indigo} strokeWidth={6} />
      </svg>
      {steps.map((s, i) => {
        const on = sp(f, at[i]);
        return (
          <div key={s} style={{ ...abs(80 + i * sW, 290, sW), display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
            <div style={{ width: 80, height: 80, borderRadius: 40, display: "grid", placeItems: "center", fontSize: 32, fontWeight: 800,
              background: on > 0.5 ? C.indigo : C.panel, color: on > 0.5 ? "#fff" : C.muted, boxShadow: `0 0 0 3px ${on > 0.5 ? C.indigo : C.line}`, transform: `scale(${1 + 0.12 * Math.sin(Math.PI * clamp(on))})` }}>{i + 1}</div>
            <div style={{ marginTop: 16, fontSize: 25, fontWeight: 700, lineHeight: 1.2, color: on > 0.5 ? C.ink : C.faint, padding: "0 10px" }}>{s}</div>
          </div>
        );
      })}
      <Appear at={cue("scrum", 0, 0.25)} style={abs(80, 530, 860)}>
        <Panel style={{ padding: 36, height: 380 }}>
          <Chip color={C.task} solid size={26}>Scrum</Chip>
          <Body style={{ marginTop: 14 }}>Works in sprints. The board stays empty until a sprint starts.</Body>
          <div style={{ display: "flex", gap: 14, marginTop: 30, alignItems: "flex-end" }}>
            {[0, 1, 2].map((s) => <div key={s} style={{ flex: 1, height: 110, borderRadius: 16, border: `3px dashed ${s === 0 ? C.task : C.line}`, display: "grid", placeItems: "center", fontSize: 24, fontWeight: 700, color: s === 0 ? C.task : C.faint }}>Sprint {s + 1}</div>)}
          </div>
        </Panel>
      </Appear>
      <Appear at={cue("kanban", 0, 0.35)} style={abs(980, 530, 860)}>
        <Panel style={{ padding: 36, height: 380 }}>
          <Chip color={C.story} solid size={26}>Kanban</Chip>
          <Body style={{ marginTop: 14 }}>A continuous flow. You can limit how many issues a column holds.</Body>
          <div style={{ display: "flex", gap: 14, marginTop: 30 }}>
            {["To Do", "In Progress · max 3", "Done"].map((c, i) => (
              <div key={c} style={{ flex: 1, height: 110, borderRadius: 16, background: "#E2E7F0", padding: 12, fontSize: 20, fontWeight: 700, color: C.muted, position: "relative", overflow: "hidden" }}>
                {c}
                <div style={{ position: "absolute", left: 12, right: 12, bottom: 12, height: 34, borderRadius: 8, background: C.panel, transform: `translateY(${i === 1 ? Math.sin(f / 14) * 3 : 0}px)` }} />
              </div>
            ))}
          </div>
        </Panel>
      </Appear>
    </Frame>
  );
};

// 10 · map statuses to columns
const Mapping: FC<SceneProps> = (p) => {
  const f = useCurrentFrame(), cue = useCues(p);
  const tMap = cue("map", 0, 0.15), tRight = cue("right", 0, 0.45), tUn = cue("unmapped", 0, 0.8);
  const st: [string, number][] = [["Backlog", 0], ["Ready for development", 0], ["In Progress", 1], ["In Review", 1], ["Ready to Test", 2], ["Done", 3], ["Cancelled", 3]];
  const cols: [string, number, number][] = [["To Do", 270, 150], ["In Progress", 430, 150], ["Testing", 590, 80], ["Done", 680, 150]];
  const sy = (i: number) => 290 + i * 80;
  const glow = clamp(sp(f, tRight));
  const gone = clamp((f - tUn - 30) / 20);
  return (
    <Frame idx={10} total={TOTAL} part={PARTS[3]} frames={p.frames} title="Map statuses to columns">
      <Small style={abs(120, 248)}>Status</Small>
      <Small style={abs(1240, 230)}>Board column</Small>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        {st.map(([, c], i) => <Line key={i} x1={640} y1={sy(i) + 30} x2={1240} y2={cols[c][1] + cols[c][2] / 2} at={tMap + i * 4} color={i >= 5 ? C.done : "#B9C2D2"} w={4} />)}
      </svg>
      {st.map(([s], i) => (
        <Appear key={s} at={4 + i * 3} dx={-20} dy={0} style={abs(120, sy(i), 520)}>
          <div style={{ height: 60, borderRadius: 14, background: C.panel, display: "flex", alignItems: "center", padding: "0 22px", fontSize: 28, fontWeight: 700, boxShadow: `0 0 0 2px ${i >= 5 ? C.done : C.line}` }}>{s}</div>
        </Appear>
      ))}
      {cols.map(([c, y, h], i) => (
        <Appear key={c} at={6 + i * 4} dx={20} dy={0} style={abs(1240, y, 360)}>
          <div style={{ height: h - 14, borderRadius: 18, background: i === 3 ? `rgba(30,158,99,${0.12 + 0.2 * glow})` : "#E2E7F0", boxShadow: i === 3 ? `0 0 0 ${4 * glow}px ${C.done}` : undefined,
            display: "flex", alignItems: "center", padding: "0 26px", fontSize: 32, fontWeight: 800 }}>{c}</div>
        </Appear>
      ))}
      <Appear at={tRight + 6} style={abs(1240, 830, 600)}><Chip color={C.done} size={24}>Only the right-most column counts as complete</Chip></Appear>
      <Appear at={tUn} style={{ ...abs(120, 880, 1000), opacity: 1 - gone * 0.5 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ height: 60, borderRadius: 14, background: C.panel, display: "flex", alignItems: "center", padding: "0 22px", fontSize: 28, fontWeight: 700, boxShadow: `0 0 0 3px ${C.red}`, opacity: 1 - gone * 0.6, filter: `blur(${gone * 3}px)` }}>Blocked</div>
          <Chip color={C.red} size={24}>Unmapped: its issues disappear from the board</Chip>
        </div>
      </Appear>
    </Frame>
  );
};

// 11 · fields and naming
const Fields: FC<SceneProps> = (p) => {
  const cue = useCues(p);
  const rows: [string, string, number][] = [
    ["Summary", "Admin changes a learner's email", cue("summary", 0, 0.15)], ["Description", "Given that the admin is logged in …", cue("description", 0, 0.2)],
    ["Parent", "Admin account tools  (Epic)", cue("parent", 0, 0.25)], ["Assignee", "Rana", cue("assignee", 0, 0.3)],
    ["Priority", "Medium", cue("priority", 0, 0.35)], ["Labels", "accounts", cue("labels", 0, 0.4)],
  ];
  const tN = cue("name", 0, 0.7);
  return (
    <Frame idx={11} total={TOTAL} part={PARTS[3]} frames={p.frames} title="A lean story screen">
      <Appear at={4} style={abs(80, 270, 960)}>
        <Panel style={{ padding: "34px 40px", height: 650 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 800 }}><TypeIcon kind="story" size={34} />Story</div>
          <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 14 }}>
            {rows.map(([k, v, at]) => (
              <Appear key={k} at={at} dx={-20} dy={0}>
                <div style={{ display: "flex", alignItems: "center", gap: 20, height: 70, borderRadius: 14, background: "#F3F5F9", padding: "0 22px" }}>
                  <span style={{ width: 200, fontSize: 24, fontWeight: 700, color: C.muted }}>{k}</span>
                  <span style={{ fontSize: 28, fontWeight: 600 }}>{v}</span>
                </div>
              </Appear>
            ))}
          </div>
        </Panel>
      </Appear>
      <Appear at={tN} style={abs(1110, 270, 730)}>
        <Panel style={{ padding: "34px 40px", height: 650, background: C.indigoSoft }}>
          <div style={{ fontSize: 36, fontWeight: 800 }}>Naming conventions</div>
          <Small style={{ marginTop: 6 }}>Agree them on day one: Jira doesn't enforce them</Small>
          {([["Epic summary", "the outcome", "Admin course builder"], ["Story summary", "who does what", "Admin changes a learner's email"]] as [string, string, string][]).map(([k, rule, ex], i) => (
            <Appear key={k} at={tN + 10 + i * 10} style={{ marginTop: 40 }}>
              <div style={{ fontSize: 30, fontWeight: 800 }}>{k}: <span style={{ color: C.indigo }}>{rule}</span></div>
              <div style={{ marginTop: 10, fontSize: 28, color: C.muted, fontStyle: "italic" }}>“{ex}”</div>
            </Appear>
          ))}
          <Appear at={tN + 34} style={{ marginTop: 40 }}><Body style={{ fontSize: 26, color: C.muted }}>Add another field only when someone will use it in a filter or report.</Body></Appear>
        </Panel>
      </Appear>
    </Frame>
  );
};

// 12 · the story format
const Format: FC<SceneProps> = (p) => {
  const cue = useCues(p);
  const tA = cue("as", 0, 0.12), tW = cue("want", 0, 0.18), tS = cue("so", 0, 0.24), tEx = cue("example", 0, 0.4);
  const tC = cue("course", 0, 0.5), tCopy = cue("copy", 0, 0.65), tB = cue("build", 0, 0.8);
  const slots: [string, string, string, string, number][] = [
    ["As a", "persona", "Who is this for?", C.story, tA], ["I want to", "goal", "What are they trying to achieve?", C.task, tW], ["so that", "reason", "Why does it matter?", C.amber, tS]];
  return (
    <Frame idx={12} total={TOTAL} part={PARTS[4]} frames={p.frames} title="The story format">
      <div style={{ ...abs(80, 290, 1760), display: "flex", gap: 22, flexWrap: "wrap", alignItems: "center", fontSize: 54, fontWeight: 800, letterSpacing: "-0.02em" }}>
        {slots.map(([lead, slot, , col, at]) => (
          <Appear key={slot} at={at} scale style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span>{lead}</span>
            <span style={{ padding: "6px 22px", borderRadius: 16, background: `${col}22`, color: col, border: `3px dashed ${col}` }}>[{slot}]</span>
          </Appear>
        ))}
      </div>
      <div style={{ ...abs(80, 420, 1760), display: "flex", gap: 28 }}>
        {slots.map(([, slot, q, col, at]) => (
          <Appear key={slot} at={at + 8} style={{ flex: 1 }}>
            <Panel style={{ padding: "24px 28px", borderLeft: `8px solid ${col}` }}>
              <div style={{ fontSize: 30, fontWeight: 800, textTransform: "capitalize" }}>{slot}</div>
              <Body style={{ fontSize: 28, color: C.muted }}>{q}</Body>
            </Panel>
          </Appear>
        ))}
      </div>
      <Appear at={tEx} style={abs(80, 650, 1760)}>
        <Panel style={{ padding: "36px 44px" }}>
          <Small>Example</Small>
          <div style={{ marginTop: 10, fontSize: 42, fontWeight: 700, lineHeight: 1.3, letterSpacing: "-0.015em" }}>
            As a <Appear at={tC} style={{ display: "inline-block" }}><span style={{ color: C.story }}>Course Admin</span></Appear>, I want to{" "}
            <Appear at={tCopy} style={{ display: "inline-block" }}><span style={{ color: C.task }}>copy sections from another course</span></Appear> so that{" "}
            <Appear at={tB} style={{ display: "inline-block" }}><span style={{ color: C.amber }}>I can build a new course without retyping content</span></Appear>.
          </div>
        </Panel>
      </Appear>
    </Frame>
  );
};

// 13 · INVEST
const Invest: FC<SceneProps> = (p) => {
  const f = useCurrentFrame(), cue = useCues(p);
  const t: [string, string, string, number][] = [
    ["I", "Independent", "Buildable in any order", cue("independent", 0, 0.3)], ["N", "Negotiable", "States the need, not a fixed solution", cue("negotiable", 0, 0.4)],
    ["V", "Valuable", "Delivers something a user cares about", cue("valuable", 0, 0.5)], ["E", "Estimable", "The team can size it", cue("estimable", 0, 0.6)],
    ["S", "Small", "Fits in one sprint", cue("small", 0, 0.7)], ["T", "Testable", "Someone can check it is done", cue("testable", 0, 0.85)],
  ];
  return (
    <Frame idx={13} total={TOTAL} part={PARTS[4]} frames={p.frames} title="Check it with INVEST">
      {t.map(([l, word, desc, at], i) => {
        const r = clamp(sp(f, at, 120, 16));
        return (
          <Appear key={l} at={4 + i * 3} style={abs(80 + i * 296, 300, 272)}>
            <div style={{ height: 560, borderRadius: 26, background: r > 0.5 ? C.panel : C.indigo, color: r > 0.5 ? C.ink : "#fff", padding: "34px 26px",
              boxShadow: "0 20px 44px -26px rgba(20,26,38,.4)", transform: `perspective(900px) rotateY(${(Math.abs(Math.cos(Math.PI * r)) * 0 + (1 - Math.abs(2 * r - 1)) * 70).toFixed(1)}deg)` }}>
              <div style={{ fontSize: r > 0.5 ? 96 : 190, fontWeight: 900, lineHeight: 1, color: r > 0.5 ? C.indigo : "#fff", letterSpacing: "-0.04em" }}>{l}</div>
              {r > 0.5 ? (
                <div style={{ marginTop: 30 }}>
                  <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.02em" }}>{word}</div>
                  <Body style={{ marginTop: 14, fontSize: 27, color: C.muted }}>{desc}</Body>
                </div>
              ) : null}
            </div>
          </Appear>
        );
      })}
    </Frame>
  );
};

// 14 · split a large story
const Split: FC<SceneProps> = (p) => {
  const f = useCurrentFrame(), cue = useCues(p);
  const lanes: [string, string, string, string, number][] = [
    ["Persona", "One story per user type", "Course Admin builds a course · Facilitator views the course", C.story, cue("persona", 0, 0.35)],
    ["Step", "One story per step", "Admin picks a learner · enters a new email · confirms", C.task, cue("step", 0, 0.45)],
    ["Rule", "One business rule at a time", "Completed courses first, then in-progress courses", C.epic, cue("rule", 0, 0.55)],
    ["Path", "Normal flow first, then exceptions", "The change succeeds · the email is already in use", C.amber, cue("path", 0, 0.65)],
  ];
  const tW = cue("weeks", 0, 0.1);
  const shrink = clamp(sp(f, lanes[0][4] - 6));
  return (
    <Frame idx={14} total={TOTAL} part={PARTS[4]} frames={p.frames} title="Split a large story">
      <Appear at={tW} style={{ ...abs(80, 280, 1760), opacity: 1 - 0.55 * shrink }}>
        <div style={{ height: 120, borderRadius: 22, background: C.panel, boxShadow: `0 0 0 3px ${C.red}`, display: "flex", alignItems: "center", gap: 20, padding: "0 34px", fontSize: 32, fontWeight: 700 }}>
          <TypeIcon kind="story" size={40} />A story that would take weeks
          <span style={{ marginLeft: "auto" }}><Chip color={C.red} size={24}>Too big for one sprint</Chip></span>
        </div>
      </Appear>
      {lanes.map(([name, how, ex, col, at], i) => (
        <Appear key={name} at={at} dy={-40} style={abs(80 + i * 445, 450, 420)}>
          <Panel style={{ padding: 32, height: 470, borderTop: `10px solid ${col}` }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: col }}>Split by</div>
            <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: "-0.03em" }}>{name}</div>
            <div style={{ marginTop: 18, fontSize: 30, fontWeight: 700, lineHeight: 1.25 }}>{how}</div>
            <Body style={{ marginTop: 22, fontSize: 25, color: C.muted }}>{ex}</Body>
          </Panel>
        </Appear>
      ))}
    </Frame>
  );
};

// 15 · weak vs strong
const Mark: FC<{ at: number; color: string; children: ReactNode }> = ({ at, color, children }) => {
  const f = useCurrentFrame();
  const p = clamp(sp(f, at));
  return <span style={{ background: `linear-gradient(${color}33, ${color}33) no-repeat 0 85% / ${p * 100}% 40%`, color: p > 0.4 ? color : undefined }}>{children}</span>;
};
const WeakStrong: FC<SceneProps> = (p) => {
  const cue = useCues(p);
  const tU = cue("user", 0, 0.1), tF = cue("fast", 0, 0.15), tT = cue("tested", 0, 0.3), tL = cue("learner", 0, 0.4), tC = cue("that", 1, 0.9);
  return (
    <Frame idx={15} total={TOTAL} part={PARTS[4]} frames={p.frames} title="Weak or strong?">
      <Appear at={tU - 4} style={abs(80, 290, 840)}>
        <Panel style={{ padding: 40, height: 560, boxShadow: `0 0 0 3px ${C.red}, 0 22px 50px -24px rgba(20,26,38,.28)` }}>
          <Chip color={C.red} size={24}>Weak</Chip>
          <div style={{ marginTop: 30, fontSize: 46, fontWeight: 700, lineHeight: 1.3 }}>
            As a <Mark at={tU + 4} color={C.red}>user</Mark>, I want a <Mark at={tF} color={C.red}>fast</Mark>, <Mark at={tF + 6} color={C.red}>easy</Mark> certificate page.
          </div>
          <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 14 }}>
            <Appear at={tU + 10}><Chip color={C.red} size={24}>Vague persona</Chip></Appear>
            <Appear at={tT}><Chip color={C.red} size={24}>“Fast” and “easy” can't be tested</Chip></Appear>
          </div>
        </Panel>
      </Appear>
      <Appear at={tL} style={abs(1000, 290, 840)}>
        <Panel style={{ padding: 40, height: 560, boxShadow: `0 0 0 3px ${C.green}, 0 22px 50px -24px rgba(20,26,38,.28)` }}>
          <Chip color={C.green} size={24}>Strong</Chip>
          <div style={{ marginTop: 30, fontSize: 40, fontWeight: 700, lineHeight: 1.3 }}>
            As a <span style={{ color: C.story }}>learner</span>, I want to <span style={{ color: C.task }}>download my certificate as a PDF after I complete a course</span> so that <span style={{ color: C.amber }}>I can share proof of completion</span>.
          </div>
          <Appear at={tC} style={{ marginTop: 34 }}><Chip color={C.green} size={24}>Testable</Chip></Appear>
        </Panel>
      </Appear>
    </Frame>
  );
};

// 16 · the story body
const BodyScene: FC<SceneProps> = (p) => {
  const cue = useCues(p);
  const tG = cue("given", 0, 0.25), tWh = cue("when", 0, 0.3), tTh = cue("then", 0, 0.35), tN = cue("numbered", 0, 0.5), tThird = cue("third", 0, 0.7), tOne = cue("checkable", 0, 0.85);
  const lines: [string, number, string?][] = [
    ["Given that <who> is logged in and has <precondition>,", tG], ["When <action or trigger>,", tWh], ["Then,", tTh], ["", tN],
    ["1. The system should <behaviour>.", tN], ["2. <User type> should be able to <capability>:", tN + 24], ["    1. <detail>", tN + 48], ["    2. <detail>", tN + 60],
    ["3. The system should <rule> (to be confirmed).", tN + 72, C.amber],
  ];
  const notes: [string, string, number][] = [["Given", "the precondition: who is logged in, in what state", tG], ["When", "the action or trigger", tWh],
    ["Third person", "“The system should…”, never “I”", tThird], ["One per line", "each line is one behaviour a tester can check", tOne]];
  return (
    <Frame idx={16} total={TOTAL} part={PARTS[5]} frames={p.frames} title="Write the story body">
      <Appear at={4} style={abs(80, 270, 1060)}>
        <div style={{ height: 650, borderRadius: 26, background: "#151B28", padding: "40px 44px", fontFamily: MONO, fontSize: 28, lineHeight: 1.7, color: "#DCE3F0" }}>
          {lines.map(([t, at, col], i) => <div key={i} style={{ minHeight: 47, whiteSpace: "pre", color: col ?? (i < 3 ? "#A7B4FF" : "#DCE3F0") }}><Type text={t} at={at} cps={45} caret={false} /></div>)}
        </div>
      </Appear>
      <div style={{ ...abs(1190, 280, 650), display: "flex", flexDirection: "column", gap: 22 }}>
        {notes.map(([k, v, at]) => (
          <Appear key={k} at={at + 6} dx={30} dy={0}>
            <Panel style={{ padding: "22px 28px" }}>
              <div style={{ fontSize: 30, fontWeight: 800, color: C.indigo }}>{k}</div>
              <Body style={{ fontSize: 26, color: C.muted }}>{v}</Body>
            </Panel>
          </Appear>
        ))}
      </div>
    </Frame>
  );
};

// 17 · testable requirements
const Testable: FC<SceneProps> = (p) => {
  const f = useCurrentFrame(), cue = useCues(p);
  const tStrike = cue("quickly", 0, 0.35), tFix = tStrike + 24;
  const strike = clamp(interpolate(f, [tStrike, tStrike + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const habits: [string, number][] = [["Name the actor", cue("actor", 0, 0.12)], ["Use exact values", cue("exact", 0, 0.22)], ["No vague words", cue("vague", 0, 0.32)], ["Mark it “to be confirmed”", cue("confirmed", 0, 0.75)]];
  return (
    <Frame idx={17} total={TOTAL} part={PARTS[5]} frames={p.frames} title="Make every line testable">
      <Appear at={4} style={abs(80, 280, 1760)}>
        <Panel style={{ padding: "30px 40px", display: "flex", alignItems: "center", gap: 24 }}>
          <Chip color={C.red} size={24}>Vague</Chip>
          <div style={{ position: "relative", fontSize: 40, fontWeight: 700, color: strike > 0.5 ? C.faint : C.ink }}>
            The system should handle errors well.
            <div style={{ position: "absolute", left: 0, top: "52%", height: 5, width: `${strike * 100}%`, background: C.red, borderRadius: 3 }} />
          </div>
        </Panel>
      </Appear>
      <Appear at={tFix} style={abs(80, 440, 1760)}>
        <Panel style={{ padding: "30px 40px", display: "flex", alignItems: "center", gap: 24, boxShadow: `0 0 0 3px ${C.green}` }}>
          <Chip color={C.green} size={24}>Testable</Chip>
          <div style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.3 }}>The system should show an error message and keep the Download button available if the certificate cannot be generated.</div>
        </Panel>
      </Appear>
      <div style={{ ...abs(80, 720, 1760), display: "flex", gap: 22 }}>
        {habits.map(([h, at], i) => (
          <Appear key={h} at={at} scale style={{ flex: 1 }}>
            <Panel style={{ padding: "26px 28px", height: 170 }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: C.indigo }}>{i + 1}</div>
              <div style={{ marginTop: 10, fontSize: 32, fontWeight: 800, lineHeight: 1.2 }}>{h}</div>
            </Panel>
          </Appear>
        ))}
      </div>
    </Frame>
  );
};

// 18 · edge cases
const Edges: FC<SceneProps> = (p) => {
  const cue = useCues(p);
  const cases: [string, string, number][] = [
    ["Time zones", "Whose time zone decides a date?", cue("time", 0, 0.3)], ["Grace periods", "Just after a deadline or expiry?", cue("grace", 0, 0.4)],
    ["Month ends", "29 February, 31 January?", cue("month", 0, 0.5)], ["Content added later", "After a learner has started?", cue("content", 0, 0.6)],
    ["Data retention", "Records of expired learners?", cue("data", 0, 0.7)], ["User types", "Who can and can't do it?", cue("user", 0, 0.8)],
    ["Failure", "What does the user see?", cue("failure", 0, 0.9)],
  ];
  return (
    <Frame idx={18} total={TOTAL} part={PARTS[5]} frames={p.frames} title="Ask about edge cases">
      {cases.map(([k, q, at], i) => {
        const row = i < 4 ? 0 : 1, colI = i < 4 ? i : i - 4, offset = row ? 222 : 0;
        return (
          <Appear key={k} at={at} scale style={abs(80 + offset + colI * 445, 300 + row * 300, 420)}>
            <Panel style={{ padding: "30px 32px", height: 260 }}>
              <div style={{ width: 54, height: 54, borderRadius: 16, background: C.indigoSoft, color: C.indigo, display: "grid", placeItems: "center", fontSize: 30, fontWeight: 900 }}>?</div>
              <div style={{ marginTop: 18, fontSize: 36, fontWeight: 800, letterSpacing: "-0.02em" }}>{k}</div>
              <Body style={{ marginTop: 8, fontSize: 26, color: C.muted }}>{q}</Body>
            </Panel>
          </Appear>
        );
      })}
      <Appear at={cue("before", 0, 0.05)} style={abs(80, 930, 1760)}><Small>Most defects come from cases nobody wrote down.</Small></Appear>
    </Frame>
  );
};

// 19 · worked example
const Example: FC<SceneProps> = (p) => {
  const f = useCurrentFrame(), cue = useCues(p);
  const tV = cue("vague", 0, 0.2), tB = cue("becomes", 0, 0.4), tPre = cue("precondition", 0, 0.65), tTr = cue("trigger", 0, 0.75), tFive = cue("five", 0, 0.85);
  const flags = ["Names a topic, not an outcome", "“User”: which user type?", "No precondition", "“Easy” and “mobile” can't be tested", "Not linked to the Epic"];
  const dim = clamp(sp(f, tB)) * 0.45;
  const code: [string, number, string?][] = [
    ["Summary: Learner downloads a completion certificate", tB + 6, C.ink], ["Parent: Course completion certificates", tB + 12],
    ["Given that the learner is logged in and has completed", tPre, C.story], ["  all required activities in a certificate course,", tPre + 4, C.story],
    ["When the learner opens the course page,", tTr, C.task], ["Then,", tTr + 4],
    ["1. The system should show a Download certificate button.", tFive], ["2. Selecting it generates a PDF with name, course, date.", tFive + 4],
    ["3. The date uses the provider's time zone (to be confirmed).", tFive + 8, C.amber], ["4. No button for a course the learner hasn't completed.", tFive + 12],
    ["5. If generation fails, show an error; keep the button.", tFive + 16],
  ];
  return (
    <Frame idx={19} total={TOTAL} part={PARTS[6]} frames={p.frames} title="From vague to buildable">
      <Appear at={tV} style={{ ...abs(80, 270, 700), opacity: 1 - dim }}>
        <Panel style={{ padding: 34, height: 660, boxShadow: `0 0 0 3px ${C.red}` }}>
          <Chip color={C.red} size={22}>First draft</Chip>
          <div style={{ marginTop: 20, fontFamily: MONO, fontSize: 25, lineHeight: 1.55 }}>
            <div><b>Summary:</b> Certificates</div>
            <div style={{ marginTop: 8, color: C.muted }}>As a user I want certificates so I can download them. Should be easy and work on mobile.</div>
          </div>
          <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 12 }}>
            {flags.map((fl, i) => (
              <Appear key={fl} at={tV + 10 + i * 6} dx={-16} dy={0}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 25, fontWeight: 600 }}>
                  <span style={{ width: 34, height: 34, borderRadius: 17, background: C.red, color: "#fff", display: "grid", placeItems: "center", fontSize: 20, fontWeight: 800, flex: "none" }}>{i + 1}</span>{fl}
                </div>
              </Appear>
            ))}
          </div>
        </Panel>
      </Appear>
      <Appear at={tB} dx={40} dy={0} style={abs(820, 270, 1020)}>
        <Panel style={{ padding: 34, height: 660, boxShadow: `0 0 0 3px ${C.green}` }}>
          <Chip color={C.green} size={22}>Improved story</Chip>
          <div style={{ marginTop: 18, fontFamily: MONO, fontSize: 24, lineHeight: 1.62 }}>
            {code.map(([t, at, col], i) => <div key={i} style={{ minHeight: 39, whiteSpace: "pre", color: col ?? C.ink, fontWeight: i === 0 ? 700 : 400 }}><Type text={t} at={at} cps={70} caret={false} /></div>)}
          </div>
        </Panel>
      </Appear>
    </Frame>
  );
};

// 20 · checklist and close
const Close: FC<SceneProps> = (p) => {
  const f = useCurrentFrame(), cue = useCues(p);
  const tC = cue("checklist", 0, 0.2), tTry = cue("try", 0, 0.6);
  const items = ["The summary says who does what", "The user type is named exactly", "The opening gives the precondition and trigger", "Each line is one behaviour a tester can check",
    "No vague words like “quickly” or “easy”", "Edge cases checked", "Open items marked “to be confirmed”", "Fits one sprint and is linked to its Epic"];
  return (
    <Frame idx={20} total={TOTAL} part={PARTS[7]} frames={p.frames} title="Before you submit">
      <Appear at={4} style={abs(80, 270, 1060)}>
        <Panel style={{ padding: "32px 40px", height: 660 }}>
          <Small>Story quality checklist</Small>
          <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 16 }}>
            {items.map((it, i) => {
              const at = tC + i * 7, on = clamp(sp(f, at, 180, 15));
              return (
                <div key={it} style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 30, fontWeight: 600, color: on > 0.5 ? C.ink : C.faint }}>
                  <svg width={40} height={40} viewBox="0 0 24 24" style={{ flex: "none" }}>
                    <rect x={1.5} y={1.5} width={21} height={21} rx={6} fill={on > 0.5 ? C.green : "none"} stroke={on > 0.5 ? C.green : C.line} strokeWidth={2} />
                    <path d="M6.5 12.5l3.6 3.6 7.4-8" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={20} strokeDashoffset={20 * (1 - on)} />
                  </svg>
                  {it}
                </div>
              );
            })}
          </div>
        </Panel>
      </Appear>
      <Appear at={tTry} style={abs(1200, 270, 640)}>
        <Panel style={{ padding: "40px 44px", height: 660, background: C.indigo, color: "#fff" }}>
          <div style={{ fontSize: 26, fontWeight: 700, opacity: 0.8 }}>Try it</div>
          <div style={{ marginTop: 18, fontSize: 50, fontWeight: 800, lineHeight: 1.12, letterSpacing: "-0.03em" }}>Rewrite one request from your backlog as a story.</div>
          <div style={{ marginTop: 26, fontSize: 30, lineHeight: 1.35, opacity: 0.9 }}>Then run it through INVEST and the checklist.</div>
          <div style={{ position: "absolute", left: 44, right: 44, bottom: 40, fontSize: 20, opacity: 0.75, lineHeight: 1.4 }}>Based on “Jira setup and writing user stories: a learning guide”. Menu names change; check Atlassian's docs for details.</div>
        </Panel>
      </Appear>
    </Frame>
  );
};

export const scenes = [Title, Roadmap, Terms, Keys, Hierarchy, Types, Board, Managed, Create, Mapping, Fields, Format, Invest, Split, WeakStrong, BodyScene, Testable, Edges, Example, Close];
