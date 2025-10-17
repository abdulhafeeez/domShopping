/*
let del = document.getElementsByClassName("fa-trash-alt");
let like = document.getElementsByClassName("fa-heart");
let plus = document.getElementsByClassName("fa-plus-circle");
let minus = document.getElementsByClassName("fa-minus-circle");
let qty = document.getElementsByClassName("quantity");
let total = document.getElementsByClassName("total");
let items = document.getElementsByClassName("all");

for (const i in plus) {
  plus[i].addEventListener("click", function () {
    let x = parseInt(qty[i].textContent);
    qty[i].textContent = x + 1;
    updateTotal();
  });

  minus[i].addEventListener("click", function () {
    let y = parseInt(qty[i].textContent);
    if (y > 1) {
      qty[i].textContent = y - 1;
      updateTotal();
    }
  });

  like[i].addEventListener("click", function () {
  if (like[i].style.color === "red") {
            like[i].style.color= "black"; 
        }
        else{
            like[i].style.color= "red"; 
        }
});
/*
like[i].style.color = like[i].style.color === "red" ? "black" : "red";

  del[i].addEventListener("click", function () {
    items[i].style.display = "none";
    qty[i].textContent = 0;
    updateTotal();
  });
}

function updateTotal() {
  let tal =
    (100 * parseInt(qty[0].textContent)) +
    (20 * parseInt(qty[1].textContent)) +
    (50 * parseInt(qty[2].textContent));

  total[0].textContent = tal + "$";
}
*/










let del= document.getElementsByClassName("fa-trash-alt");
let like= document.getElementsByClassName("fa-heart");
let plus= document.getElementsByClassName("fa-plus-circle");
let minus= document.getElementsByClassName("fa-minus-circle");
let qty= document.getElementsByClassName("quantity");
let total= document.getElementsByClassName("total");
let items= document.getElementsByClassName("all");


for (const i in plus) {
    plus[i].addEventListener("click",function () {
        let x= parseInt(qty[i].textContent)  
        qty[i].textContent= x +1;
        updateTotal();
    });
        
        
    minus[i].addEventListener("click", function () {
        let y = parseInt(qty[i].textContent);
        if( y > 1) {
            y--
            qty[i].textContent = y;
        updateTotal();
        }
    });
    
    like[i].addEventListener("click",function () {
        if (like[i].style.color === "red") {

            like[i].style.color= "black"; 
        }
        else{
            like[i].style.color= "red"; 

        }
    });

    del[i].addEventListener("click",function () {
        items[i].style.display= "none";
        qty[i].textContent= 0;
        updateTotal();
    })
            

}

function updateTotal() {
let tal =
    (100 * parseInt(qty[0].textContent)) +
    (20 * parseInt(qty[1].textContent)) +
    (50 * parseInt(qty[2].textContent));

  total[0].textContent = tal + "$";
}














            



/*
plus[1].addEventListener("click",function () {
   let count= 0;
    count++;
    add[1].textContent= count;
});


plus[2].addEventListener("click",function () {
   let count= 0;
    count++;
    add[2].textContent= count;
});
*/