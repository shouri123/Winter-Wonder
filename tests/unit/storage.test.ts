import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { safeStorage } from "@/lib/storage";

describe("safeStorage persistence helper", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("reads and writes valid JSON values with ww: namespace", () => {
    const ok = safeStorage.set("ww:quiz-result", "cozy");
    expect(ok).toBe(true);
    expect(safeStorage.get("ww:quiz-result", null)).toBe("cozy");
  });

  it("returns fallback when stored JSON is corrupted", () => {
    window.localStorage.setItem("ww:card-draft", "{not-valid-json");
    const result = safeStorage.get("ww:card-draft", { recipient: "" });
    expect(result).toEqual({ recipient: "" });
  });

  it("returns fallback when validation predicate rejects stored value", () => {
    window.localStorage.setItem("ww:quiz-result", JSON.stringify(12345));
    const isString = (v: unknown): v is string => typeof v === "string";
    expect(safeStorage.get("ww:quiz-result", "none", isString)).toBe("none");
  });

  it("handles localStorage.setItem QuotaExceededError gracefully", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Quota exceeded", "QuotaExceededError");
    });

    expect(() => safeStorage.set("ww:wish-draft", "Peace")).not.toThrow();
    expect(safeStorage.set("ww:wish-draft", "Peace")).toBe(false);
  });

  it("handles localStorage.getItem SecurityError gracefully", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("Access denied", "SecurityError");
    });

    expect(() => safeStorage.get("ww:audio-preference", false)).not.toThrow();
    expect(safeStorage.get("ww:audio-preference", false)).toBe(false);
  });
});
