import React from "react";
import { describe, expect, it, beforeEach } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ToastProvider } from "@/components/ui/ToastProvider";
import {
  WonderlandProgressProvider,
  useWonderlandProgress,
} from "@/features/progress/WonderlandProgressProvider";
import {
  ACHIEVEMENT_BADGES,
  ELF_RANKS,
  WONDERLAND_STATIONS,
  applyActivityProgress,
  createDefaultProgress,
  getElfRank,
  isExplorerProgressState,
  recordCountryVisit,
  recordDeliveryRun,
  recordEraExplored,
  recordMysteryChapter,
  recordSnowGlobeSaved,
  recordVillagePresent,
  unlockAchievementBadge,
} from "@/lib/progress";

describe("explorer progression domain logic", () => {
  it("computes Elf Ranks across XP thresholds", () => {
    expect(ELF_RANKS).toHaveLength(5);
    expect(getElfRank(0)).toMatchObject({
      title: "Snowflake Scout",
      minXp: 0,
      nextXp: 100,
    });
    expect(getElfRank(100)).toMatchObject({
      title: "Workshop Apprentice",
      minXp: 100,
      nextXp: 250,
    });
    expect(getElfRank(250)).toMatchObject({
      title: "Sleigh Navigator",
      minXp: 250,
      nextXp: 450,
    });
    expect(getElfRank(450)).toMatchObject({
      title: "Master Toymaker",
      minXp: 450,
      nextXp: 700,
    });
    expect(getElfRank(700)).toMatchObject({
      title: "North Pole Legend",
      minXp: 700,
      nextXp: null,
    });
    expect(getElfRank(-10).title).toBe("Snowflake Scout");
  });

  it("awards activity XP once and unlocks Little Explorer at 5 activities", () => {
    let state = createDefaultProgress();
    for (const id of ["a1", "a2", "a3", "a4"]) {
      state = applyActivityProgress(state, id, 15).next;
    }
    expect(state.xp).toBe(60);
    expect(applyActivityProgress(state, "a1", 15).addedXp).toBe(0);

    const fifth = applyActivityProgress(state, "a5", 15);
    expect(fifth.newlyUnlocked.map((b) => b.id)).toContain("little-explorer");
    expect(fifth.next.xp).toBe(105);
  });

  it("unlocks Golden Bell when all 5 village presents are found and World Traveler at 6 countries", () => {
    let state = createDefaultProgress();
    for (const id of ["p1", "p2", "p3", "p4"]) {
      state = recordVillagePresent(state, id).next;
    }
    expect(recordVillagePresent(state, "p1").addedXp).toBe(0);

    const fifthPresent = recordVillagePresent(state, "p5");
    expect(fifthPresent.newlyUnlocked.map((b) => b.id)).toContain("golden-bell");
    state = fifthPresent.next;

    for (const c of ["germany", "japan", "mexico", "sweden", "philippines"]) {
      state = recordCountryVisit(state, c).next;
    }
    expect(recordCountryVisit(state, "germany").addedXp).toBe(0);

    const sixthCountry = recordCountryVisit(state, "india");
    expect(sixthCountry.newlyUnlocked.map((b) => b.id)).toContain("world-traveler");
  });

  it("unlocks History Detective, Santas Helper, Mystery Solver, Christmas Creator, and Christmas Champion", () => {
    let state = createDefaultProgress();

    for (const id of ["a1", "a2", "a3", "a4", "a5"]) {
      state = applyActivityProgress(state, id, 15).next;
    }
    expect(state.unlockedBadges).toContain("little-explorer");

    for (const id of ["p1", "p2", "p3", "p4", "p5"]) {
      state = recordVillagePresent(state, id).next;
    }
    expect(state.unlockedBadges).toContain("golden-bell");

    for (const c of ["germany", "japan", "mexico", "sweden", "philippines", "india"]) {
      state = recordCountryVisit(state, c).next;
    }
    expect(state.unlockedBadges).toContain("world-traveler");

    for (const era of ["4th-century", "1823", "1843", "1840s", "1930s"]) {
      state = recordEraExplored(state, era).next;
    }
    expect(state.unlockedBadges).toContain("history-detective");

    state = recordDeliveryRun(state, 160, 8).next;
    expect(state.unlockedBadges).toContain("santas-helper");
    expect(state.deliveryBestScore).toBe(160);

    for (const ch of [1, 2, 3]) {
      state = recordMysteryChapter(state, ch).next;
    }
    expect(state.unlockedBadges).toContain("mystery-solver");
    expect(state.unlockedBadges).not.toContain("christmas-champion");

    // Chapters above 3 after chapter 3 is solved must award 0 XP
    const beyondThree = recordMysteryChapter(state, 4);
    expect(beyondThree.addedXp).toBe(0);
    expect(beyondThree.next.mysteryChapterSolved).toBe(3);
    expect(beyondThree.next.xp).toBe(state.xp);

    const xpBeforeFinalBadge = state.xp;
    const creatorResult = recordSnowGlobeSaved(state);
    expect(creatorResult.newlyUnlocked.map((b) => b.id)).toEqual([
      "christmas-creator",
      "christmas-champion",
    ]);
    expect(creatorResult.next.savedGlobesCount).toBe(1);
    expect(creatorResult.next.unlockedBadges).toContain("christmas-champion");
    // 40 (save) + 40 (christmas-creator) + 100 (christmas-champion) = 180
    expect(creatorResult.addedXp).toBe(180);
    expect(creatorResult.next.xp).toBe(xpBeforeFinalBadge + 180);

    // Unlocking an already-unlocked badge is a safe no-op
    expect(unlockAchievementBadge(creatorResult.next, "christmas-champion").addedXp).toBe(0);
  });

  it("validates stored explorer progress safely and exports badges and stations", () => {
    expect(ACHIEVEMENT_BADGES).toHaveLength(8);
    expect(WONDERLAND_STATIONS.map((s) => s.id)).toEqual([
      "village",
      "arcade",
      "history",
      "around-the-world",
      "create",
      "wish-list",
      "letters",
    ]);

    expect(isExplorerProgressState(createDefaultProgress())).toBe(true);
    expect(isExplorerProgressState({ xp: "bad" })).toBe(false);
    expect(isExplorerProgressState(null)).toBe(false);
    expect(
      isExplorerProgressState({
        ...createDefaultProgress(),
        unlockedBadges: ["not-a-real-badge"],
      })
    ).toBe(false);
    expect(
      isExplorerProgressState({
        ...createDefaultProgress(),
        xp: -5,
      })
    ).toBe(false);
  });
});

describe("WonderlandProgressProvider", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  function ProgressHarness() {
    const {
      progress,
      rank,
      completeActivity,
      unlockBadge,
      resetProgress,
    } = useWonderlandProgress();

    return React.createElement(
      "div",
      null,
      React.createElement("span", { "data-testid": "xp" }, String(progress.xp)),
      React.createElement("span", { "data-testid": "rank" }, rank.title),
      React.createElement(
        "button",
        {
          type: "button",
          onClick: () => completeActivity("visit-village", 20),
        },
        "Complete"
      ),
      React.createElement(
        "button",
        {
          type: "button",
          onClick: () => unlockBadge("golden-bell"),
        },
        "Unlock"
      ),
      React.createElement(
        "button",
        {
          type: "button",
          onClick: () => resetProgress(),
        },
        "Reset"
      )
    );
  }

  it("provides safe no-op fallback outside WonderlandProgressProvider", () => {
    render(React.createElement(ProgressHarness));
    expect(screen.getByTestId("xp")).toHaveTextContent("0");
    expect(screen.getByTestId("rank")).toHaveTextContent("Snowflake Scout");

    fireEvent.click(screen.getByRole("button", { name: "Complete" }));
    fireEvent.click(screen.getByRole("button", { name: "Unlock" }));
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));

    expect(screen.getByTestId("xp")).toHaveTextContent("0");
  });

  it("persists progress, triggers badge toast, and resets only ww:explorer-progress", () => {
    window.localStorage.setItem("ww:wishlist", JSON.stringify(["Wooden Train"]));

    render(
      React.createElement(
        ToastProvider,
        null,
        React.createElement(
          WonderlandProgressProvider,
          null,
          React.createElement(ProgressHarness)
        )
      )
    );

    fireEvent.click(screen.getByRole("button", { name: "Complete" }));
    expect(screen.getByTestId("xp")).toHaveTextContent("20");

    fireEvent.click(screen.getByRole("button", { name: "Unlock" }));
    expect(screen.getByTestId("xp")).toHaveTextContent("70");
    expect(screen.getByText(/Badge unlocked: Golden Bell/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByTestId("xp")).toHaveTextContent("0");
    expect(window.localStorage.getItem("ww:wishlist")).toBe(
      JSON.stringify(["Wooden Train"])
    );
  });

  it("keeps action callback references stable across progress updates", () => {
    const snapshots: Array<ReturnType<typeof useWonderlandProgress>> = [];

    function StabilityProbe() {
      const ctx = useWonderlandProgress();
      snapshots.push(ctx);
      return React.createElement(
        "button",
        {
          type: "button",
          onClick: () => ctx.completeActivity("stability-check", 25),
        },
        `XP: ${ctx.progress.xp}`
      );
    }

    render(
      React.createElement(
        ToastProvider,
        null,
        React.createElement(
          WonderlandProgressProvider,
          null,
          React.createElement(StabilityProbe)
        )
      )
    );

    fireEvent.click(screen.getByRole("button", { name: "XP: 0" }));
    expect(screen.getByRole("button", { name: "XP: 25" })).toBeInTheDocument();
    expect(snapshots.length).toBeGreaterThanOrEqual(2);

    const first = snapshots[0];
    const last = snapshots[snapshots.length - 1];
    expect(last.progress.xp).toBe(25);
    expect(last.completeActivity).toBe(first.completeActivity);
    expect(last.visitCountry).toBe(first.visitCountry);
    expect(last.exploreEra).toBe(first.exploreEra);
    expect(last.findVillagePresent).toBe(first.findVillagePresent);
    expect(last.recordDeliveryScore).toBe(first.recordDeliveryScore);
    expect(last.solveMysteryChapter).toBe(first.solveMysteryChapter);
    expect(last.markSnowGlobeSaved).toBe(first.markSnowGlobeSaved);
    expect(last.unlockBadge).toBe(first.unlockBadge);
    expect(last.resetProgress).toBe(first.resetProgress);
  });
});
