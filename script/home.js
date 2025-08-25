const cartBtns = document.getElementsByClassName("cart_button")

for(let cartBtn of cartBtns){
    cartBtn.addEventListener("click" , function(event) {
       const productImg = cartBtn.parentNode.parentNode.children[0].children[0].src ;
       const productTitle = cartBtn.parentNode.childNodes[3].textContent;
       const productPrice = parseInt(cartBtn.parentNode.childNodes[5].textContent);
       
       
      const totalPrice = parseInt(document.getElementById("total_price").innerText)
      const availableBalance = Number(productPrice) + Number(totalPrice);
   
      const totalPriceElement =document.getElementById("total_price");
     
      totalPriceElement.innerText = availableBalance;

       const cartContainer = document.getElementById("cart_container");

    const newCart = document.createElement("div");
     newCart.innerHTML = `
     <div class="bg-gray-200 rounded-xl mt-5 flex justify-between p-4">
                   <img src="${productImg}" alt="" class="w-10" />
                   <div class="">
                     <h2 class="font-bold">${productTitle}</h2>
                     <h2 class="">${productPrice} Tk</h2>
                   </div>
             </div>
     `;

     cartContainer.append(newCart);

     const quantity = document.getElementById("total_quantity").innerText;

     const currentQuantity = Number(quantity) + 1;
     document.getElementById("total_quantity").innerText = currentQuantity;

    })
}
