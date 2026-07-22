const sound = new Audio('fart-83471-fixed-regular.flac');

document.getElementById('funButton').addEventListener('mousedown', () => {
    sound.play();
});