// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
    site: "https://docs.neody.land",
    integrations: [
        starlight({
            title: {
                ja: "Neody Docs",
                en: "Neody Docs",
            },
            defaultLocale: "ja",
            locales: {
                en: {
                    label: "English",
                },
                ja: {
                    label: "日本語",
                },
            },
            logo: {
                light: "./src/assets/brand-light-text.svg",
                dark: "./src/assets/brand-dark-text.svg",
                replacesTitle: true,
            },
            social: [
                { icon: "youtube", label: "YouTube", href: "https://www.youtube.com/@neodyland" },
                { icon: "x.com", label: "X", href: "https://x.com/neodyland" },
                { icon: "blueSky", label: "Bluesky", href: "https://bsky.app/profile/neody.land" },
                {
                    icon: "discord",
                    label: "Discord",
                    href: "https://discord.com/invite/cyFHD79aw3",
                },
                { icon: "github", label: "GitHub", href: "https://github.com/neodyland" },
            ],
            customCss: ["./src/styles/custom.css"],
            sidebar: [
                { label: "Home", link: "/" },
                {
                    label: "Neodyland",
                    items: [{ autogenerate: { directory: "neodyland" } }],
                    collapsed: true,
                },
                {
                    label: "News",
                    items: [{ autogenerate: { directory: "news" } }],
                    collapsed: true,
                },
                {
                    label: "Neody Networks",
                    items: [{ autogenerate: { directory: "neodynetworks" } }],
                    collapsed: true,
                },
            ],
        }),
    ],
});
