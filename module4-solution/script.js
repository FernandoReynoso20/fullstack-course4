(function () {

var names = ["John", "Marcus", "Jane", "Lynda", "Bob", "Jacqueline", "Mary", "James"];

for (var i = 0; i < names.length; i++) {
  var firstLetter = names[i].charAt(0).toLowerCase();

  if (firstLetter === "j") {
    sayGoodBye(names[i]);
  } else {
    sayHello(names[i]);
  }
}

})();
