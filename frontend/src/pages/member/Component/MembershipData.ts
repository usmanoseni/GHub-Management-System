
export interface MembershipPlan {
  id: number;
  name: string;
  duration: string;
  price: number;
  discount?: string;
  description: string;
  benefits: string[];
  recommended?: boolean;
}

export const membershipData: MembershipPlan[] = [
  {
    id: 1,
    name: "Basic Plan",
    duration: "1 Month",
    price: 5000,
    discount: "10% OFF",
    description:
      "A great starting point for anyone looking to build a consistent fitness routine.",
    benefits: [
      "Access to gym facilities",
      "Basic workout equipment",
      "Locker room access",
      "Standard fitness support",
    ],
  },
  {
    id: 2,
    name: "Standard Plan",
    duration: "3 Months",
    price: 13500,
    discount: "15% OFF",
    description:
      "Enjoy more flexibility and additional fitness benefits while staying consistent.",
    benefits: [
      "Everything in Basic",
      "Access to group fitness classes",
      "Personal fitness assessment",
      "Priority class booking",
      "Progress tracking",
    ],
    recommended: true,
  },
  {
    id: 3,
    name: "Premium Plan",
    duration: "12 Months",
    price: 48000,
    discount: "20% OFF",
    description:
      "Get the complete gym experience with premium access and additional benefits.",
    benefits: [
      "Everything in Standard",
      "Personal training sessions",
      "Nutrition guidance",
      "Exclusive fitness programs",
      "Priority support",
    ],
  },
];
