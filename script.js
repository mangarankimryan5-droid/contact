const title = document.title;
document.onvisibilitychange = () => {
    document.title = document.hidden ?
    "Balik ka Hoi!!" : title;
};