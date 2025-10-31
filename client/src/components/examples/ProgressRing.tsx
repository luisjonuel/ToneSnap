import ProgressRing from "../ProgressRing";

export default function ProgressRingExample() {
  return (
    <div className="flex gap-8 p-8">
      <ProgressRing progress={0} size="sm" />
      <ProgressRing progress={45} size="md" />
      <ProgressRing progress={75} size="md" />
      <ProgressRing progress={100} size="lg" />
    </div>
  );
}
