addEventListener("message", function(message){
    const total = message.data;

     function slow(total){
            for(let i = 0; i < total; i++ ){
                postMessage(i);
        }
       }
})