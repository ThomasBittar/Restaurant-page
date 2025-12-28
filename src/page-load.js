/*

    <p>
        Venez découvrir une expérience culinaire unique, inspirée par la
        tradition et revisitée avec créativité.
    </p>
*/

function home() {
    let container = document.querySelector("#content");
    let h1 = document.createElement("h1");
    h1.innerHTML = "Chez Odin";
    container.appendChild(h1);
    let img = document.createElement("img");
    img.setAttribute("src", "https://images.unsplash.com/photo-1552566626-52f8b828add9");
    img.setAttribute("alt", "Restaurant");
    img.setAttribute("width", "400");
    container.appendChild(img);
    let p1 = document.createElement("p");
    p1.innerHTML = `Bienvenue chez <strong>Chez Odin</strong>, un restaurant chaleureux
        où la cuisine est préparée avec passion et des ingrédients frais.`
    container.appendChild(p1);
    let p2 = document.createElement("p");
    p2.innerHTML = `        Venez découvrir une expérience culinaire unique, inspirée par la
        tradition et revisitée avec créativité.`
    container.appendChild(p2);
}

export { home };