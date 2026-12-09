const platforms: {
    key: string;
    title: string;
}[] = [
    {
        key: "chromium",
        title: "Chromium",
    },
    {
        key: "firefox",
        title: "Firefox",
    },
    {
        key: "safari",
        title: "Safari",
    },
    {
        key: "windows",
        title: "Windows",
    },
    {
        key: "macos",
        title: "macOS",
    },
    {
        key: "linux",
        title: "Linux",
    },
    {
        key: "ios",
        title: "iOS",
    },
    {
        key: "android",
        title: "Android",
    },
    {
        key: "wearos",
        title: "Wear OS",
    },
    {
        key: "watchos",
        title: "Watch OS",
    },
];

type PlatformFlags<K extends (typeof platforms)[number]["key"]> = Record<
    K,
    boolean
>;
type SupportedPlatforms = {
    browser: PlatformFlags<"chromium" | "firefox" | "safari">;
    extensions: PlatformFlags<"chromium" | "firefox" | "safari">;
    desktop: PlatformFlags<"windows" | "macos" | "linux">;
    mobile: PlatformFlags<"ios" | "android">;
    wearable: PlatformFlags<"wearos" | "watchos">;
};

const supportedPlatforms: SupportedPlatforms = {
    browser: {
        chromium: true,
        firefox: true,
        safari: true,
    },
    extensions: {
        chromium: true,
        firefox: true,
        safari: true,
    },
    desktop: {
        windows: true,
        macos: true,
        linux: true,
    },
    mobile: {
        ios: true,
        android: true,
    },
    wearable: {
        wearos: false,
        watchos: false,
    },
};

const stats: {
    rating: number;
    downloads: number;
    users: number;
} = {
    rating: 5,
    downloads: 1,
    users: 1,
};

export { type SupportedPlatforms, supportedPlatforms, stats };
