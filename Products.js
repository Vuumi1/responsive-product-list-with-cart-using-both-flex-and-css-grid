function cartItemsGenerate(data, i) {

        // main item
        let cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");
        cartItem.dataset.category = data[i].category;


        // START item info
        let itemInfoContainer = document.createElement("div");
        itemInfoContainer.classList.add("item-info");

        let itemName = document.createElement("p");
        itemName.classList.add("name");
        itemName.innerText = data[i].name;
        itemInfoContainer.append(itemName);


        let itemBoughtAmount = document.createElement("span");
        itemBoughtAmount.classList.add("item-amount");
        itemBoughtAmount.innerText = "0x";
        itemInfoContainer.append(itemBoughtAmount);


        let itemOriginalPrice = document.createElement("span");
        itemOriginalPrice.classList.add("original-item-price");
        itemOriginalPrice.innerText = `@ $${data[i].price}`;
        itemInfoContainer.append(itemOriginalPrice);


        let itemTotalPrice = document.createElement("span");
        itemTotalPrice.classList.add("total-item-price");
        itemTotalPrice.innerText = `$${data[i].price}`
        itemInfoContainer.append(itemTotalPrice);

        cartItem.append(itemInfoContainer);
        // END item info


        // remove button
        let removeItemButton = document.createElement("div");
        removeItemButton.classList.add("remove");
        removeItemButton.innerText = "X";
        cartItem.append(removeItemButton);


        document.querySelector(".cart .cart-list .added-items").append(cartItem);
        document.querySelector(".cart .cart-list .added-items").append(document.createElement("hr"));

}



function orderedItemsGenerate(data, i) {
    // main parent container item
    let orderedItem = document.createElement("div");
    orderedItem.classList.add("ordered-item");
    orderedItem.dataset.category = data[i].category;


    // START left side
    let LeftSideContainer = document.createElement("div");
    LeftSideContainer.classList.add("left")

    // thumbanil img
    let thumbnailImg = document.createElement("img");
    thumbnailImg.classList.add("thumbnail");
    thumbnailImg.src = data[i].image.thumbnail;
    LeftSideContainer.append(thumbnailImg);


    // START ordered item info
    let orderedItemInfoContainer = document.createElement("div");
    orderedItemInfoContainer.classList.add("ordered-item-info");

    let orderedItemName = document.createElement("p");
    orderedItemName.classList.add("ordered-item-name", "name");
    orderedItemName.innerText = "Name PlaceHolder";
    orderedItemInfoContainer.append(orderedItemName);


    let orderedItemAmount = document.createElement("span");
    orderedItemAmount.classList.add("ordered-item-amount", "item-amount");
    orderedItemAmount.innerText = "Amount PlaceHolder";
    orderedItemInfoContainer.append(orderedItemAmount);


    let orderedItemOriginalPrice = document.createElement("span");
    orderedItemOriginalPrice.classList.add("ordered-item-original-price", "original-item-price");
    orderedItemOriginalPrice.innerText = "original price placeholder";
    orderedItemInfoContainer.append(orderedItemOriginalPrice);

    LeftSideContainer.append(orderedItemInfoContainer);
    // END ordered item info

    orderedItem.append(LeftSideContainer);
    // END left side



    
    // START right side
    let rightSideContainer = document.createElement("div");
    rightSideContainer.classList.add("right");

    let fullOrderedItemPrice = document.createElement("p");
    fullOrderedItemPrice.classList.add("full-ordered-item-price");
    fullOrderedItemPrice.innerText = "full price placeholder"
    rightSideContainer.append(fullOrderedItemPrice);


    orderedItem.append(rightSideContainer);

    // END right side



    document.querySelector(".overlay .popup .ordered-items").append(orderedItem, document.createElement("hr"));
}













async function setData() {
    let responseObject = await fetch("data.json");
    let data = await responseObject.json();
    console.log(data);


    for (let i = 0; i < data.length; i++) {
        // parent item
        let item = document.createElement("div");
        item.classList.add("item");
        item.dataset.category = data[i].category;


        // START item image container
        let imgContainer = document.createElement("div");
        imgContainer.classList.add("img");

        //main image
        let foodImage = document.createElement("img");
        foodImage.classList.add("item-img");
        foodImage.src = data[i].image.desktop;
        imgContainer.append(foodImage);


        // START add to cart button
        let addToCartButton = document.createElement("div");
        addToCartButton.classList.add("add-to-cart");

        let cartImg = document.createElement("img");
        cartImg.src = "assets/images/icon-add-to-cart.svg";
        addToCartButton.append(cartImg);

        let cartText = document.createElement("p");
        cartText.innerText = "Add To Cart";
        addToCartButton.append(cartText);



        // START added to cart button
        let addedToCartContainer = document.createElement("div");
        addedToCartContainer.classList.add("added-to-cart");

        let negative = document.createElement("span");
        negative.classList.add("negative");
        negative.innerText = "-";
        addedToCartContainer.append(negative);


        let amount = document.createElement("span");
        amount.classList.add("amount");
        amount.innerText = "1";
        addedToCartContainer.append(amount);


        let positive = document.createElement("div");
        positive.classList.add("positive");
        positive.innerText = "+";
        addedToCartContainer.append(positive);


        addToCartButton.append(addedToCartContainer);
        //END added to cart button
        // END add to cart button
        imgContainer.append(addToCartButton);
        item.append(imgContainer);
        // END item image container




        // START food description
        let foodDescriptionContainer = document.createElement("div");
        foodDescriptionContainer.classList.add("food-description")

        let pFirst = document.createElement("p");
        pFirst.innerText = data[i].category;
        foodDescriptionContainer.append(pFirst);

        let pSecond = document.createElement("p");
        pSecond.innerText = data[i].name;
        foodDescriptionContainer.append(pSecond);

        let pThird = document.createElement("p");
        pThird.innerText = `${data[i].price}$`;
        foodDescriptionContainer.append(pThird);

        item.append(foodDescriptionContainer);


        document.querySelector(".products .grid").append(item);

        cartItemsGenerate(data, i);
        orderedItemsGenerate(data, i);

    }
}
setData()




















let inCartItemsAmount = 0;
let inCartItem;
let orderTotal = 0;
function addToCart(eventObj) {

    // add/remove button
    if (eventObj.target.closest(".add-to-cart") && !eventObj.target.closest(".added-to-cart")) {
        eventObj.target.closest(".item").classList.add("in-cart");
        eventObj.target.closest(".item").querySelector(".img .add-to-cart .added-to-cart .amount").innerText = "1"
        inCartItemsAmount++;
        inCartItem = document.querySelector(`.cart .cart-list .added-items .cart-item[data-category="${eventObj.target.closest(".item").dataset.category}"]`);
        inCartItem.classList.add("show-cart-item");

        inCartItem.querySelector(".item-amount").innerText = `1x`;
        inCartItem.querySelector(".total-item-price").innerText = `$${parseFloat(inCartItem.querySelector(".original-item-price").innerText.slice(3)).toFixed(2)}`
        orderTotal = (parseFloat(orderTotal) + parseFloat(inCartItem.querySelector(".original-item-price").innerText.slice(3))).toFixed(2);
    }


    if (eventObj.target.classList.contains("negative")) {
        let itemAmount = eventObj.target.parentElement.querySelector(".amount")
        itemAmount.innerText = `${parseInt(itemAmount.innerText) - 1}`
        inCartItemsAmount--;
        inCartItem = document.querySelector(`.cart .cart-list .added-items .cart-item[data-category="${eventObj.target.closest(".item").dataset.category}"]`);
        inCartItem.querySelector(".item-amount").innerText = `${parseInt(inCartItem.querySelector(".item-amount").innerText) - 1}x`;
        inCartItem.querySelector(".total-item-price").innerText = `$${(parseFloat(inCartItem.querySelector(".total-item-price").innerText.slice(1)) - parseFloat(inCartItem.querySelector(".original-item-price").innerText.slice(3))).toFixed(2)}`;
        orderTotal = (parseFloat(orderTotal) - parseFloat(inCartItem.querySelector(".original-item-price").innerText.slice(3))).toFixed(2);
        if (itemAmount.innerText === `0`) {
            itemAmount.innerText = "1";
            eventObj.target.closest(".in-cart").classList.remove("in-cart");
            inCartItem.classList.remove("show-cart-item")
        }
    } else if (eventObj.target.classList.contains("positive")) {
        let itemAmount = eventObj.target.parentElement.querySelector(".amount")
        itemAmount.innerText = `${parseInt(itemAmount.innerText) + 1}`;
        inCartItemsAmount++;
        inCartItem = document.querySelector(`.cart .cart-list .added-items .cart-item[data-category="${eventObj.target.closest(".item").dataset.category}"]`);
        inCartItem.querySelector(".item-amount").innerText = `${parseInt(inCartItem.querySelector(".item-amount").innerText) + 1}x`;
        inCartItem.querySelector(".total-item-price").innerText = `$${(parseFloat(inCartItem.querySelector(".total-item-price").innerText.slice(1)) + parseFloat(inCartItem.querySelector(".original-item-price").innerText.slice(3))).toFixed(2)}`;
        orderTotal = (parseFloat(orderTotal) + parseFloat(inCartItem.querySelector(".original-item-price").innerText.slice(3))).toFixed(2);
    }



    
    // in cart
    let cartListDOM = document.querySelector(".cart .cart-list");
    let cartAmountDOM = document.querySelector(".cart h2");
    let cartTotalAmountDOM = cartListDOM.querySelector(".total-price .total-cart-number");

    cartAmountDOM.innerText = `Your Cart (${inCartItemsAmount})`;
    cartTotalAmountDOM.innerText = `$${orderTotal}`

    // immedietly remove from cart
    if (eventObj.target.classList.contains("remove")) {
        let inCartRemovedElement = eventObj.target.parentElement;
        let removedItem = document.querySelector(`.grid .item[data-category="${inCartRemovedElement.dataset.category}"]`);
        
        orderTotal = (parseFloat(orderTotal) - parseFloat(inCartRemovedElement.querySelector(".total-item-price").innerText.slice(1))).toFixed(2)
        cartTotalAmountDOM.innerText = `$${orderTotal}`;




        removedItem.querySelector(".img .add-to-cart .added-to-cart .amount").innerText = "0";
        removedItem.classList.remove("in-cart");


        inCartItemsAmount = inCartItemsAmount - parseInt(inCartRemovedElement.querySelector(".item-amount").innerText);
        cartAmountDOM.innerText = `Your Cart (${inCartItemsAmount})`;


        inCartRemovedElement.classList.remove("show-cart-item");
    }


    if (inCartItemsAmount > 0) {
        cartListDOM.classList.remove("empty")
    } else {
        cartListDOM.classList.add("empty")
    }









    if (eventObj.target.classList.contains("confirm-button")) {
        document.querySelector(".overlay").classList.add("end");
        void document.querySelector(".overlay .popup img.true").offsetWidth;
        document.querySelector(".overlay .popup img.true").style.transform = "scale(1)";
        let cartListItems = document.querySelectorAll(".cart .cart-list .added-items .cart-item.show-cart-item");
        setOrderConfirmDataFromCart(cartListItems)
    }
}

window.addEventListener("click", addToCart);








// enable popup
function setOrderConfirmDataFromCart(cartListItems) {
    let allPopupItemsContainer = document.querySelector(".overlay .popup .ordered-items");


    for (let i = 0; i < cartListItems.length; i++) {
        let confirmOrderItem = allPopupItemsContainer.querySelector(`.ordered-item[data-category="${cartListItems[i].dataset.category}"]`);
        confirmOrderItem.style.display = "flex";
        confirmOrderItem.nextElementSibling.style.display = "block";




        confirmOrderItem.querySelector(".left .ordered-item-info .ordered-item-name").innerText = cartListItems[i].querySelector(".item-info .name").innerText;
        confirmOrderItem.querySelector(".left .ordered-item-info .ordered-item-amount").innerText = cartListItems[i].querySelector(".item-info .item-amount").innerText;
        confirmOrderItem.querySelector(".left .ordered-item-info .ordered-item-original-price").innerText = cartListItems[i].querySelector(".item-info .original-item-price").innerText;
        confirmOrderItem.querySelector(".right .full-ordered-item-price").innerText = cartListItems[i].querySelector(".item-info .total-item-price").innerText;
    }


    let orderTotalClone = document.querySelector(".cart .cart-list .order-info .total-price").cloneNode(true);
    allPopupItemsContainer.append(orderTotalClone);
    

    let refreshButton = document.createElement("div");
    refreshButton.classList.add("refresh");
    refreshButton.innerText = "Start New Order";
    
    document.querySelector(".overlay .popup").append(refreshButton)
}









window.addEventListener("click", (eventObj) => {
    if (eventObj.target.classList.contains("refresh")) {
        location.reload()
    }
})