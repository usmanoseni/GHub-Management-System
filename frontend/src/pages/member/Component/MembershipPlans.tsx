
import { Check, Crown, ArrowRight } from "lucide-react";
import type { MembershipPlan } from "./MembershipData";

interface MembershipPlansProps {
  plans: MembershipPlan[];
  onSubscribe: (plan: MembershipPlan) => void;
  currency?: string;
}

const MembershipPlans = ({
  plans,
  onSubscribe,
  currency = "₦",
}: MembershipPlansProps) => {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {plans.map((plan) => (
        <div
          key={plan.id}
          className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${
            plan.recommended
              ? "border-amber-500 ring-1 ring-amber-500"
              : "border-gray-100 hover:border-emerald-300"
          }`}
        >
          {/* Recommended Badge */}
          {plan.recommended && (
            <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-[10px] font-semibold text-amber-600">
              <Crown size={13} />
              Popular
            </div>
          )}

          {/* Plan Details */}
          <div>
            <p className="text-sm md:text-xs font-semibold uppercase tracking-thin text-green-600">
              {plan.name}
            </p>

            <h3 className="mt-1 md:text-sm font-bold text-[#082b3c]">
              {plan.duration}
            </h3>

            <div className="mt-2 flex items-center gap-2">
              <span className="text-3xl md:text-xl font-bold text-[#082b3c]">
                {currency}{plan.price.toLocaleString()}
              </span>

              {plan.discount && (
                <span className=" bg-blue-50 px-3 py-1 text-sm md:text-[10px] font-semibold text-blue-600">
                  {plan.discount}
                </span>
              )}
            </div>

            <p className="mt-1 min-h-[60px] text-sm md:text-xs leading-5 text-gray-500">
              {plan.description}
            </p>
          </div>

          {/* Divider */}
          <div className="my-3 border-t border-gray-100" />

          {/* Benefits */}
          <div className="flex-1">
            <h4 className="mb-4 text-sm md:text-xs font-semibold text-[#082b3c]">
              What's included
            </h4>

            <ul className="space-y-1">
              {plan.benefits.map((benefit, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 py-1 md:py-0  md:gap-1.5 text-sm md:text-[10px] text-gray-600"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <Check size={10} strokeWidth={3} />
                  </span>

                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {/* Subscribe Button */}
          <button
            onClick={() => onSubscribe(plan)}
            className={`mt-4 flex w-full items-center justify-center gap-2 cursor-pointer rounded-full border py-3 md:py-2 text-sm md:text-xs font-semibold transition-all duration-300 ${
              plan.recommended
                ? "border-amber-500 bg-amber-500 text-white hover:bg-amber-600"
                : "border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white"
            }`}
          >
            Subscribe Now
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>
      ))}
    </div>
  );
};

export default MembershipPlans;
