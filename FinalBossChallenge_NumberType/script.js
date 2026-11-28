function buyNow(productName, price)
{
    var quantity = Number(prompt("Enter product quantity:"));
    if(quantity!=null)
    {
        alert("Product: "+productname+"\nQuantity: "+quantity+"\nTotal Price: "+(price*quantity));
        isConfirm = confirm("Do you want to confirm your order?");

        if(isConfirm)
        {
            var name = prompt("Enter your name: ");
            if(name==null || name=='')
                alert("Customer name is required");
            else
            {
                alert("Order placed successfully!");
            }
            document.getElementById("summary").innerHTML = '+
            '<h1> Order Summary</h1>'+'
            <p>Customer: '+name+'</p>'+
            '<br>'
            ';
        }
        else
        {
            alert("Your order has been cancelled");
        }
    }
    else  {
        if(quantity==='') alert("Please enter a valid quantity!");
        else alert("Shopping cancelled!!");
    }  
}