# AntiCensor Add-ons — карточка Marketplace

Служебный репозиторий для [Spicetify Marketplace](https://github.com/spicetify/marketplace). Здесь хранится манифест единой карточки **AntiCensor**. Код, база, установщик и документация находятся в основном репозитории:

**https://github.com/Kochan29k/spotify-anticensor-addons**

Все функции объединены в одном расширении AntiCensor: замена треков, настраиваемая подсветка, управление громкостью, RMS-поправка от -12 до +12 dB и кнопки `Ex`/`EXPLT`. Неоднозначные варианты попадают в очередь ручной проверки; её можно экспортировать вместе с диагностикой. Цвет подсветки выбирается в настройках и не обязательно красный. Отдельные Badges и Volume больше не публикуются как самостоятельные карточки.

## Платформы проекта

- **Windows и macOS — доступно:** эта карточка Spicetify для Spotify Desktop. На macOS установите её через Marketplace → Extensions.
- **iOS — доступно отдельно:** нативный проект [EeveeAntiCensor](https://github.com/Roylax1337/EeveeAntiCensor), автор и разработчик — **Roylax1337**. Он использует каталог AntiCensor Add-ons, но распространяется отдельно и не является Spicetify-расширением.
- **Android и браузер — в планах:** исследование интеграции с совместимыми плеерами и веб-клиентами; реализации пока нет.

Это одна общая карточка экосистемы AntiCensor, а не обещание, что файл Spicetify устанавливается на iOS, Android или в браузер.

[Последний выпуск](https://github.com/Kochan29k/spotify-anticensor-addons/releases/latest) · [Все скриншоты](https://github.com/Kochan29k/spotify-anticensor-addons#скриншоты)

## Обновление карточки

Источником служит [manifest.json основного проекта](https://github.com/Kochan29k/spotify-anticensor-addons/blob/main/manifest.json). Изменяйте описание и относительные пути там. Файл manifest.json в этом репозитории формируется командой `node sync.mjs` (Node.js 22+). Скрипт проверяет доступность PNG, инструкции и кода перед записью и сохраняет прямые ссылки на main. Код расширения не копируется.

[GitHub Actions](https://github.com/Kochan29k/spotify-anticensor-marketplace/actions/workflows/sync.yml) запускает проверку каждый час на 23-й минуте UTC. Для внеплановой проверки выберите Run workflow. При ошибке старая карточка остаётся на месте. При совпадении данных коммит не создаётся. После долгого отсутствия активности проверьте, включено ли расписание. Обновление может появиться в клиенте с задержкой из-за кеша.

## Связь и новости

- Личная связь, вопросы и сообщения об ошибках: https://t.me/Kochan29k
- Новости проекта и баг-репорты: https://t.me/memes_kochana
- Issues: https://github.com/Kochan29k/spotify-anticensor-addons/issues

Автор iOS-проекта EeveeAntiCensor — [Roylax1337](https://github.com/Roylax1337); его вклад — отдельная нативная реализация для iOS, не код Spicetify-расширения.

Основной проект — форк [vvertax/AntiCensor](https://github.com/vvertax/AntiCensor). Лицензия MIT, кредиты — в [NOTICE](https://github.com/Kochan29k/spotify-anticensor-addons/blob/main/NOTICE.md).
