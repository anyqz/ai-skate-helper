const askBtn = document.getElementById('askBtn');
const resultBox = document.getElementById('resultBox');
const aiResponse = document.getElementById('aiResponse');

// Твой ключ от Pollinations
const KEY_PART_1 = 'sk_8zZtlXykZ4f1FA6e';
const KEY_PART_2 = 'g0OmzZ5N4XZXYmXc';
const API_KEY = KEY_PART_1 + KEY_PART_2;

// Точный адрес API с поддоменом gen.
const API_URL = 'https://' + 'gen.' + 'pollinations.ai' + '/v1/chat/completions';

askBtn.addEventListener('click', async () => {
    const level = document.getElementById('level').value;
    const style = document.getElementById('style').value;
    const shoeSize = document.getElementById('shoeSize').value.trim();
    const height = document.getElementById('height').value.trim();
    const weight = document.getElementById('weight').value.trim();
    const budget = document.getElementById('budget').value.trim();
    const extraNotes = document.getElementById('extraNotes').value.trim();

    if (!shoeSize && !height && !weight && !budget && !extraNotes) {
        alert('Заполни хотя бы пару параметров (например, размер ноги и бюджет)!');
        return;
    }

    // Собираем красивый запрос из всех выбранных строчек
    const prompt = `Подбери скейт-сетап по параметрам:
- Уровень: ${level}
- Стиль катания: ${style}
- Размер ноги: ${shoeSize ? shoeSize + ' RU' : 'не указан'}
- Рост: ${height ? height + ' см' : 'не указан'}
- Вес: ${weight ? weight + ' кг' : 'не указан'}
- Бюджет: ${budget ? budget + ' рублей' : 'не ограничен'}
- Пожелания: ${extraNotes || 'нет'}`;

    askBtn.disabled = true;
    askBtn.textContent = 'Нейросеть думает...';
    resultBox.classList.remove('hidden');
    aiResponse.textContent = 'Подбираю комплектующие под твои параметры...';

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: 'openai',
                messages: [
                    {
                        role: 'system',
                        content: 'Ты опытный консультант скейтшопа. Помогай пользователю подобрать ширину деки (в дюймах), ширину и высоту подвесок, диаметр и жесткость колес, подшипники и шкурку под его параметры и бюджет. Отвечай кратко, по делу, структурированным списком на русском языке.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ]
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || `Ошибка сервера (${response.status})`);
        }

        aiResponse.textContent = data.choices[0].message.content;

    } catch (error) {
        aiResponse.textContent = 'Ошибка: ' + error.message;
    } finally {
        askBtn.disabled = false;
        askBtn.textContent = 'Подобрать сетап';
    }
});