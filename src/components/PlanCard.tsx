interface PlanCardProps {
  name: string;
  duration: number;
  description: string;
  isRecommended: boolean;
  onSelect: (duration: number) => void;
}

export default function PlanCard({ name, description, duration, isRecommended, onSelect }: PlanCardProps) {
  const cardStyle = "p-4 border-2 border-foreground rounded-md bg-white shadow-neobrutal transition-all duration-150 hover:scale-[1.02]";
  const buttonStyle = "w-full mt-4 p-2 font-bold border-2 border-foreground rounded-md shadow-neobrutal transition-all duration-150 active:shadow-none active:translate-x-1 active:translate-y-1";

  return (
    <div className={cardStyle}>
      {isRecommended && (
        <p className="text-sm font-bold text-accent mb-2">Direkomendasikan untuk Anda</p>
      )}
      <h3 className="font-bold text-2xl">{name}</h3>
      <p className="text-foreground my-2">{description}</p>
      <button onClick={() => onSelect(duration)} className={`${buttonStyle} bg-primary`}>
        Pilih {duration} jam
      </button>
    </div>
  );
}
