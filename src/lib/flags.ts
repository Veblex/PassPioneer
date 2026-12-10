const plans = [
    {
        key: "guest",
        title: "Guest",
        price: 0,
    },
    {
        key: "free",
        title: "Free",
        price: 0,
    },
    {
        key: "pioneer",
        title: "Pioneer",
        price: {
            monthly: 1.99,
            yearly: 19.08,
        },
    },
    {
        key: "crew",
        title: "Crew",
        price: {
            monthly: 3.99,
            yearly: 43.08,
        },
    },
] as const;

type Plan = (typeof plans)[number];
type PlanKey = Plan["key"];
type PlanOrder = [
    (typeof plans)[0]["key"],
    (typeof plans)[1]["key"],
    (typeof plans)[2]["key"],
    (typeof plans)[3]["key"],
];

enum ShareType {
    text,
    file,
    credential,
    vault,
}

/** `false` means unlimited. */
type Limit = number | false;

/** Minutes. */
const hour = 60;
const day = 24 * hour;
const month = 30 * day;
const year = 365 * day;

/** KB. */
const megabyte = 1024;
const gigabyte = 1024 * megabyte;

type ShareLimitBase = {
    readonly active: Limit;
    /**
     * Minutes
     */
    readonly expiry: Limit;
};

type TextSharingLimit = ShareLimitBase & {
    readonly views: Limit;
    readonly characters: Limit;
};

type FileSharingLimit = ShareLimitBase & {
    readonly views: Limit;
    /**
     * KB
     */
    readonly size: Limit;
};

type CredentialSharingLimit = ShareLimitBase;

type ShareLimit =
    | (TextSharingLimit & {
          readonly type: ShareType.text;
      })
    | (FileSharingLimit & {
          readonly type: ShareType.file;
      })
    | (CredentialSharingLimit & {
          readonly type: ShareType.credential | ShareType.vault;
      });

type DeviceLimit = {
    readonly active: Limit;
};

type CrewMemberLimit = {
    readonly members: number;
};

type PlansFromOrder<
    Order extends readonly PlanKey[],
    Min extends PlanKey,
> = Order extends readonly [infer Head, ...infer Rest]
    ? Head extends Min
        ? Order[number]
        : Rest extends readonly PlanKey[]
          ? PlansFromOrder<Rest, Min>
          : never
    : never;

type PlansFrom<Min extends PlanKey> = Min extends unknown
    ? PlansFromOrder<PlanOrder, Min>
    : never;

type RequiredPlans<Min extends PlanKey, TLimits> = {
    readonly [K in PlansFrom<Min>]: TLimits;
};

type Features = {
    readonly receivingShares: PlanKey;
    readonly accountRecovery: PlanKey;
    readonly signInAlerts: PlanKey;
    readonly emailBreachMonitoring: PlanKey;
    readonly cloudSync: PlanKey;
    readonly loginBreachMonitoring: PlanKey;
    readonly vaultSharing: PlanKey;
    readonly crewAccountRecovery: PlanKey;
    readonly textSharing: RequiredPlans<"free", TextSharingLimit>;
    readonly credentialSharing: RequiredPlans<"free", CredentialSharingLimit>;
    readonly fileSharing: RequiredPlans<"pioneer", FileSharingLimit>;
    readonly devices: RequiredPlans<"free", DeviceLimit>;
    readonly crewMembers: RequiredPlans<"crew", CrewMemberLimit>;
};

const features = {
    receivingShares: "free",
    accountRecovery: "free",
    signInAlerts: "free",
    emailBreachMonitoring: "free",
    cloudSync: "free",
    loginBreachMonitoring: "pioneer",
    vaultSharing: "crew",
    crewAccountRecovery: "crew",
    textSharing: {
        free: {
            characters: 10000,
            active: 3,
            views: 3,
            expiry: 24 * hour,
        },
        pioneer: {
            characters: 100000,
            active: 5,
            views: 25,
            expiry: month,
        },
        crew: {
            characters: 1000000,
            active: 30,
            views: false,
            expiry: year,
        },
    },
    credentialSharing: {
        free: {
            active: 3,
            expiry: month,
        },
        pioneer: {
            active: 10,
            expiry: false,
        },
        crew: {
            active: false,
            expiry: false,
        },
    },
    fileSharing: {
        pioneer: {
            size: 100 * megabyte,
            active: 5,
            views: 25,
            expiry: 7 * day,
        },
        crew: {
            size: gigabyte,
            active: 15,
            views: false,
            expiry: 30 * day,
        },
    },
    devices: {
        free: {
            active: 5,
        },
        pioneer: {
            active: false,
        },
        crew: {
            active: false,
        },
    },
    crewMembers: {
        crew: {
            members: 6,
        },
    },
} as const satisfies Features;

type FeatureKey = keyof typeof features;
type BooleanFeatureKey = {
    [K in FeatureKey]: (typeof features)[K] extends PlanKey ? K : never;
}[FeatureKey];
type LimitedFeatureKey = Exclude<FeatureKey, BooleanFeatureKey>;

type BooleanAccess<
    P extends PlanKey,
    K extends BooleanFeatureKey,
> = K extends unknown
    ? (typeof features)[K] extends infer Min extends PlanKey
        ? P extends PlansFrom<Min>
            ? true
            : false
        : never
    : never;

type LimitFor<
    K extends LimitedFeatureKey,
    P extends PlanKey,
> = P extends keyof (typeof features)[K] ? (typeof features)[K][P] : undefined;

function planRank(plan: PlanKey): number {
    return plans.findIndex((item) => item.key === plan);
}

function featureAccess<P extends PlanKey, K extends BooleanFeatureKey>(
    plan: P,
    key: K
): BooleanAccess<P, K>;
function featureAccess<P extends PlanKey, K extends LimitedFeatureKey>(
    plan: P,
    key: K
): LimitFor<K, P>;
function featureAccess(
    plan: PlanKey,
    key: FeatureKey
): boolean | object | undefined {
    const feature = features[key];

    if (typeof feature === "string") {
        return planRank(plan) >= planRank(feature);
    }

    const limits: Partial<Record<PlanKey, object>> = feature;

    return limits[plan];
}

export {
    type Plan,
    type PlanKey,
    plans,
    features,
    featureAccess,
    type FeatureKey,
    ShareType,
    type Limit,
    type ShareLimit,
    type TextSharingLimit,
    type FileSharingLimit,
    type CredentialSharingLimit,
    type DeviceLimit,
    type CrewMemberLimit,
};
