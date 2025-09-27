import { motion } from "framer-motion";
import {
  Dumbbell,
  HeartPulse,
  Carrot,
  Egg,
  Leaf,
  Utensils,
  Apple,
  Volleyball,
  Bike,
  BicepsFlexed,
  Milk,
} from "lucide-react";

const foodIcons = [
  Apple,
  Dumbbell,
  Carrot,
  Volleyball,
  Bike,
  BicepsFlexed,
  Utensils,
  Milk,
];

const MealPlanner = () => {
  const renderBackgroundIcons = () => {
    return Array.from({ length: 25 }).map((_, rowIndex) => (
      <div
        key={`row-${rowIndex}`}
        className="flex gap-16 justify-evenly w-full"
        style={{
          transform: `translateX(${rowIndex % 2 ? "4rem" : "0"})`,
        }}
      >
        {[...foodIcons, ...foodIcons].map((Icon, iconIndex) => (
          <motion.div
            key={`${rowIndex}-${iconIndex}`}
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          >
            <Icon
              size={24}
              className="text-gray-400 opacity-50"
              strokeWidth={1}
            />
          </motion.div>
        ))}
      </div>
    ));
  };

  return (
    <div className="relative h-screen overflow-hidden flex justify-center items-center">
      {/* Blurry Gradient Background */}
      <div className="fixed inset-0 overflow-hidden -z-20">
        <div className="absolute w-96 h-96 bg-green-200 opacity-30 blur-[120px] rounded-full top-10 left-10"></div>
        <div className="absolute w-80 h-80 bg-green-200 opacity-30 blur-[120px] rounded-full bottom-10 right-10"></div>
      </div>

      {/* Floating Food Icons */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-[-10%] flex flex-col gap-16">
          {renderBackgroundIcons()}
        </div>
      </div>

      {/* Meal Planner Content */}
      <section className="text-center px-4">
        <article className="backdrop-blur-sm py-6 px-8 rounded-2xl w-full max-w-3xl relative">
          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl md:text-5xl font-bold text-gray-900"
            >
              Meal Planner <span className="text-green-500">Coming Soon</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
              className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto"
            >
              Plan your meals with ease. Tailored diet plans for weight gain,
              weight loss, and healthy eating are on the way!
            </motion.p>

            {/* Icons Representing Meal Planning & Healthy Lifestyle */}
            <div className="flex justify-center gap-12 pt-6">
              {[
                { icon: Leaf, text: "Healthy Eating" },
                { icon: Carrot, text: "Nutrition Plans" },
                { icon: Dumbbell, text: "Fitness Diet" },
                { icon: HeartPulse, text: "Balanced Lifestyle" },
                { icon: Egg, text: "Protein & Energy" },
                { icon: Utensils, text: "Meal Prep" },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    ease: "easeOut",
                    delay: 0.3 + index * 0.2,
                  }}
                  className="flex flex-col items-center gap-2"
                >
                  <step.icon size={40} className="text-green-500" />
                  <p className="text-lg font-semibold text-gray-700">
                    {step.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </article>
      </section>
    </div>
  );
};

export default MealPlanner;
