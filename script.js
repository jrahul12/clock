
    const setZero = (num) => (num < 10 ? "0" + num : num);
    const DigitalClocktimer = () => {
      let digitalClock = document.getElementById("digitalClock");
      let d = new Date();

      let hr = d.getHours();
      let min = d.getMinutes();
      let sec = d.getSeconds();

      let session = "AM";
      if (hr === 0) {
        hr = 12;
      } else if (hr > 12) {
        hr -= 12;
        session = "PM";
      }

      let result = `${setZero(hr)} : ${setZero(min)} : ${setZero(sec)} ${session}`;
      digitalClock.innerHTML = result;
    };

    DigitalClocktimer();
    setInterval(DigitalClocktimer, 1000);