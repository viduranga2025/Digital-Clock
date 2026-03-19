function updateClock() {
    const now = new Date();
    
    // වෙලාව ලබා ගැනීම
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // 0-9 දක්වා ඉලක්කම් ඉදිරියට '0' එකතු කිරීම (උදා: 05)
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    const timeString = `${hours}:${minutes}:${seconds}`;
    document.getElementById('clock').textContent = timeString;

    // දිනය ලබා ගැනීම
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('date').textContent = now.toLocaleDateString(undefined, options);
}

// හැම තත්පරයකටම ශ්‍රිතය ක්‍රියාත්මක කිරීම
setInterval(updateClock, 1000);

// මුලින්ම පටන් ගන්න කොටත් වෙලාව පෙන්වීමට
updateClock();