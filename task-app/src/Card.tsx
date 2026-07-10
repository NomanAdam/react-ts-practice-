interface CardProps {
 title: string;
 children: React.ReactNode;
}

export function Card({ title, children }: CardProps) {
 return (
  <div>
   <h3>{title}</h3>
   {children}
  </div>
 );
}
