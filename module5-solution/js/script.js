(function () {
"use strict";

var dc = {};
window.$dc = dc;

var baseUrl = "https://coursera-jhu-default-rtdb.firebaseio.com/";
var categoryUrl = baseUrl + "menu_items/";
var categoriesUrl = baseUrl + "categories.json";
var homeHtmlUrl = "snippets/home-snippet.html";

// STEP 0: Declare 'categories' variable, set to empty array
var categories = [];

dc.loadMenuItems = function (categoryShortName) {
  $ajaxUtils.sendGetRequest(
    categoryUrl + categoryShortName + ".json",
    function (data) {
      var html = "";
      var menuItems = data.menu_items;
      document.title = data.category.name;

      for (var i = 0; i < menuItems.length; i++) {
        html += "<div class='menu-item-tile'>";
        html += "<img src='" + menuItems[i].image_url + "' alt=''>";
        html += "<div class='category-tile-title'>";
        html += menuItems[i].name + "</div>";
        html += "<div class='menu-item-price'>$" + menuItems[i].price_small;
        html += "</div></div>";
      }

      document.querySelector("#main-content").innerHTML = html;
    },
    true
  );
};

dc.loadHomePage = function () {
  $ajaxUtils.sendGetRequest(
    homeHtmlUrl,
    function (html) {

      // STEP 1: Send AJAX request to get all categories
      $ajaxUtils.sendGetRequest(
        categoriesUrl,
        function (data) {

          // STEP 2: Assign returned data to 'categories' variable
          categories = data;

          // STEP 3: Generate a random index into the 'categories' array
          var randomIndex = Math.floor(Math.random() * categories.length);

          // STEP 4: Get the short_name of the random category
          // and replace the placeholder in the HTML
          var randomCategoryShortName = categories[randomIndex].short_name;
          html = html.replace(
            "{{randomCategoryShortName}}",
            "'" + randomCategoryShortName + "'"
          );

          // Inject the final HTML into the page
          document.querySelector("#main-content").innerHTML = html;
        },
        true
      );
    },
    false
  );
};

document.addEventListener("DOMContentLoaded", function (event) {
  dc.loadHomePage();
});

})();
