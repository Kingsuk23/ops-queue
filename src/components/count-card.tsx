interface CountCardProps {
  title: string;
  count: number;
}

const CountCard = ({ count, title }: CountCardProps) => {
  return (
    <div className="p-3 flex flex-col grow shrink-0 space-y-2 rounded-lg bg-white border border-neutral-200">
      <span className="text-sm text-neutral-700">{title}</span>
      <p className="text-4xl font-bold">{count}</p>
    </div>
  );
};

export default CountCard;
