let btn = document.querySelector('.search-btn')
btn.addEventListener('click', async () => {
    const API_KEY = '2656f1de0d7efc073ccc0bf2cc80d41d'
    let input = document.querySelector('.input')
    let valueInput = input.value

    let weatherup = async (city) => {
        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
            let res = await fetch(url)
            let data = await res.json()

            if (data.cod !== 200) {
                console.log('City not found');
                return
            }

            // Sana
            let moth = document.querySelector('.count');
            let datanow = new Date();
            let oylar = [
                "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
                "Iyul", "Avgust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr"
            ];
            let kunlar = [
                "Yakshanba", "Dushanba", "Seshanba", "Chorshanba",
                "Payshanba", "Juma", "Shanba"
            ];
            let oyIndex = datanow.getMonth();
            let kunIndex = datanow.getDay();
            moth.textContent = ` ${oylar[oyIndex]}, ${kunlar[kunIndex]}, ${datanow.getDate()}`;

            // Ikonka
            let icon = document.querySelector('.pagoda')
            icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

            // Ma'lumotlar
            let touwn = document.querySelector('.city')
            let temperature = document.querySelector('.temp')
            let max = document.querySelector('.max')
            max.textContent = `Max : ${Math.floor(data.main.temp_max) + '°'}`
            let min = document.querySelector('.min')
            min.textContent = `Min : ${Math.floor(data.main.temp_min) + '°'}`
            temperature.textContent = Math.floor(data.main.temp) + '°'
            touwn.innerHTML = data.name

            // 🌤 Ob-havoga mos fon
            let weatherMain = data.weather[0].main.toLowerCase();
            let body = document.body;

            if (weatherMain.includes("cloud")) {
                body.style.background = "url('https://i.ibb.co/pjPCpZL/cloudy.jpg') no-repeat center/cover";
            } else if (weatherMain.includes("rain")) {
                body.style.background = "url('https://i.ibb.co/M7dP6sp/rainy.jpg') no-repeat center/cover";
            } else if (weatherMain.includes("snow")) {
                body.style.background = "url('https://i.ibb.co/vHZr8y1/snow.jpg') no-repeat center/cover";
            } else if (weatherMain.includes("clear")) {
                body.style.background = "url('https://i.ibb.co/fX08LZf/sunny.jpg') no-repeat center/cover";
            } else if (weatherMain.includes("thunderstorm")) {
                body.style.background = "url('https://i.ibb.co/xLNwb8p/storm.jpg') no-repeat center/cover";
            } else {
                body.style.background = "linear-gradient(to bottom, #1b1c5b, #46298b)"; // default
            }
            console.log(data);
        } catch (error) {
            console.log(error);
        } finally {
            console.log('finally');
        }
    }

    weatherup(valueInput)
})
