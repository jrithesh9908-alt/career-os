import { beforeEach, describe, expect, it, vi } from "vitest";
import { randomUUID } from "node:crypto";
import { initialState } from "../shared/career";
import type { TrpcContext } from "./_core/context";
const mocks = vi.hoisted(() => ({ getDb: vi.fn(), invokeLLM: vi.fn() }));
vi.mock("./db", () => ({ getDb: mocks.getDb }));
vi.mock("./_core/llm", () => ({ invokeLLM: mocks.invokeLLM }));
import { appRouter } from "./routers";
const caller = appRouter.createCaller({
  user: null,
  req: { headers: {}, protocol: "https" },
  res: {},
} as TrpcContext);

beforeEach(() => vi.clearAllMocks());
describe("career workspace", () => {
  it("rejects invalid workspace capabilities", async () => {
    await expect(
      caller.career.load({ workspace: "guessable" })
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(mocks.getDb).not.toHaveBeenCalled();
  });
  it("returns a new-workspace result without writing sample data", async () => {
    const limit = vi.fn().mockResolvedValue([]);
    const db = {
      select: () => ({ from: () => ({ where: () => ({ limit }) }) }),
    };
    mocks.getDb.mockResolvedValue(db);
    await expect(
      caller.career.load({ workspace: randomUUID() })
    ).resolves.toEqual({ state: null });
  });
  it("reports database failure instead of pretending to sync", async () => {
    mocks.getDb.mockResolvedValue(null);
    await expect(
      caller.career.save({ workspace: randomUUID(), state: initialState })
    ).rejects.toMatchObject({ code: "INTERNAL_SERVER_ERROR" });
  });
  it("validates profile limits before saving", async () => {
    await expect(
      caller.career.save({
        workspace: randomUUID(),
        state: {
          ...initialState,
          profile: { ...initialState.profile, goal: "" },
        },
      })
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });
  it("rejects project links that embed credentials", async () => {
    await expect(
      caller.career.save({
        workspace: randomUUID(),
        state: {
          ...initialState,
          projects: [
            {
              id: "project-1",
              title: "Example",
              description: "A project",
              url: "https://student:password@example.com/project",
              tags: ["web"],
            },
          ],
        },
      })
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });
  it("saves validated state with an upsert", async () => {
    const onDuplicateKeyUpdate = vi.fn().mockResolvedValue({});
    const values = vi.fn(() => ({ onDuplicateKeyUpdate }));
    mocks.getDb.mockResolvedValue({ insert: () => ({ values }) });
    const workspace = randomUUID();
    await expect(
      caller.career.save({ workspace, state: initialState })
    ).resolves.toEqual({ success: true });
    expect(values).toHaveBeenCalledWith({
      id: workspace,
      payload: initialState,
    });
  });
});
describe("Orbit career guidance", () => {
  const input = () => ({
    workspace: randomUUID(),
    messages: [{ role: "user" as const, content: "What should I learn?" }],
    profile: initialState.profile,
    interests: ["Design"],
    progress: "1/5 milestones",
  });
  it("includes student context and the conversation in a real model request", async () => {
    mocks.invokeLLM.mockResolvedValue({
      choices: [{ message: { content: "Build one small project." } }],
    });
    await expect(caller.career.chat(input())).resolves.toEqual({
      content: "Build one small project.",
    });
    const call = mocks.invokeLLM.mock.calls[0][0];
    expect(call.model).toBe("gpt-6-luna");
    expect(call.messages[0].content).toContain("Software Engineer");
    expect(call.messages[1].content).toBe("What should I learn?");
  });
  it("reports empty AI output as a recoverable failure", async () => {
    mocks.invokeLLM.mockResolvedValue({
      choices: [{ message: { content: "" } }],
    });
    await expect(caller.career.chat(input())).rejects.toMatchObject({
      code: "INTERNAL_SERVER_ERROR",
    });
  });
  it("limits repeated calls from one workspace", async () => {
    mocks.invokeLLM.mockResolvedValue({
      choices: [{ message: { content: "A small next step." } }],
    });
    const sameInput = input();
    for (let i = 0; i < 10; i++) await caller.career.chat(sameInput);
    await expect(caller.career.chat(sameInput)).rejects.toMatchObject({
      code: "TOO_MANY_REQUESTS",
    });
    expect(mocks.invokeLLM).toHaveBeenCalledTimes(10);
  });
});
