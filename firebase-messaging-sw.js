importScripts("https://www.gstatic.com/firebasejs/9.19.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.19.1/firebase-messaging-compat.js");

   /*Update with yours config*/
  const firebaseConfig = {
    apiKey: "AIzaSyDaKY53nq9sxBJJ3vsg4gSQMLUn3xlUG3o",
    authDomain: "propinspector-67e21.firebaseapp.com",
    databaseURL: "https://propinspector-67e21.firebaseio.com",
    projectId: "propinspector-67e21",
    storageBucket: "propinspector-67e21.appspot.com",
    messagingSenderId: "610994437357",
    appId: "1:610994437357:web:01b97a27460e4bfd5b0799",
    measurementId: "G-BFCBWCK70H"
  };
  firebase.initializeApp(firebaseConfig);
  const messaging = firebase.messaging();

  /*messaging.onBackgroundMessage(async (payload) => {
    console.log('Received background message:', payload);

    const notificationTitle = "PropIn ME&HK";
    const notificationOptions = {
      body: payload.data.descriptionId,
      icon: '/icons/Icon-192.png',
      badge: '/icons/Icon-192.png',
//      data: payload.data,
//      click_action: payload.notification.click_action,
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
  });*/