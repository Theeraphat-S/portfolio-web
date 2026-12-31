import assert from "node:assert/strict";
import { test } from "node:test";
import { moreProjectsData, projectsData } from "../data/projects.ts";
import { skillCategoriesData } from "../data/skills.ts";
import { projectsUsing } from "./skillProjects.ts";

const skills = skillCategoriesData.flatMap((c) => c.skills);
const used = (name: string) => {
  const skill = skills.find((s) => s.name === name);
  assert.ok(skill, name);
  const { featured, own } = projectsUsing(
    skill,
    projectsData,
    moreProjectsData,
  );
  return [...featured.map((p) => p.id), ...own.map((p) => p.name)];
};

test("a skill lists only the projects that name it", () => {
  assert.deepEqual(used("MySQL"), ["ncds-screening", "pos-system"]);
  assert.deepEqual(used("BLoC / Cubit"), [
    "ncds-screening",
    "WorkXP",
    "LevelUp Money Life",
  ]);
  assert.equal(used("Flutter").length, 5);
  assert.deepEqual(used("Spring Boot"), []);
});

test("every alternative name still matches a project", () => {
  for (const skill of skills.filter((s) => s.tech)) {
    assert.ok(used(skill.name).length > 0, skill.name);
  }
});
