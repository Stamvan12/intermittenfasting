export const askNotificationPermission = () => {
  if (!("Notification" in window)) {
    console.log("Browser ini tidak mendukung notifikasi desktop.");
    return;
  }
  
  if (Notification.permission !== "denied") {
    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        console.log("Izin notifikasi diberikan.");
      }
    });
  }
};

export const sendNotification = (title: string, body: string) => {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(title, { body });
  }
};

export const playAlarmSound = () => {
  // Free sound from Pixabay
  const alarmSound = new Audio("https://cdn.pixabay.com/download/audio/2022/10/17/audio_16cc9a12c8.mp3");
  alarmSound.play().catch(error => console.error("Gagal memutar suara:", error));
};
