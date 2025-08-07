addEventListener("message", function(message){
    const total = message.data;

    for(let i = 0; i < total; i++){
        console.info(i);
    }   
})