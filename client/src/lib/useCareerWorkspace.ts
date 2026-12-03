import { useCallback, useEffect, useRef, useState } from "react";
import { trpc } from "./trpc";
import { initialState, type CareerState } from "@shared/career";

function workspaceId() {
  try {
    const existing = localStorage.getItem("careeros-workspace-id");
    if (
      existing &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        existing
      )
    )
      return existing;
    const id = crypto.randomUUID();
    localStorage.setItem("careeros-workspace-id", id);
    return id;
  } catch {
    return crypto.randomUUID();
  }
}
function cachedState(): CareerState {
  try {
    const raw = localStorage.getItem("careeros-state");
    return raw
      ? { ...structuredClone(initialState), ...JSON.parse(raw) }
      : structuredClone(initialState);
  } catch {
    return structuredClone(initialState);
  }
}
function hasUnsyncedChanges() {
  try {
    return localStorage.getItem("careeros-unsynced") === "1";
  } catch {
    return false;
  }
}
function markUnsynced(value: boolean) {
  try {
    if (value) localStorage.setItem("careeros-unsynced", "1");
    else localStorage.removeItem("careeros-unsynced");
  } catch {
    /* Cloud sync remains available. */
  }
}
export function useCareerWorkspace() {
  const [workspace] = useState(workspaceId);
  const [state, setState] = useState<CareerState>(cachedState);
  const [sync, setSync] = useState<"loading" | "saved" | "saving" | "local">(
    "loading"
  );
  const [ready, setReady] = useState(false);
  const [retryTick, setRetryTick] = useState(0);
  const changed = useRef(hasUnsyncedChanges());
  const revision = useRef(0);
  const applied = useRef(false);
  const utils = trpc.useUtils();
  const load = trpc.career.load.useQuery(
    { workspace },
    { retry: 1, refetchOnWindowFocus: false }
  );
  const save = trpc.career.save.useMutation();
  const saveRef = useRef(save.mutateAsync);
  saveRef.current = save.mutateAsync;
  const queue = useRef(Promise.resolve());
  useEffect(() => {
    if (applied.current || (!load.data && !load.isError)) return;
    applied.current = true;
    if (load.data?.state && !changed.current) setState(load.data.state);
    setReady(true);
    setSync(load.isError ? "local" : changed.current ? "saving" : "saved");
  }, [load.data, load.isError]);
  const update = useCallback((patch: Partial<CareerState>) => {
    changed.current = true;
    markUnsynced(true);
    revision.current += 1;
    setSync("saving");
    setState(previous => {
      const next = { ...previous, ...patch };
      try {
        localStorage.setItem("careeros-state", JSON.stringify(next));
      } catch {
        /* Best-effort local cache. */
      }
      return next;
    });
  }, []);
  const retry = useCallback(() => {
    changed.current = true;
    setSync("saving");
    setRetryTick(value => value + 1);
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("careeros-state", JSON.stringify(state));
    } catch {
      /* Cloud sync remains available. */
    }
    if (!ready || !changed.current) return;
    const currentRevision = revision.current;
    const timer = setTimeout(() => {
      queue.current = queue.current
        .catch(() => {})
        .then(async () => {
          try {
            await saveRef.current({ workspace, state });
            utils.career.load.setData({ workspace }, { state });
            if (revision.current === currentRevision) {
              setSync("saved");
              markUnsynced(false);
            }
          } catch {
            if (revision.current === currentRevision) setSync("local");
          }
        });
    }, 500);
    return () => clearTimeout(timer);
  }, [state, workspace, ready, retryTick, utils]);
  return { state, update, workspace, sync, retry };
}
