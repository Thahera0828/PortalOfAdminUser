/**
 * 
 * 
 */
async function getData() {
    try {
        let response = await fetch("http://localhost:3000/Data")
    if(!response.ok){
        throw new Error("Something Went Wrong");      
    }
    const result = await response.json()
    // console.log(result);
      showResult(result)
    } catch (error) {
        console.log(error); 
    } 
}

function showResult(data) {
  let container = document.getElementById("container")
  container.innerHTML = ""   // clear old data

  data.forEach(info => {
    let item = document.createElement("div")

    item.innerHTML = `
      <p>ID : ${info.id}</p>
      <p>Name : ${info.name}</p>
      <img src="${info.image}">
      <button id="deletebtn${info.id}">Delete</button>
      <button id="editbtn${info.id}">Edit</button>
    `

    container.appendChild(item)

    document.getElementById(`deletebtn${info.id}`).onclick = () => {
      deleteData(info.id)
    }

    document.getElementById(`editbtn${info.id}`).onclick = () => {
      editData(info.id)
    }
  })
}


//  Delete

async function deleteData(id) {
  let res= await fetch(`http://localhost:3000/Data/${id}`,{"method": "DELETE"}) 
  try {
    if(!res.ok){
        throw new Error("Data Not Deleted");    
    }
    alert("Data Successfully Deleted")
  } catch (error) {
    console.log(error.message);
  } 
}

// Editing

async function editData(id) {
    let infoID = document.getElementById("id")
    let name = document.getElementById("name")
    let image = document.getElementById("image")
    let res = await fetch(`http://localhost:3000/Data/${id}`)
    try {
        if(!res.ok){
            throw new Error("Not Getting Data");    
        }
       let data = await res.json()
       infoID.value=data.id;
       name.value = data.name;
       image.value = data.image
    } catch (error) {
       console.log(error);      
    }
}

async function saveData() {
    let infoID = document.getElementById("id").value;
    let name = document.getElementById("name").value;
    let image = document.getElementById("image").value;
    let obj = {
        "name": name,
        "image": image
    }
    let infoMethod = infoID ? "PUT" : "POST";
    let URL =infoID ? `http://localhost:3000/Data/${infoID}` : "http://localhost:3000/Data";
    let res = await fetch(URL, {
      "method" : infoMethod,
      "headers":{
        "Content-Type": "application/json"
      },
      "body": JSON.stringify(obj) 
    })
    try {
        if(!res.ok){
            throw new Error("Data Not Updated");     
        }
        alert("Data Successfully Update")
    } catch (error) {
        console.log(error)  
    }
}
document.addEventListener("DOMContentLoaded",getData)





 

