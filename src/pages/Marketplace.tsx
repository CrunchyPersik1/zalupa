"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PetCard from "@/components/PetCard";
import { MadeWithDyad } from "@/components/made-with-dyad";

const salesPets = [
  { name: "ЕНОТ", price: "3.6 Квадриллиона" },
  { name: "СТРЕКОЗА", price: "1.2 Квадриллиона" },
  { name: "МИМИК", price: "1 Квадриллион" },
  { name: "Т-РЕКС", price: "750 Триллионов" },
  { name: "ДИСКО БИ", price: "4.3 Квадриллиона" },
  { name: "КИТЦУНЕ КРАСНАЯ", price: "6 Квадриллионов" },
  { name: "КИТЦУНЕ КОРРУПТЕД", price: "500 Триллионов" },
  { name: "ДИЛФОЗАВР", price: "100 Триллионов" },
  { name: "Страус", price: "15 Триллионов" },
  { name: "МУН КЕТ", price: "15 Триллионов" },
  { name: "КВИН БИ", price: "250 Триллионов" },
  { name: "БЛУД ОВЛ", price: "50 ТРИЛЛИОНОВ" },
  { name: "БРОНОТОЗАВР", price: "4 триллиона" },
  { name: "РЕД ФОКС", price: "55 Триллионов" },
  { name: "ЧИКЕН ЗОМБИ", price: "100 триллионов" },
];

const Marketplace = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-4">
      <h1 className="text-4xl font-bold mb-8 text-center text-primary dark:text-primary-foreground">Рынок питомцев Grow a Garden</h1>
      <Tabs defaultValue="sales" className="w-full max-w-4xl">
        <TabsList className="grid w-full grid-cols-2 bg-muted dark:bg-muted-foreground">
          <TabsTrigger value="market" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Рыночная цена в продаже</TabsTrigger>
          <TabsTrigger value="sales" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Рыночная цена в покупке</TabsTrigger>
        </TabsList>
        <TabsContent value="market" className="mt-8 p-4 rounded-lg bg-card text-card-foreground shadow-md">
          <div className="text-center text-muted-foreground">
            Данные о рыночной цене будут добавлены позже.
          </div>
        </TabsContent>
        <TabsContent value="sales" className="mt-8 p-4 rounded-lg bg-card text-card-foreground shadow-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {salesPets.map((pet, index) => (
              <PetCard key={index} name={pet.name} price={pet.price} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
      <MadeWithDyad />
    </div>
  );
};

export default Marketplace;