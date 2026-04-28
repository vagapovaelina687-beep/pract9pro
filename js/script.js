// Живой редактор кода (страница editor.html)
document.addEventListener('DOMContentLoaded', function() {
    const runBtn = document.getElementById('runBtn');
    const resetBtn = document.getElementById('resetBtn');
    const codeEditor = document.getElementById('codeEditor');
    const previewFrame = document.getElementById('previewFrame');
    
    // Начальный пример (уже в textarea)
    const defaultCode = codeEditor ? codeEditor.value : '';
    
    // Функция обновления iframe
    function updatePreview() {
        if (!previewFrame || !codeEditor) return;
        const code = codeEditor.value;
        const iframeDoc = previewFrame.contentDocument || previewFrame.contentWindow.document;
        iframeDoc.open();
        iframeDoc.write(code);
        iframeDoc.close();
    }
    
    // Запуск по кнопке
    if (runBtn) {
        runBtn.addEventListener('click', updatePreview);
    }
    
    // Сброс к исходному примеру
    if (resetBtn && codeEditor) {
        resetBtn.addEventListener('click', function() {
            codeEditor.value = defaultCode;
            updatePreview();
        });
    }
    
    // Загрузка примеров из карточек
    const exampleMap = {
        example1: `<!DOCTYPE html>
<html>
<head><style>body{font-family:sans-serif;padding:1rem;}</style></head>
<body>
<table border="1" style="border-collapse:collapse; width:100%;">
  <tr><th>Имя</th><th>Возраст</th></tr>
  <tr><td>Анна</td><td>16</td></tr>
</table>
</body>
</html>`,
        example2: `<!DOCTYPE html>
<html>
<head><style>body{font-family:sans-serif;padding:1rem;background:#f0f8ff;} input,button{margin:0.5rem;}</style></head>
<body>
<form>
  <input type="text" placeholder="Ваше имя">
  <button>Отправить</button>
</form>
</body>
</html>`,
        example3: `<!DOCTYPE html>
<html>
<head><style>body{font-family:sans-serif;padding:1rem;background:#eef5ff;}</style></head>
<body>
<div style="border:2px solid #00b4d8; padding:1rem; border-radius:16px; background:white;">
  <h3>Карточка товара</h3>
  <p>Цена: 999 ₽</p>
</div>
</body>
</html>`
    };
    
    const loadButtons = document.querySelectorAll('.load-example');
    loadButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const exampleKey = this.getAttribute('data-example');
            if (codeEditor && exampleMap[exampleKey]) {
                codeEditor.value = exampleMap[exampleKey];
                updatePreview();
            }
        });
    });
    
    // Если страница редактора, показываем предпросмотр при загрузке
    if (previewFrame && codeEditor) {
        updatePreview();
    }
    
    // Подсветка активного пункта меню (для всех страниц)
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPath || (currentPath === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        } else if (currentPath === 'index.html' && linkHref === 'index.html') {
            link.classList.add('active');
        } else if (currentPath === 'lessons.html' && linkHref === 'lessons.html') {
            link.classList.add('active');
        } else if (currentPath === 'editor.html' && linkHref === 'editor.html') {
            link.classList.add('active');
        }
    });
});