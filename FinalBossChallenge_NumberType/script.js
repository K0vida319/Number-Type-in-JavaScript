function buyNow(productName, price)
{
    var input = prompt("Enter product quantity:");
    if(input===null)
    {
        alert("Shopping Cancelled!!");
        return;
    }
    var quantity = Number(input);
    if(input.trim()==="" || isNaN(quantity) || quantity<=0)
    {
        alert("Please enter a valid quantity!!");
        return;
    }
    var totalPrice = price*quantity;

    alert("Product: "+productName+"\nQuantity: "+quantity+"\nTotal Price: "+totalPrice);
    var isConfirm = confirm("Do you want to confirm your order?");

    if(isConfirm)
    {
        var name = prompt("Enter your name: ");
        if(name===null || name.trimEnd()==='')
            alert("Customer name is required");
        else
        {
            alert("Order placed successfully!");
            document.getElementById("summary").outerHTML =
            "<div style='line-height: 10px; padding:20px 0px; '>"+
            "<h1> Order Summary"+"<br><br>"+
            "Customer : "+name+"<br><br>"+
            "Product  : "+productName+"<br><br>"+
            "Price    : "+price+"<br><br>"+
            "Quantity : "+quantity+"<br><br>"+
            "<b>Total : "+totalPrice+"</b> <br><br>"+
            "Order Placed Successfully!"+"<br><br>"+
            "<b>Thank You for Shopping!!!</b>" +
            "</div>"
            ;
        }
    }
    else
    {
        alert("Your order has been cancelled");
    }
    
     
}