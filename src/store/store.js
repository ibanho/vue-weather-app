import { createStore } from "vuex";

const API_KEY = import.meta.env.VITE_API_KEY;

const getWeatherByCoords = async (lat, lon) => {
  return fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=kr`
  )
    .then((response) => response.json())
    .catch((error) => {
      console.error("Error fetching weather data by coords:", error);
    });
};

const getWeatherByCity = async (city) => {
  return fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=kr`
  )
    .then((response) => response.json())
    .catch((error) => {
      console.error("Error fetching weather data by city:", error);
    });
};

export default createStore({
  // 애플리케이션의 상태를 정의
  state: {
    weatherData: {
      // Initial placeholder data
      icon: "icon",
      temp: 0,
      text: "text",
      location: "location",
      city: "Seoul",
      allData: null,
    },
    toggle: false,
  },
  // 동기 작업을 처리하는 뮤테이션
  mutations: {
    setCity(state, payload) {
      // Mutation to update the city name
      state.weatherData.city = payload;
    },
    setWeatherData(state, payload) {
      // Mutation to update weather data
      state.weatherData.icon = payload.weather[0].icon;
      state.weatherData.temp = payload.main.temp;
      state.weatherData.text = payload.weather[0].description;
      state.weatherData.city = payload.name;
      state.weatherData.location = payload.sys.country;
      state.weatherData.allData = payload;
    },
    toggleMenu(state) {
      state.toggle = !state.toggle;
    },
  },
  //  비동기 작업을 처리하는 액션
  actions: {
    getWeather(context) {
      fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${context.state.weatherData.city}&appid=${API_KEY}&units=metric&lang=kr`
      )
        .then((response) => response.json())
        .then((data) => {
          context.commit("setWeatherData", data);
        });
    },

    getgWeatherBylocation(context, { lat, lon }) {
      fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=kr`
      )
        .then((response) => response.json())
        .then((data) => {
          context.commit("setWeatherData", data);
        });
    },
  },
});
