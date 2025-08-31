function sendMail(params) {
    var tempParams = {
        from_name: document.getElementById("fromName").value,
        message: document.getElementById("msg").value,
    };

    emailjs.send('service_ymheo98' , 'template_0864djr' , tempParams)
    .then(function(res){
        alert("Sent with success!");
        console.log("Sent!", res.status);
    })
}