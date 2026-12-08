import { useEffect } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { profileOptions } from "@/lib/profile-query";
import { distroTheme } from "@/lib/linuxhub";
export function ProfileTheme() {
  const { data } = useSuspenseQuery(profileOptions);
  useEffect(() => {
    const root = document.documentElement;
    root.dataset["theme"] =
      data.theme === "distribution" ? distroTheme(data.distribution) : "default";
    if (data.theme === "custom" && /^#[0-9a-fA-F]{6}$/.test(data.custom_color))
      root.style.setProperty("--primary", data.custom_color);
    else root.style.removeProperty("--primary");
  }, [data]);
  return null;
}
