import { describe, expect, it } from "vitest";

import { featureAccess, features, plans, type PlanKey } from "../src/lib/flags";

const hour = 60;
const day = 24 * hour;
const month = 30 * day;
const year = 365 * day;
const megabyte = 1024;
const gigabyte = 1024 * megabyte;

const planKeys = plans.map((plan) => plan.key);

const booleanFeatures = [
    ["receivingShares", "free"],
    ["accountRecovery", "free"],
    ["signInAlerts", "free"],
    ["emailBreachMonitoring", "free"],
    ["cloudSync", "free"],
    ["loginBreachMonitoring", "pioneer"],
    ["vaultSharing", "crew"],
    ["crewAccountRecovery", "crew"],
] as const;

const limitedFeatures = [
    "textSharing",
    "credentialSharing",
    "fileSharing",
    "devices",
    "crewMembers",
] as const;

function isAtLeast(plan: PlanKey, minimum: PlanKey): boolean {
    return planKeys.indexOf(plan) >= planKeys.indexOf(minimum);
}

describe("plans", () => {
    it("correct prices", () => {
        expect(plans[0]).toMatchObject({ key: "guest", price: 0 });
        expect(plans[1]).toMatchObject({ key: "free", price: 0 });
        expect(plans[2]).toMatchObject({
            key: "pioneer",
            price: {
                monthly: 1.99,
                yearly: Number((1.59 * 12).toFixed(2)),
            },
        });
        expect(plans[3]).toMatchObject({
            key: "crew",
            price: {
                monthly: 3.99,
                yearly: Number((3.59 * 12).toFixed(2)),
            },
        });
    });
});

describe("features", () => {
    it("gates only the paid features", () => {
        expect(Object.keys(features).sort()).toEqual(
            [...booleanFeatures.map(([key]) => key), ...limitedFeatures].sort()
        );
    });
});

describe("featureAccess", () => {
    it("follows each boolean feature's minimum plan", () => {
        for (const [key, minimum] of booleanFeatures) {
            for (const plan of planKeys) {
                expect(featureAccess(plan, key)).toBe(isAtLeast(plan, minimum));
            }
        }
    });

    it("keeps a boolean feature enabled on higher plans", () => {
        for (const [key] of booleanFeatures) {
            let enabled = false;

            for (const plan of planKeys) {
                const access = featureAccess(plan, key);

                if (enabled) {
                    expect(access).toBe(true);
                }

                enabled ||= access;
            }
        }
    });

    it("matches the sharing, device, and crew limits", () => {
        expect(featureAccess("guest", "textSharing")).toBeUndefined();
        expect(featureAccess("free", "textSharing")).toEqual({
            characters: 10_000,
            active: 3,
            views: 3,
            expiry: 24 * hour,
        });
        expect(featureAccess("pioneer", "textSharing")).toEqual({
            characters: 100_000,
            active: 5,
            views: 25,
            expiry: month,
        });
        expect(featureAccess("crew", "textSharing")).toEqual({
            characters: 1_000_000,
            active: 30,
            views: false,
            expiry: year,
        });

        expect(featureAccess("guest", "credentialSharing")).toBeUndefined();
        expect(featureAccess("free", "credentialSharing")).toEqual({
            active: 3,
            expiry: month,
        });
        expect(featureAccess("pioneer", "credentialSharing")).toEqual({
            active: 10,
            expiry: false,
        });
        expect(featureAccess("crew", "credentialSharing")).toEqual({
            active: false,
            expiry: false,
        });

        expect(featureAccess("guest", "fileSharing")).toBeUndefined();
        expect(featureAccess("free", "fileSharing")).toBeUndefined();
        expect(featureAccess("pioneer", "fileSharing")).toEqual({
            size: 100 * megabyte,
            active: 5,
            views: 25,
            expiry: 7 * day,
        });
        expect(featureAccess("crew", "fileSharing")).toEqual({
            size: gigabyte,
            active: 15,
            views: false,
            expiry: 30 * day,
        });

        expect(featureAccess("guest", "devices")).toBeUndefined();
        expect(featureAccess("free", "devices")).toEqual({ active: 5 });
        expect(featureAccess("pioneer", "devices")).toEqual({ active: false });
        expect(featureAccess("crew", "devices")).toEqual({ active: false });

        expect(featureAccess("guest", "crewMembers")).toBeUndefined();
        expect(featureAccess("free", "crewMembers")).toBeUndefined();
        expect(featureAccess("pioneer", "crewMembers")).toBeUndefined();
        expect(featureAccess("crew", "crewMembers")).toEqual({ members: 6 });
    });

    it("keeps a limited feature available on higher plans", () => {
        for (const key of limitedFeatures) {
            let enabled = false;

            for (const plan of planKeys) {
                const access = featureAccess(plan, key);

                if (enabled) {
                    expect(access).toBeDefined();
                }

                enabled ||= access !== undefined;
            }
        }
    });
});
