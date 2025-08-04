"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PetCardProps {
  name: string;
  price: string;
  imageUrl?: string; // Для будущего использования, когда будут доступны изображения
}

const PetCard = ({ name, price, imageUrl }: PetCardProps) => {
  return (
    <Card className="w-full max-w-xs mx-auto bg-card text-card-foreground shadow-lg">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-semibold text-center">{name}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center p-4">
        {/* Заглушка для изображения, пока вы не предоставите их */}
        <div className="w-24 h-24 bg-muted dark:bg-muted-foreground rounded-full flex items-center justify-center text-muted-foreground dark:text-muted text-sm mb-4">
          Изображение
        </div>
        <p className="text-lg font-bold text-primary dark:text-primary-foreground">{price}</p>
      </CardContent>
    </Card>
  );
};

export default PetCard;