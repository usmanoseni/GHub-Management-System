import { gymImg } from "../../../assets/asset";

export type ClassLevel = "Beginner" | "Intermediate" | "Advanced";

export interface FitnessClass {
  id: number;
  title: string;
  image: string;
  time: string;
  dateLabel: string;
  description: string;
  instructor: string;
  level: ClassLevel;
}

export const classData: FitnessClass[] = [
  {
    id: 1,
    title: "Yoga Session",
    image: gymImg[0],
    time: "6:00 PM - 7:30 PM",
    dateLabel: "Tomorrow",
    description:
      "Improve your flexibility, balance, and relaxation with our guided yoga session.",
    instructor: "John Doe",
    level: "Intermediate",
  },
  {
    id: 2,
    title: "Strength Training",
    image: gymImg[4],
    time: "6:00 PM - 7:30 PM",
    dateLabel: "Today",
    description:
      "Build strength and improve your fitness with a guided full-body workout.",
    instructor: "Michael James",
    level: "Beginner",
  },
  {
    id: 3,
    title: "HIIT Cardio",
    image: gymImg[1],
    time: "8:00 AM - 9:00 AM",
    dateLabel: "Tomorrow",
    description:
      "Boost your stamina and cardiovascular fitness with an energetic high-intensity interval training session.",
    instructor: "David Williams",
    level: "Advanced",
  },
  {
    id: 4,
    title: "Dance Fitness",
    image: gymImg[2],
    time: "4:00 PM - 5:00 PM",
    dateLabel: "Today",
    description:
      "Enjoy an exciting dance workout that combines fun movements with a full-body fitness routine.",
    instructor: "Grace Adams",
    level: "Beginner",
  },
];
