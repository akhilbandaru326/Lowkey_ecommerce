import Catalog from "@/components/Catalog";
export default async function Shop({ searchParams }) {
  const { filter } = await searchParams;
  return <Catalog key={filter || "all"} best={filter === "bestsellers"}/>;
}
