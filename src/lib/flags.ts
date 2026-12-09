type Plan = {
    key: string;
    title: string;
    price:
        | number
        | {
              monthly: number;
              yearly: number;
          };
};

const plans: Plan[] = [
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
];

enum ShareType {
    text,
    file,
    credential,
    vault,
}

type ShareLimitBase = {
    active: number | false;
    /**
     * Minutes
     */
    expiry: number | false;
};

type ShareLimit =
    | (ShareLimitBase & {
          type: ShareType.text;
          views: number | false;
          characters: number | false;
      })
    | (ShareLimitBase & {
          type: ShareType.file;
          views: number | false;
          /**
           * KB
           */
          size: number | false;
      })
    | (ShareLimitBase & {
          type: ShareType.credential | ShareType.vault;
      });

type Feature = {
    key: string;
    title: string;
    locked: boolean;
    limits?: [];
};

const features: Feature[] = [
    {
        key: "login",
        title: "Login",
        locked: false,
    },
];

export { type Plan, plans };
