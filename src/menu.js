export function loadMenu(){
    const content = document.getElementById("content");
    const div = document.createElement("div");

    const title = document.createElement("h1");
    title.textContent = "Menu";
    div.appendChild(title);

    function createSection(sectionTitle, items) {
        const section = document.createElement("div");

        const h2 = document.createElement("h2");
        h2.textContent = sectionTitle;
        section.appendChild(h2);

        items.forEach(item => {
            const itemDiv = document.createElement("div");
            itemDiv.style.marginBottom = "10px";

            const name = document.createElement("strong");
            name.textContent = `${item.name} - $${item.price.toFixed(2)}`;

            const desc = document.createElement("p");
            desc.textContent = item.description;
            desc.style.margin = "2px 0 0 0";

            itemDiv.appendChild(name);
            itemDiv.appendChild(desc);
            section.appendChild(itemDiv);
        });

        return section;
    }

  // Appetizers
  const appetizers = [
    {
      name: "Spring Rolls",
      price: 5.99,
      description: "Crispy rolls filled with fresh vegetables and herbs, served with a sweet chili sauce."
    },
    {
      name: "Vietnamese Crab Cakes",
      price: 7.99,
      description: "Golden crab cakes with a tangy dipping sauce, lightly seasoned with lemongrass."
    }
  ];

  // Main Dishes
  const mainDishes = [
    {
      name: "Phở Bò",
      price: 12.99,
      description: "Traditional beef pho with rice noodles, tender slices of beef, and rich bone broth."
    },
    {
      name: "Bún Bò Huế",
      price: 13.99,
      description: "Spicy lemongrass beef noodle soup with fresh herbs and lime."
    },
    {
      name: "Bánh Mì",
      price: 9.99,
      description: "Vietnamese sandwich with pickled vegetables, fresh herbs, and your choice of meat or tofu."
    }
  ];

  // Beverages
  const beverages = [
    {
      name: "Vietnamese Iced Coffee",
      price: 4.50,
      description: "Strong brewed coffee with sweetened condensed milk over ice."
    },
    {
      name: "Jasmine Tea",
      price: 2.50,
      description: "Lightly fragrant green tea, served hot or iced."
    }
  ];

  // Append sections
  div.appendChild(createSection("Appetizers", appetizers));
  div.appendChild(createSection("Main Dishes", mainDishes));
  div.appendChild(createSection("Beverages", beverages));

  content.appendChild(div);
}