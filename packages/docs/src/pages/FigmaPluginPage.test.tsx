// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { FigmaPluginPage } from "./FigmaPluginPage.js";
import { SetupPage } from "./SetupPage.js";
import { FIGMA_PLUGIN_URL } from "../links.js";
import { findBySlug } from "../nav.js";

afterEach(cleanup);

it("registers the plugin guide and links to the Community page", () => {
  expect(FIGMA_PLUGIN_URL).toBe("https://www.figma.com/community/plugin/1699061136055176641");
  expect(findBySlug("figma-plugin")?.page).toBe(FigmaPluginPage);
  render(<FigmaPluginPage />);
  const install = screen.getByRole("link", { name: "Figma Community에서 플러그인 열기" });
  expect(install.getAttribute("href")).toBe(FIGMA_PLUGIN_URL);
  expect(install.getAttribute("target")).toBe("_blank");
  expect(screen.getByText(/플레이그라운드로 열기/)).toBeTruthy();
  // Import and snapshot install overwrite an existing _podo page (figma-plugin/src/import/index.ts).
  const overwrite = screen.getByText(/모두 덮어쓰기입니다/).textContent!;
  expect(overwrite).toContain("PODO 디자인 시스템 설치");
  expect(overwrite).toContain("빈 파일이나 복제한 파일");
  expect(screen.queryByText(/가져오기가 바로 중단/)).toBeNull();
  // Snapshot builds fold the JSON tools into a collapsed disclosure (figma-plugin/src/ui.html).
  for (const heading of ["1. 내보내기 (원본 PODO 파일에서)", "2. 가져오기 (빈 대상 파일에서)"]) {
    const section = screen.getByRole("heading", { name: heading }).closest("section")!;
    expect(section.textContent).toContain("고급 도구 (JSON 내보내기 / 가져오기)");
  }
  expect(screen.getByLabelText("터미널 예제 코드").textContent).toContain("npx podo-ui import");
  expect(screen.getByRole("link", { name: "설치와 토큰 적용" }).getAttribute("href")).toBe(
    "/setup"
  );
});

it("links the setup guide to the plugin page and its Community listing", () => {
  render(<SetupPage />);
  expect(screen.getByRole("link", { name: "Figma 플러그인 안내" }).getAttribute("href")).toBe(
    "/figma-plugin"
  );
  expect(screen.getByRole("link", { name: "Figma Community" }).getAttribute("href")).toBe(
    FIGMA_PLUGIN_URL
  );
});
