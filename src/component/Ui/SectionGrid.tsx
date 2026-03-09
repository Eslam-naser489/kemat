interface SectionGridProps<T> {
  title: string;
  data: T[];
  renderItem: (item: T) => React.ReactNode;
  columns?: string;
}

function SectionGrid<T>({
  title,
  data,
  renderItem,
  columns = "md:grid-cols-4",
}: SectionGridProps<T>) {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto text-center">
      <h2 className="text-4xl font-bold text-[#05073C]">
        {title}
      </h2>

      <div className={`mt-10 grid grid-cols-1 ${columns} gap-6`}>
        {data.map((item, index) => (
          <div key={index}>{renderItem(item)}</div>
        ))}
      </div>
    </section>
  );
}

export default SectionGrid;
