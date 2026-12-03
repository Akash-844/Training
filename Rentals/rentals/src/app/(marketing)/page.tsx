import Hero from "../components/home/Hero";
import Categories from "../components/home/Categories";
import RecentCategories from "../components/home/RecentCategories";
import RentByCity from "../components/home/RentByCity";
import CategorySection from "../components/home/CategoriesSection";
import { categorySections } from "../../data/categoryData";
import EarnCard from "../components/home/EarnCard";
import HowItWorks from "../components/home/HowItWorks";
import Rentout from "../components/home/Rentout";
import FAQ from "../components/home/FAQ";

export default function Home() {
  return (
    <main>
      <Hero />
      <Categories />
      <RecentCategories />
      <RentByCity />

      {categorySections.map((category) => (
        <CategorySection
          key={category.id}
          title={category.title}
          count={category.count}
          items={category.items}
        />
      ))}
      <EarnCard />
      <HowItWorks />
      <Rentout />
      <FAQ />
    </main>
  );
}
