let colours=["Red","Green","Blue","Yellow"];

colours.push("Orange");
colours.pop();
colours.shift();

colours.unshift("Purple");

colours.splice(1,1,"Kiwi"); //Output: [ 'Purple', 'Green', 'Blue', 'Yellow' ]
