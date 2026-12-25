// Данные меню (полный список)
const menuData = {
    hot: [
        { name: 'Бешбармак', weight: '300 г', price: '630 ₽', desc: 'Национальное киргизское и казахское блюдо из говядины и казы, теста и наваристого бульона' },
        { name: 'Гуляш с гарниром', weight: '300 г', price: '480 ₽', desc: 'Нежные куски говядины, сладкий перец, лук и ассорти из гарниров: рис, греча, пюре (картошка, молоко), макароны' },
        { name: 'Джиз-быз из баранины', weight: '250 г', price: '810 ₽', desc: '' },
        { name: 'Джиз-быз из говядины', weight: '300 г', price: '800 ₽', desc: '' },
        { name: 'Долма', weight: '200 г', price: '600 ₽', desc: 'Мини-голубцы из говядины с рисом в виноградных листьях' },
        { name: 'Казан-кебаб из баранины', weight: '400 г', price: '840 ₽', desc: '' },
        { name: 'Казан-кебаб из говядины', weight: '400 г', price: '820 ₽', desc: '' },
        { name: 'Курица с грибами', weight: '300 г', price: '600 ₽', desc: 'Куриное филе, обжаренные шампиньоны, сливочный соус' },
        { name: 'Курутоб', weight: '400 г', price: '680 ₽', desc: '' },
        { name: 'Курутоб с мясом', weight: '400 г', price: '700 ₽', desc: 'Слоеная лепешка - фатир, говядина, помидоры, огурцы, лук, сладкий перец, чёрный-красный перец, загирное масло' },
        { name: 'Лагман жареный', weight: '250 г', price: '610 ₽', desc: '' },
        { name: 'Манты жареные из говядины', weight: '300 г', price: '590 ₽', desc: 'Традиционные таджикские манты, с начинкой из рубленой говядины, лука и восточных специй в количестве (5 шт.)' },
        { name: 'Манты из говядины', weight: '300 г', price: '550 ₽', desc: 'Традиционные таджикские манты, приготовленные на пару, с начинкой из рубленой говядины, лука и восточных специй (5 шт.)' },
        { name: 'Манты с тыквой', weight: '300 г', price: '480 ₽', desc: 'Традиционные таджикские манты, приготовленные на пару, с начинкой из тыквы, лука и восточных специй (5 шт.)' },
        { name: 'Плов самаркандский', weight: '450 г', price: '500 ₽', desc: '' },
        { name: 'Хашлама', weight: '450 г', price: '570 ₽', desc: '' }
    ],
    soups: [
        { name: 'Борщ', weight: '400 г', price: '390 ₽', desc: 'Лёгкий суп из нежного филе с отварным рисом, с добавлением сладкого перца, морковки, картофеля и свежей зелени.' },
        { name: 'Крем-суп из чечевицы', weight: '400 г', price: '350 ₽', desc: '' },
        { name: 'Куриный суп с лапшой', weight: '300 г', price: '430 ₽', desc: '' },
        { name: 'Лагман по-уйгурски', weight: '350 г', price:500, desc: 'Ароматный уйгурский суп из говядины с овощами и домашней лапшой собственного приготовления' },
        { name: 'Мастава', weight: '400 г', price: '440 ₽', desc: 'Лёгкий суп из нежного филе с отварным рисом, с добавлением сладкого перца, морковки, картофеля и свежей зелени' },
        { name: 'Суп-Пити', weight: '400 г', price: '580 ₽', desc: '' },
        { name: 'Чучвара-шурпа с пельменями', weight: '400 г', price: '490 ₽', desc: '' },
        { name: 'Шурпа из говядины', weight: '400 г', price: '440 ₽', desc: 'Традиционный суп из говядины, сладкого перца, картофеля, нута, моркови и репчатого лука' },
        { name: 'Шурпа с бараниной', weight: '400 г', price: '450 ₽', desc: 'Традиционный суп из баранины, сладкого перца, картофеля, нута, моркови и репчатого лука' }
    ],
    grill: [
        { name: 'Баранья корейка', weight: '300 г', price: '1000 ₽', desc: '' },
        { name: 'Люля-кебаб из говядины и баранины', weight: '200 г', price: '530 ₽', desc: '' },
        { name: 'Шашлык из говядины', weight: '200 г', price: '580 ₽', desc: '' },
        { name: 'Шашлык из куриных крылышек', weight: '200 г', price: '500 ₽', desc: '' },
        { name: 'Шашлык из куриных ножек', weight: '200 г', price: '510 ₽', desc: '' },
        { name: 'Шашлык из мякоти баранины', weight: '200 г', price: '610 ₽', desc: '' }
    ],
    salads: [
        { name: 'Греческий салат', weight: '200 г', price: '460 ₽', desc: 'Блюдо из помидоров, сладкого перца, огурцов, феты, шалота и маслин, заправленное оливковым маслом с солью, чёрным перцем,...' },
        { name: 'Казы', weight: '150 г', price: '490 ₽', desc: 'Колбаски из конины' },
        { name: 'Овощное ассорти', weight: '180 г', price: '550 ₽', desc: '' },
        { name: 'Рукола с креветками', weight: '190 г', price: '610 ₽', desc: 'Обжаренные креветки, рукола и фирменный соус' },
        { name: 'Салат Витаминный', weight: '200 г', price: '250 ₽', desc: '' },
        { name: 'Салат Оливье', weight: '200 г', price: '500 ₽', desc: '' },
        { name: 'Салат Цезарь с курицей', weight: '210 г', price: '600 ₽', desc: '' },
        { name: 'Салат Чабан', weight: '200 г', price: '300 ₽', desc: '' },
        { name: 'Салат Чайханский', weight: '185 г', price: '410 ₽', desc: '' },
        { name: 'Салат Шакароб', weight: '200 г', price: '210 ₽', desc: '' },
        { name: 'Хрустящие баклажаны', weight: '175 г', price: '450 ₽', desc: '' },
        { name: 'Цезарь с креветкой', weight: '200 г', price: '630 ₽', desc: '' }
    ],
    snacks: [
        { name: 'Лепёшка тандырная', weight: '50 г', price: '120 ₽', desc: '' },
        { name: 'Наггетсы', weight: '100 г', price: '300 ₽', desc: '' },
        { name: 'Самса из говядины', weight: '150 г', price: '200 ₽', desc: '' }
    ],
    drinks: [
        { name: 'Rc-cola', weight: '2 л', price: '390 ₽', desc: '' },
        { name: 'Rc-cola', weight: '1 л', price: '318 ₽', desc: '' },
        { name: 'Rc-cola', weight: '500 мл', price: '230 ₽', desc: '' },
        { name: 'Лимонад Святой грааль дюшес', weight: '500 мл', price: '200 ₽', desc: '' },
        { name: 'Лимонад святой грааль тархун', weight: '500 мл', price: '200 ₽', desc: '' }
    ],
    shawarma: [
        { name: 'Шаурма куриная открытая', weight: '200 г', price: '700 ₽', desc: '' }
    ]
};

// Отрисовка меню
function renderMenu(category) {
    const list = document.getElementById('menu-list');
    if (!list) return;

    const items = menuData[category] || [];
    list.innerHTML = items.map(item => `
        <div class="menu-item">
            <div class="menu-item-info">
                <h3>${item.name}</h3>
                <p class="menu-item-weight">${item.weight}</p>
                ${item.desc ? `<p class="menu-item-desc">${item.desc}</p>` : ''}
            </div>
            <div class="menu-item-price">${item.price}</div>
        </div>
    `).join('');
}

// Вкладки
document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderMenu(tab.dataset.category);
        });
    });

    renderMenu('hot');
});
// Лайтбокс для галереи
document.addEventListener('DOMContentLoaded', () => {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const galleryImages = document.querySelectorAll('.gallery-grid img');

    if (!lightbox || !lightboxImg) return;

    galleryImages.forEach(img => {
        img.addEventListener('click', () => {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightbox.classList.add('active');
        });
    });

    lightbox.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });
});
// Кнопка "Наверх"
document.addEventListener('DOMContentLoaded', () => {
    const scrollBtn = document.getElementById('scroll-top');
    if (!scrollBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
// Плавное появление блоков при прокрутке
document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    reveals.forEach(el => observer.observe(el));
});
// Тень у шапки при прокрутке
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});