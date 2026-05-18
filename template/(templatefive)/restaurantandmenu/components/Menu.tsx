type MenuItem = {
  name: string;
  price: string;
};

type MenuCategory = {
  title: string;
  items: MenuItem[];
};

type MenuSectionProps = {
  categories?: MenuCategory[];
};

const defaultCategories: MenuCategory[] = [
  {
    title: "Breakfast",
    items: [
      { name: "Eggs Benedict", price: "Rs 850/-" },
      { name: "Avocado Toast", price: "Rs 650/-" },
      { name: "Continental Platter", price: "Rs 1,200/-" },
      { name: "Fresh Fruit Bowl", price: "Rs 500/-" },
      { name: "Pancake Stack", price: "Rs 700/-" },
      { name: "Granola & Yoghurt", price: "Rs 550/-" },
    ],
  },
  {
    title: "Lunch",
    items: [
      { name: "Caesar Salad", price: "Rs 750/-" },
      { name: "Grilled Chicken Club", price: "Rs 1,100/-" },
      { name: "Mushroom Risotto", price: "Rs 1,350/-" },
      { name: "Soup of the Day", price: "Rs 500/-" },
      { name: "Pasta Primavera", price: "Rs 950/-" },
      { name: "Tuna Nicoise", price: "Rs 1,050/-" },
    ],
  },
  {
    title: "Dinner",
    items: [
      { name: "Pan-Seared Salmon", price: "Rs 2,200/-" },
      { name: "Beef Tenderloin", price: "Rs 3,500/-" },
      { name: "Lamb Rack", price: "Rs 3,800/-" },
      { name: "Vegetable Wellington", price: "Rs 1,800/-" },
      { name: "Lobster Bisque", price: "Rs 1,500/-" },
      { name: "Duck Confit", price: "Rs 2,800/-" },
    ],
  },
  {
    title: "Desserts",
    items: [
      { name: "Crème Brûlée", price: "Rs 750/-" },
      { name: "Chocolate Fondant", price: "Rs 850/-" },
      { name: "Tiramisu", price: "Rs 700/-" },
      { name: "Seasonal Sorbet", price: "Rs 500/-" },
      { name: "Cheese Board", price: "Rs 1,200/-" },
      { name: "Panna Cotta", price: "Rs 650/-" },
    ],
  },
  {
    title: "Beverages",
    items: [
      { name: "Fresh Juices", price: "Rs 400/-" },
      { name: "Herbal Teas", price: "Rs 350/-" },
      { name: "Cold Brew Coffee", price: "Rs 500/-" },
      { name: "Sparkling Water", price: "Rs 300/-" },
      { name: "Mocktails", price: "Rs 600/-" },
      { name: "Smoothies", price: "Rs 550/-" },
    ],
  },
];

export default function MenuSection({
  categories = defaultCategories,
}: MenuSectionProps) {
  return (
    <section className="w-full bg-[#f9f8f6] py-2 pb-10 px-8 ">
      <h1
        className=" py-10 text-center text-4xl underline font-medium "
        style={{ fontFamily: "var(--font-dancing-script, cursive)" }}
      >
        Menu
      </h1>

      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-x-16 gap-y-12 sm:grid-cols-2">
          {categories.map((category) => (
            <div key={category.title} className="flex flex-col">
              <h2
                className="mb-5 text-[1.5rem] font-normal leading-none text-[#1a1a1a]"
                style={{ fontFamily: "var(--font-dancing-script, cursive)" }}
              >
                {category.title}
              </h2>

              <div className="flex flex-col">
                {category.items.map((item, i) => (
                  <div
                    key={i}
                    className={`flex items-baseline justify-between gap-4 py-2.5
                      border-b border-[#e8e5e0]
                      ${i === 0 ? "border-t border-[#e8e5e0]" : ""}
                    `}
                  >
                    <span
                      className="text-sm font-light tracking-[0.02em] text-[#2a2a2a]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      {item.name}
                    </span>
                    <span
                      className="shrink-0 text-sm font-light text-[#666]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
