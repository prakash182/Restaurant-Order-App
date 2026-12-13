 
const API_URL = "https://6b1e78957933f61bef1c097c.mockapi.io/api/v1/todo";

const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", handleFormSubmit);

function handleFormSubmit(event) {
    event.preventDefault();

    const orderDetails = {
        price: document.getElementById("price").value,
        dish: document.getElementById("dish").value,
        table: document.getElementById("table").value,
    };

    // POST Request
    axios.post(API_URL, orderDetails)
        .then((response) => {
            displayOrderOnScreen(response.data);
            orderForm.reset();
        })
        .catch((error) => {
            console.log(error);
        });
}

// GET Request - Fetch data after refreshing
window.addEventListener("DOMContentLoaded", () => {
    axios.get(API_URL)
        .then((response) => {
            for (let i = 0; i < response.data.length; i++) {
                displayOrderOnScreen(response.data[i]);
            }
        })
        .catch((error) => {
            console.log(error);
        });
});

function displayOrderOnScreen(orderDetails) {

    const orderItem = document.createElement("li");

    orderItem.appendChild(
        document.createTextNode(
            `${orderDetails.price} - ${orderDetails.table} - ${orderDetails.dish} `
        )
    );

    const deleteBtn = document.createElement("button");

    deleteBtn.appendChild(
        document.createTextNode("Delete Order")
    );

    orderItem.appendChild(deleteBtn);

    const tableList = document.getElementById(orderDetails.table);

    tableList.appendChild(orderItem);

    // DELETE Request
    deleteBtn.addEventListener("click", function () {

        axios.delete(`${API_URL}/${orderDetails.id}`)
            .then((response) => {
                tableList.removeChild(orderItem);
            })
            .catch((error) => {
                console.log(error);
            });
    });
}
