async function setNotification(uuid, name, description, remindTime){
    let registration = await navigator.serviceWorker.ready;
    registration.showNotification(name, {
        tag: uuid,
        body: description,
        showTrigger: new TimestampTrigger(Date.parse(remindTime))
    });
}


self.addEventListener('message',async function(event){
    console.log("messaging");
    let methodName = event.data.command;
    let data = event.data.data;
    if(methodName == "setNotification"){
        let uuid = data['uuid'];
        let name = data['name'];
        let description = data['description'];
        let remindTime = data['remindTime'];

        await setNotification(uuid, name, description, remindTime);
    }
});


// self.addEventListener('activate', async function(event){
//     let registration = await navigator.serviceWorker.getRegistration();
//     let notifications = await registration.getNotifications();
//     console.log(notifications.length);
// });