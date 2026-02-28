var taxRate = 0.18
let items = JSON.parse
function AddItem() {
    let name = document.getElementById("ItemName").value.trim()
    let qty = parseFloat(document.getElementById("Qty").value)
    let price = parseFloat(document.getElementById("Price").value)
    let discount = parseFloat(document.getElementById("discount").value)

    if(!name || qty<=0 || price<=0){
        alert("Please enter valid data")
        return;
    }
    if(discount>=100){
        alert("Please enter the number between 0 to 100")
        return;
    }

    let total = qty * price;
    let Subtotal = total - (discount / 100) 


    console.log(total)
    console.log(Subtotal)

    // array.forEach(items => (){
    //     `
    //         <tr>
    //             <td>{item.name}</td>
    //             <td>{item.qty}</td>
    //             <td>items.price</td>
    //             <td>items.discount</td>
    //             <td>items.total</td>
    //         </tr>
    //     `
    // });


}