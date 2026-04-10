const cars = ["BMW", "Audi", "Mercedes"];
    function myFavorite() {
        cars.forEach(element => {
            console.log(`my fav vehicle is ${element}`);
        });
    }
    myFavorite();
 
    for (const choices of cars){
        console.log(choices);
    }
    for (const choices in cars){
        console.log(choices);
    }