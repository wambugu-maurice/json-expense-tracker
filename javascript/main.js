let fileInput = document.getElementById("fileInput");
let button = document.getElementById("clearBtn");
let tableBody = document.getElementById("tableBody");


let expenseData = [];

fileInput.addEventListener("change",(event)=>{
    const file = event.target.files[0];
    if(!file){
        return;
    }

    const reader = new FileReader();
    reader.onload = (e)=>{
        try{
            const data = JSON.parse(e.target.result);
            if(!Array.isArray(data)){
                alert("JSON must be an array of expenses");
                return;
            }

            expenseData = data;
            saveToStorage();
            render();
        }
        catch(error){
            alert("Invalid Json");
        };
    };
    reader.readAsText(file);
});


function render(){
    tableBody.innerHTML = "";

    let totalEl = document.getElementById("total");
    let total = 0;

    expenseData.forEach((expense)=>{
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${expense.date}</td>
            <td>${expense.description}</td>
            <td>${expense.amount}</td>
        `;
        tableBody.append(row);
        total += Number(expense.amount)
    });

    totalEl.textContent = `Total expenses: ${total}`;
}


function saveToStorage(){
    localStorage.setItem("expenses",JSON.stringify(expenseData));
};

function loadFromStorage(){
    const saved = localStorage.getItem("expenses") || [];
    if(saved){
        expenseData = JSON.parse(saved);
        render()
    };
};

button.addEventListener("click",(event)=>{
    expenseData = [];
    localStorage.removeItem("expenses")
    render()
})


let downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click",()=>{
    if(expenseData.length === 0){
        alert("No file to download");
        return;
    }

    const json = JSON.stringify(expenseData,null,2);

    const blob = new Blob([json],{type: "application/json"});
    

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "expenses.json";
  
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(link.href)
})

loadFromStorage()