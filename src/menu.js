
function menu() {
    let container = document.querySelector("#content");
    let h1 = document.createElement("h1");
    h1.innerHTML = `Our Menu`;
    container.appendChild(h1);
    function menuItem(title, content, price) {
        let div = document.createElement("div");
        div.classList.add("menu-item");
        let h2 = document.createElement("h2");
        h2.innerHTML = title;
        let p1 = document.createElement("p");
        p1.innerHTML = content;
        let p2 = document.createElement("p");
        let strong = document.createElement("strong");
        strong.innerHTML = price;
        p2.appendChild(strong);
        div.appendChild(h2);
        div.appendChild(p1);
        div.appendChild(p2);
        container.appendChild(div);
    }
    menuItem("Classic Burger", "Beef patty, cheddar cheese, lettuce, tomato, house sauce.", "12 €");
    menuItem("Pasta Carbonara", "Creamy sauce, bacon, parmesan, fresh pasta.", "14 €");
    menuItem("Vegetarian Bowl", "Seasonal vegetables, quinoa, avocado, lemon dressing.", "11 €");

}
export { menu };