// Создание компонента Timer.jsx
// ○Импортируйте необходимые зависимости для работы с React и CSS модуль.
// ○Используйте useState для управления текущим временем таймера и его активным состоянием.
// ○Создайте useEffect, который будет обрабатывать логику таймера, активируя его работу при включенном состоянии и останавливая при выключении.
// ○Определите функцию для начала отсчета времени, которая изменяет активное состояние таймера.
// ○Определите функцию для остановки таймера и функцию для сброса таймера до начального состояния.
// ○Отрендерите кнопки управления таймером (Старт, Стоп, Сброс) и блок для отображения времени.

// 5.Стилизация компонентов
// ○Примените стилизацию к компоненту Timer для улучшения визуального вида.
// 5.Тестирование функциональности
// ○Убедитесь, что таймер правильно начинает, останавливается и сбрасывается.
// ○Проверьте, что интерфейс является отзывчивым и корректно отображает изменение времени.
// Проверьте, что стили корректно применяются и элементы приложения не наслаиваются друг на друга.

import { useEffect, useState } from "react";
import style from "./Timer.module.css";

function Timer() {
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setTime((time) => time + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const start = () => {
    setIsActive(true);
  };

  const stop = () => {
    setIsActive(false);
  };

  const reset = () => {
    setIsActive(false);
    setTime(0);
  };

  return (
    <div className={style.timer_container}>
      <div className={style.timer_wrapper_container}>
        <div className={style.timer_current_time}>
          <p>{time}</p>
        </div>
        <div className={style.timer_btns}>
          <button className={style.timer_btn} onClick={start}>
            Start
          </button>{" "}
          <button className={style.timer_btn} onClick={stop}>
            Stop
          </button>{" "}
          <button className={style.timer_btn} onClick={reset}>
            {" "}
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}


export default Timer;
