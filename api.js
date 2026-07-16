const apiurl = 'https://services9.arcgis.com/Sg9gBvx912jkVYU6/arcgis/rest/services/WiFi/FeatureServer/0/query?where=1%3D1&outFields=名称,名称_カナ,住所&outSR=4326&f=json'; 

document.getElementById("api").addEventListener("click", function() {

    this.style.display = "none";

    fetch(apiurl) 
    .then((response) => response.json())
    .then((data) => {
        console.log(data);
        const result = document.getElementById("result");
        result.innerHTML = "";
        data.features.forEach((feature) => {
            const item = feature.attributes;
            const div = document.createElement("div");
            div.innerHTML = `
            <div>
                <ul>
                    <li>
                        <h3>${item["名称"]}</h3>
                        <p>${item["名称_カナ"]}</p>
                        <p>${item["住所"]}</p>
                        <hr>
                    </li>
                 </ul>
            </div>
            `;
          result.appendChild(div);
        });
    })
    .catch((error) => {
    console.error('Error:)', error);
    });
});
