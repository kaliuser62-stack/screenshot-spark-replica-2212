import { describe, expect, it } from "vitest";
import { distroTheme, resolvedDistribution } from "@/lib/linuxhub";
describe("distribution rules", () => {
  it.each([
    ["Arch", "blue"],
    ["Mint", "green"],
    ["Ubuntu", "orange"],
    ["Fedora", "blue"],
    ["Kali", "kali"],
    ["Debian", "red"],
  ])("%s uses %s", (distribution, theme) => {
    expect(distroTheme(distribution)).toBe(theme);
  });
  it("accepts a manually specified distribution", () => {
    expect(resolvedDistribution("Outra", "  Gentoo  ")).toBe("Gentoo");
  });
});
