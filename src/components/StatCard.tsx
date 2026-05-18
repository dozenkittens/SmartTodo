interface Props {
  label: string;
  value: number;
}

export function StatCard({ label, value }: Props) {
  return (
    <div className="rounded-[24px] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
      <div className="text-muted-foreground mb-2">{label}</div>
      <div className="text-[36px] text-foreground">{value}</div>
    </div>
  );
}
