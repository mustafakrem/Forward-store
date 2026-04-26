import CategoriesList from "@/components/home/CategoriesList";
import PropertiesContainer from "@/components/home/PropertiesContainer";




type props = {
  search: string;
  category: string;
}

export default async function Home({ searchParams }: { searchParams: Promise<props> }) {
  const params = await searchParams;
  return (

    <section>
      <div className="flex items-center justify-center">
        <CategoriesList category={params?.category} search={params?.search} />
      </div>
      <PropertiesContainer category={params?.category} search={params?.search} />
    </section>

  );
}
