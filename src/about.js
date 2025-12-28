
function about() {
    let container = document.querySelector("#content");
    let h1 = document.createElement("h1");
    h1.innerHTML = `About Us`;
    let p1 = document.createElement("p");
    p1.innerHTML = `Founded in 2024, our restaurant was created with one simple goal:
    serve honest food made with fresh ingredients in a warm atmosphere.`;
    let p2 = document.createElement("p");
    p2.innerHTML = ` We believe that a good meal is more than just food — it’s a moment
    to share, relax and enjoy.`;
    let p3 = document.createElement("p");
    p3.innerHTML = `    📍 12 Odin Street, Web City  
    <br>
    📞 +33 6 12 34 56 78`;
    container.appendChild(h1);
    container.appendChild(p1);
    container.appendChild(p2);
    container.appendChild(p3);

}
export { about };
