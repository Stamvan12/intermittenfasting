interface TipCardProps {
  title: string;
  content: string;
}

export default function TipCard({ title, content }: TipCardProps) {
  const cardStyle = "p-4 border-2 border-foreground rounded-md bg-white shadow-neobrutal";

  return (
    <div className={cardStyle}>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-foreground/90">{content}</p>
    </div>
  );
}
