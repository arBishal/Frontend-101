type TakeawayProps = {
  children: React.ReactNode;
};

export default function Takeaway({ children }: TakeawayProps) {
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-medium tracking-wide text-emerald-700 uppercase dark:text-emerald-500">
        If you remember one thing
      </p>
      <p className="text-strong text-xl font-medium lg:text-2xl">{children}</p>
    </div>
  );
}
