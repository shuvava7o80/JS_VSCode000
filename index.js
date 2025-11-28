function createNavButtons() {
    const nav = document.getElementById('taskNav');


    for (let i = 1; i <= 12; i++) {

        const btn = document.createElement('button');

        btn.className = 'task-btn';

        btn.textContent = `Задание ${i}`;

        btn.onclick = () => showTask(i);

        nav.appendChild(btn);

        btn.className = 'task-btn';
    }
    showTask(1);
}
//Показывает одно задание, скрывая остальные!!!!!!!!!!!!!!!!!
function showTask(taskNumber) {
    const allTasks = document.querySelectorAll('.task');
    allTasks.forEach(task => {
        // 
        task.classList.remove('task-active');
    });
    const currentTask = document.getElementById(`task${taskNumber}`);
    if (currentTask) {
    // currentTask.classList.add('active');
    currentTask.classList.add('task-active');
    }
}

// // СТАТИЧЕСКАЯ ВИЗИТКА ЗАДАНИЕ 1!!!!!!!!!!!

document.getElementById('showContactBtn').addEventListener('click', () => {
   document.getElementById('contact').classList.remove('hidden');
})

// //Для кликера ЗАДАНИЕ 2!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

let clickCount = 0

document.getElementById('clickBtn').addEventListener('click', () =>{
    clickCount++
document.getElementById('counter').textContent = clickCount
});

document.getElementById('resetBtn').addEventListener('click', () =>{
    clickCount = 0;
document.getElementById('counter').textContent = clickCount
});
//ЦИТАТЫ ЗАДАНИЕ 3!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
const quotes = [
    'Люди, ненавидящие правду, ненавидят также и людей, имеющих смелость высказывать ее - Франсуа Фенелон',
    'Чем бессмысленней жизнь, тем непереносимее мысль о смерти - Жан-Поль Сартр',
    'Мир — мыльный пузырь, а жизнь человеческая меньше пяди - Фрэнсис Бэкон'
];

document.getElementById('newQuoteBtn').addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];
    document.getElementById('quote').textContent = randomQuote;
})



//ЗАДАНИЕ 4!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

document.getElementById('addTaskBtn').addEventListener('click', () => {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();

    if (text){
        const li = document.createElement('li');
        li.textContent = 'text';
        // const delBtn = document.createElement('button');
        // delBtn.textContent = 'Удалить';
        // delBtn.style.marginLeft = '10px';
        // delBtn.style.background = 'black';

        // delBtn.onclick = () => li.remove();

        // li.appendChild(delBtn);

        document.getElementById('taskList').appendChild(li);
        input.value = '';
    }
});

//ЗАДАНИЕ 5!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

document.getElementById('addTaskBtn5').addEventListener('click', () => {
    const input = document.getElementById('taskInput5');
    const text = input.value.trim();

    if (text){
        const li = document.createElement('li');
        li.textContent = text + ' ';
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Удалить';
        delBtn.style.marginLeft = '10px';
        delBtn.style.background = '#e743c3';
        delBtn.onclick = () => li.remove();
        li.appendChild(delBtn);
        document.getElementById('taskList').appendChild(li);
        input.value = '';
    }
});

// ЗАДАНИЕ 6!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

document.getElementById('calcBtn').addEventListener('click', () => {
    const a = parseFloat(document.getElementById('num1').value);
    const b = parseFloat(document.getElementById('num2').value);
    const op = document.getElementById('operator').value;

    let result;
    if (isNaN(a) || isNaN(b)) {
        document.getElementById('calcResult').textContent = 'Введи числа!';
        return;
    }

    switch (op) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '*': result = a * b; break;
        case '/':
            if (b !==0) {
                result = a / b;
            } else {
                result = 'ERROR NO / 0!'
            }
            break;
            }
    
    document.getElementById('calcResult').textContent = `Результат: ${result}`;

})

//!!!!!!!!!!ЗАДАНИЕ 7: ИЗОБРАЖЕНИЯ!!!!!!!!!!!!!!!!!

const images = [
    {url: 'https://avatars.mds.yandex.net/i?id=fb186620708e69f605a5be34cbcc986abe2a0673-5232412-images-thumbs&n=13', title: "ONE"},
    {url: 'https://avatars.mds.yandex.net/i?id=89b473559f1dd548b3f3b6c764c5714cf69e6619-9311909-images-thumbs&n=13', title: "TWO"},
    {url: 'https://avatars.mds.yandex.net/i?id=de399d9748cd2d492b301776ad6b75f52fb3d310cf4d98e9-12325594-images-thumbs&n=13', title: "THREE"}
];

const thumbnailsContainer = document.getElementById('thumbnails');
images.forEach(img => {
    const thumb = document.createElement('img');
    thumb.src = img.url;
    thumb.className = 'thumbnail';
    thumb.onclick = () => {
        document.getElementById('mainImg').src = img.url;
        document.getElementById('imgTitle').textContent = img.title;

    };
    thumbnailsContainer.appendChild(thumb);

});

//!!!!!!!ЗАДАНИЕ 8: ТАЙМЕР!!!!!!!!!!!!!!!!!!!!!!!!!!!
let timerInterval = null;

document.getElementById('startTimerBtn').addEventListener('click', () => {
    clearInterval(timerInterval);
    let seconds = parseInt(document.getElementById('timerSec').value);
    if (isNaN(seconds) || seconds <= 0) {
        document.getElementById('timerDisplay').textContent = 'Введи секунды';
        return;
    };
    

    timerInterval = setInterval(() => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;

        const displayText = `${mins.toString().padStart(2,'0')}:${secs.toString().padStart(2, '0')}`;
        document.getElementById('timerDisplay').textContent = displayText;

        if (seconds <=0) {
            clearInterval(timerInterval);
            document.getElementById('timerDisplay').textContent = 'Время всё!';
        }
        seconds--;
    }, 1000);
});

//!!!!!!!!!!!!ЗАДАНИЕ 9: ПОИСК ПО СПИСКУ !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

document.getElementById('searchInput').addEventListener('input', () => {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const items = document.querySelectorAll('#nameList li');
    items.forEach(item => {
        const itemText = item.textContent.toLowerCase();
        if (itemText.includes(query)) {
            item.style.display = 'list-item';
        } else {
            item.style.display = 'none';
        }
    })
})

//!!!!!!!!!!!!!!ЗАДАНИЕ 10: ВИКТОРИНА!!!!!!!!!!!!!!!!!!!!!!!

document.getElementById('quizForm').addEventListener('submit',(e) => {
    e.preventDefault();
    const q1 = document.querySelector('input[name="q1"]:checked')?.value;
    const q2 = document.querySelector('input[name="q2"]:checked')?.value;
    let score = 0;
    let result = '';
    if (q1 === 'Париж') {
        score++
        result += 'Вопрос 1: правильно<br>';
    } else {
        result += 'Вопрос 1: НЕТ! (Правильно: Париж)<br>';
    }

    if (q2 === '4') {
        score++
        result += 'Вопрос 2: правильно<br>';
    } else {
        result += 'Вопрос 2: НЕТ! (Правильно: 4)<br>';
    }

    document.getElementById('quizResult').innerHTML =
    `<p>Правильных: ${score} из 2-х </p><div>${result}</div>`
})

//11111111111111111111ЗАДАНИЕ 11: PROGRESS-BAR!!!!!!!!!!!!!!!!!!!!!!!!

document.getElementById('startProgressBtn').addEventListener('click',() => {
    const bar = document.getElementById('progressBar');
    const text = document.getElementById('progressText');

    let width = 0;
//Запуск таймераЭ каждые 60 млсек + прогресс
    const interval = setInterval(() =>{
        // прогресс 100% = стоп
        if (width >= 100){
            clearInterval(interval);
            return;
        }
//+ ширина на 2% (50 шагов х 2% = 100%)
        width +=2;
        bar.style.width = width + '%';
        text.textContent = width + '%';
    }, 60);
});

//121212121212121212ЗАДАНИЕ 12: Угадай число 12121212121212

function startNewGame() {
    secretNumber = Math.floor(Math.random()*100)+1;
    attemps = 0;

    document.getElementById('attempts').textContent = '0';
    document.getElementById('guessInput').value = '';
    document.getElementById('guessHint').textContent = '';
    document.getElementById('newGameBtn').classList.add('hidden'); //скрываем кнопку 'новая игра'
    document.getElementById('guessBtn').disabled = false; //выключаем кнопку 'проверить'

    document.getElementById('guessBtn').addEventListener('click', () => {
        const guess = parseInt(document.getElementById('guessInput').value);
        const hint = document.getElementById('guessHint');

        if(isNaN(guess) || guess <1 || guess >100) {
            hint.textContent = 'Введи число от 1 до 100';
            return;
        }

        attemps++;
        document.getElementById('attempts').textContent = attemps;
        if (guess === secretNumber) {
            hint.textContent = 'Win!!!';
            document.getElementById('newGameBtn').classList.remove('hidden');
            document.getElementById('guessBtn').disabled = true;
        }else if (guess < secretNumber) {
            hint.textContent = 'Больше';
        }else {
            j=hint.textContent = 'Меньше';
        }
        

    })
};

startNewGame();
createNavButtons();
