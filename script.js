
async function loadRestaurants() {

    const restaurantList = document.getElementById("restaurantList");

    try {
        const response = await fetch("restaurants.json");

        if (!response.ok) {
            throw new Error("Unable to fetch restaurant data");
        }

        const restaurants = await response.json();

        restaurantList.innerHTML = "";

        restaurants.forEach(function(restaurant) {

            const div = document.createElement("div");

            div.className = "restaurant";

            div.innerHTML = `
                <h3>${restaurant.name}</h3>
                <p><b>Category:</b> ${restaurant.category}</p>
                <p><b>Location:</b> ${restaurant.location}</p>
            `;

            restaurantList.appendChild(div);
        });

    }
    catch (error) {
        restaurantList.innerHTML =
            "<p>Error loading restaurant details!</p>";

        console.log(error);
    }
}
