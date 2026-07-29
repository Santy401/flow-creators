export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-1/4 -left-1/4 w-[60vw] h-[60vw] rounded-full bg-primary opacity-[0.06] blur-[120px] animate-drift-slow" />
      <div className="absolute -bottom-1/3 -right-1/4 w-[50vw] h-[50vw] rounded-full bg-primary opacity-[0.04] blur-[150px] animate-drift-slower" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[40vw] h-[40vw] rounded-full bg-primary opacity-[0.03] blur-[180px] animate-drift-slowest" />
    </div>
  );
}
