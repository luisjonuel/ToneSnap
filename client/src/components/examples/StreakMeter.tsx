import StreakMeter from "../StreakMeter";

export default function StreakMeterExample() {
  return (
    <div className="flex gap-8 p-8">
      <StreakMeter streak={0} />
      <StreakMeter streak={7} />
      <StreakMeter streak={42} />
    </div>
  );
}
