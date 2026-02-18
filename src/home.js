export function loadHome(){
    const content = document.getElementById("content");
    const div = document.createElement("div");

    const title = document.createElement("h1");
    title.textContent = "Mekong Noodle House";

    const img = document.createElement("img");
    img.src = "https://cu-website-cms-prd.s3.us-east-1.amazonaws.com/large_viet_foods_header_24d515cc43.jpg"
    img.alt = "Vietnamese noodle bowls";

    const p1 = document.createElement("p");
    p1.textContent = "Dive into the flavors of Vietnam at Mekong Noodle House, where every dish is crafted with fresh ingredients and patience.";

    const p2 = document.createElement("p");
    p2.textContent = "Fresh herbs, slow-simmered broth, and traditional recipes every day."

    div.appendChild(title);
    div.appendChild(img);
    div.appendChild(p1);
    div.appendChild(p2);

    content.appendChild(div);
}