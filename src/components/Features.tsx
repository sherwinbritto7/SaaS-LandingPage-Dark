import { Feature } from "./Feature";

const features = [
  {
    title: "Seamless Integrations",
    description:
      "Connect your favorite tools and keep everything you need in one focused workspace.",
  },
  {
    title: "Goals & Progress Tracking",
    description:
      "Set clear goals, break them into tasks, and track progress as you move forward.",
  },
  {
    title: "Secure by Design",
    description:
      "Your data is protected with end-to-end encryption and built-in security at every layer.",
  },
];

export const Features = () => {
  return (
    <div className="bg-black text-white py-[72px] sm:py-24">
      <div className="container">
        <h2 className="text-center font-bold text-5xl sm:text-6xl tracking-tighter">
          Everything You Need
        </h2>
        <div className="max-w-xl mx-auto">
          <p className="text-center mt-5 text-xl text-white/70">
            Plan your tasks, schedule reminders, collaborate in real time, and
            track meaningful progress as work evolves. Everything you need to
            stay productive.
          </p>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row gap-4">
          {features.map(({ title, description }, idx) => (
            <Feature title={title} description={description} key={idx} />
          ))}
        </div>
      </div>
    </div>
  );
};
