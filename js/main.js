let elMessageform = document.querySelector(".message-form")
let elList = document.querySelector(".list")
let elImgInp = document.querySelector(".img-inp")


let messageList = get("messageList") || []

let date = new Date()

// Storage start
function set(key,value){
  localStorage.setItem(key, typeof value == "object" ? JSON.stringify(value) : value)
}
function get(key){
    try{
      const result = JSON.parse(localStorage.getItem(key))
      return result
    }catch{
      return localStorage.getItem(key)
    }
}
set("message", messageList)
// Storage end

// render start
function renderMesage(arr, list){
    list.innerHtml = null
    arr.forEach(item =>{
        let elItem = document.createElement("li")
        list.appendChild(elItem)
        if(item.image){
           elItem.outerHTML =   `
             <li class="bg-[#0088cc] w-[80%] ml-auto p-2 rounded-[20px] text-white">
                <img class="w-full rounded-[10px]" src="${item.image}" alt="">
                 <span class="mt-[40px]">${item.content}</span> 
            <div class="text-end text-[12px] pr-[5px]">
                <span>
                    ${item.time}
                </span>
            </div>
           </li>
           `
        }else{
            elItem.outerHTML = `
            <li class="bg-[#0088cc] w-[80%] ml-auto p-2 rounded-[20px] text-white">
               ${item.content}
                <div class=" text-end text-[12px] pr-[5px]">
                    <span>
                        ${item.time}
                    </span>
                </div>
               </li>
            `
        }
    })
}
renderMesage(messageList, elList )
// render end 


// choose img 
let imgUrl;
elImgInp.addEventListener("change", (evt)=>{
    // console.log(URL.createObjectURL(evt.target.files[0]));
    
 imgUrl = URL.createObjectURL(evt.target.files[0])
    
})
// choose img 




// submit start
elMessageform.addEventListener("submit", (evt)=>{
    evt.preventDefault()
    const gettime = `${date.toString().split(" ")[4].split(":")[0]} : ${date.toString().split(" ")[4].split(":")[1]}`
    const data = {
        id:messageList[messageList.length - 1]?.id ? messageList[messageList.length - 1]?.id + 1 : 1,
        image:imgUrl,
        content:evt.target.message.value,
        time:gettime
    }
    messageList.push(data)
renderMesage(messageList, elList )
    set("message", messageList)
    imgUrl = null
    evt.target.reset()
})
// submit end