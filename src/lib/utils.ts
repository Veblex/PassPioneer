import { Plan } from "./flags";

export { cn } from "cn";

function getMonthlyPriceForYear(plan: Plan): number {
    if (typeof plan.price === "number") {
        return plan.price;
    }

    return Number((plan.price.yearly / 12).toFixed(2));
}
