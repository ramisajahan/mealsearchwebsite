
var allMeals = [];
var visibleCount = 0;


function connect() {

    var mealTitle = document.getElementById("mealBox").value;
    var mealNumber = Number(document.getElementById("mealNumber").value);

    if (mealTitle == "" || mealNumber <= 0) {
        alert("Please enter meal name and number of results");
        return;
    }

    var url = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + encodeURIComponent(mealTitle);

    var oldContent = document.getElementById("showArea");

    oldContent.textContent = "";

    document.getElementById("showAllBtn").style.display = "none";

    allMeals = [];
    visibleCount = 0;

    fetch(url)
    .then(res => res.json())
    .then(data => display(data, mealNumber))
    .catch(error => {
        oldContent.innerHTML = "Something went wrong!";
    });

}


function display(data, mealNumber) {

    console.log(data);

    var oldContent = document.getElementById("showArea");

    oldContent.textContent = "";

    if (data.meals == null) {
        oldContent.innerHTML = "No meal found!";
        return;
    }

    allMeals = data.meals;

    visibleCount = mealNumber;

    for (var i = 1; i <= mealNumber && i <= allMeals.length; i++) {

        displayMeal(allMeals[i-1]);

    }

    if (mealNumber < allMeals.length) {
        document.getElementById("showAllBtn").style.display = "block";
    }

}


function displayMeal(meal) {

    var oldContent = document.getElementById("showArea");

    var newDiv = document.createElement("div");

    newDiv.classList.add("innerStyle");

    newDiv.innerHTML = `
        <h3>${meal.strMeal}</h3>

        <p><b>Meal ID:</b> ${meal.idMeal}</p>

        <p><b>Meal Name:</b> ${meal.strMeal}</p>

        <img src="${meal.strMealThumb}">

        <p><b>Cooking Instructions:</b></p>

        <p>${meal.strInstructions}</p>
    `;

    oldContent.appendChild(newDiv);

}


function showAll() {

    for (var i = visibleCount; i < allMeals.length; i++) {
         displayMeal(allMeals[i]);

    }

    visibleCount = allMeals.length;
    document.getElementById("showAllBtn").style.display = "none";

}
