import { TranslationKey } from "./keys";

export const uk: Record<TranslationKey, string> = {
  [TranslationKey.AUTH_LOGIN]: "Увійти",
  [TranslationKey.AUTH_SIGNUP]: "Зареєструватися",
  [TranslationKey.AUTH_BACK]: "Назад",
  [TranslationKey.AUTH_EMAIL]: "Електронна пошта",
  [TranslationKey.AUTH_PASSWORD]: "Пароль",
  [TranslationKey.AUTH_EMAIL_PLACEHOLDER]: "olena.shevchenko@example.com",
  [TranslationKey.AUTH_FORGOT_PASSWORD]: "Забули пароль?",
  [TranslationKey.AUTH_NO_ACCOUNT]: "Немає акаунту?",
  [TranslationKey.AUTH_LOGIN_WITH_GOOGLE]: "Увійти за допомогою Google",
  [TranslationKey.AUTH_SIGNUP_WITH_GOOGLE]:
    "Зареєструватися за допомогою Google",
  [TranslationKey.AUTH_NAME]: "Ім'я",
  [TranslationKey.AUTH_NAME_PLACEHOLDER]: "Олена Шевченко",
  [TranslationKey.AUTH_ALREADY_HAVE_ACCOUNT]: "Вже маєте акаунт?",
  [TranslationKey.AUTH_EMAIL_VERIFICATION_TITLE]: "Підтвердження пошти",
  [TranslationKey.AUTH_CODE]: "Код",
  [TranslationKey.AUTH_VERIFY]: "Підтвердити",
  [TranslationKey.AUTH_DIDNT_RECEIVE_CODE]: "Не отримали код?",
  [TranslationKey.AUTH_RESEND]: "Надіслати знову",
  [TranslationKey.AUTH_RESEND_AVAILABLE_IN]:
    "Повторне надсилання доступне через",
  [TranslationKey.AUTH_SECONDS]: "секунд",
  [TranslationKey.DASHBOARD_LOGIN_PROMPT]: "Увійдіть",
  [TranslationKey.DASHBOARD_OR]: "або",
  [TranslationKey.DASHBOARD_SIGNUP_PROMPT]: "зареєструйтеся",
  [TranslationKey.DASHBOARD_INFO_TEXT]:
    ", щоб переглядати статистику своїх списків IMDb та отримати доступ до ШІ-чату.",
  [TranslationKey.DASHBOARD_HOW_IT_WORKS]: "Як це працює",
  [TranslationKey.DASHBOARD_HOW_IT_WORKS_DESC]:
    "Перетворіть ваші списки IMDb на інсайти та персоналізовані рекомендації.",
  [TranslationKey.DASHBOARD_STEP_1_TITLE]: "Експортуйте ваш список IMDb",
  [TranslationKey.DASHBOARD_STEP_1_DESC]:
    "Завантажте ваш список IMDb як CSV-файл (рекомендується завантажувати оцінені фільми для кращих результатів).",
  [TranslationKey.DASHBOARD_STEP_2_TITLE]: "Завантажте ваш список",
  [TranslationKey.DASHBOARD_STEP_2_DESC]:
    "Завантажте ваш CSV-файл тут, щоб створити персональний кінопрофіль. Ви можете завантажити декілька списків (список бажаного, оцінені або власні списки).",
  [TranslationKey.DASHBOARD_STEP_3_TITLE]: "Досліджуйте вашу статистику",
  [TranslationKey.DASHBOARD_STEP_3_DESC]:
    "Дізнайтеся про ваші вподобання через статистику та інсайти.",
  [TranslationKey.DASHBOARD_STEP_4_TITLE]: "Отримуйте ШІ-рекомендації",
  [TranslationKey.DASHBOARD_STEP_4_DESC]:
    "Спілкуйтеся з ШІ, щоб отримувати персоналізовані рекомендації фільмів та серіалів на основі ваших списків.",
  [TranslationKey.NOT_FOUND_PAGE_TITLE]: "Сторінку не знайдено",
  [TranslationKey.NOT_FOUND_GO_HOME]: "На головну",
  [TranslationKey.NOT_FOUND_DESC_1]:
    "Ой! Здається, ця сторінка пішла у відпустку.",
  [TranslationKey.NOT_FOUND_DESC_2]:
    "Цю сторінку, мабуть, викрали інопланетяни.",
  [TranslationKey.NOT_FOUND_DESC_3]:
    "Схоже, ця сторінка загубилася в далекій-далекій галактиці.",
  [TranslationKey.NOT_FOUND_DESC_4]:
    "Здається, Танос стер цю сторінку з буття.",
  [TranslationKey.NOT_FOUND_DESC_5]:
    "Сторінка переховується... мабуть, у Зворотному світі.",
  [TranslationKey.NOT_FOUND_DESC_6]:
    "Ця сторінка, напевно, поїхала на Гоґвортс-експресі кудись в інше місце.",
  [TranslationKey.NOT_FOUND_DESC_7]: "Ви потрапили на видалену сцену.",
  [TranslationKey.NOT_FOUND_DESC_8]:
    "Ця сторінка зараз на зйомках свого сиквелу.",
  [TranslationKey.NOT_FOUND_DESC_9]:
    "Х'юстон, у нас проблема. Ця сторінка не існує.",
  [TranslationKey.CREATE_LIST_TITLE]: "Створити список",
  [TranslationKey.CREATE_LIST_NAME]: "Назва",
  [TranslationKey.CREATE_LIST_NAME_PLACEHOLDER]: "Мої улюблені фільми",
  [TranslationKey.CREATE_LIST_UPLOAD_LABEL]: "Завантажити список з IMDB",
  [TranslationKey.CREATE_LIST_SUBMIT]: "Створити",
  [TranslationKey.CREATE_LIST_PROCESSING_DATA]:
    "Обробка даних вашого списку...",
  [TranslationKey.CREATE_LIST_TAKE_MINUTES]: "Це може зайняти кілька хвилин...",
  [TranslationKey.LOADING]: "Завантаження",
  [TranslationKey.FILE_UPLOADER_CANCELLED]: "Завантаження скасовано",
  [TranslationKey.FILE_UPLOADER_FAILED]: "Завантаження не вдалося",
  [TranslationKey.FILE_UPLOADER_INVALID_TYPE]: "Неправильний тип файлу",
  [TranslationKey.FILE_UPLOADER_DROP_HERE]: "Перетягніть файл сюди",
  [TranslationKey.FILE_UPLOADER_DRAG_DROP]: "Перетягніть файл сюди",
  [TranslationKey.FILE_UPLOADER_OR]: "або",
  [TranslationKey.FILE_UPLOADER_TO_BROWSE]: "щоб обрати",
  [TranslationKey.FILE_UPLOADER_CLICK_BROWSE]: "натисніть",
  [TranslationKey.FILE_UPLOADER_ONLY_TYPES]: "Дозволені лише файли {{types}}",
  [TranslationKey.EDIT_LIST_TITLE]: "Редагувати список",
  [TranslationKey.EDIT_LIST_SUBMIT]: "Зберегти",
  [TranslationKey.EDIT_LIST_FILE_HINT]:
    "Необов'язково. Список відповідатиме файлу: нові фільми додадуться, оцінки оновляться, а відсутні у файлі приберуться.",
  [TranslationKey.EDIT_LIST_LOAD_FAILED]: "Не вдалося завантажити список",
  [TranslationKey.DELETE_LIST_CONFIRM_TITLE]: "Видалити список",
  [TranslationKey.DELETE_LIST_CONFIRM_TEXT]:
    'Ви впевнені, що хочете видалити список "{{listName}}"?',
  [TranslationKey.DELETE_LIST_CONFIRM_SUBTEXT]:
    "Цю дію неможливо скасувати. Усі дані, пов'язані з цим списком, будуть остаточно видалені.",
  [TranslationKey.DELETE_LIST_CANCEL]: "Скасувати",
  [TranslationKey.DELETE_LIST_DELETE]: "Видалити список",
  [TranslationKey.DELETE_LIST_DELETING]: "Видалення...",
  [TranslationKey.MEDIA_DETAILS_NOT_FOUND]: "Медіа не знайдено",
  [TranslationKey.MEDIA_DETAILS_LOAD_FAILED]:
    "Ми не змогли завантажити деталі цього {{type}}. Плівка може бути відсутня або пошкоджена.",
  [TranslationKey.MEDIA_DETAILS_BACK]: "Назад",
  [TranslationKey.MEDIA_DETAILS_RELEASE_DATE]: "Дата виходу",
  [TranslationKey.MEDIA_DETAILS_RUNTIME]: "Тривалість",
  [TranslationKey.MEDIA_DETAILS_SEASONS]: "Кількість сезонів",
  [TranslationKey.MEDIA_DETAILS_EPISODES]: "Кількість серій",
  [TranslationKey.MEDIA_DETAILS_FIRST_AIR]: "Дата виходу першої серії",
  [TranslationKey.MEDIA_DETAILS_LAST_AIR]: "Дата виходу останньої серії",
  [TranslationKey.MEDIA_DETAILS_NEXT_AIR]: "Дата виходу наступної серії",
  [TranslationKey.MEDIA_DETAILS_VOTE_AVG]: "Середня оцінка",
  [TranslationKey.MEDIA_DETAILS_STATUS]: "Статус",
  [TranslationKey.MEDIA_DETAILS_COUNTRIES]: "Країни виробництва",
  [TranslationKey.MEDIA_DETAILS_COMPANIES]: "Компанії виробництва",
  [TranslationKey.MEDIA_DETAILS_OPEN_IMDB]: "Відкрити в IMDB",
  [TranslationKey.PERSON_NOT_FOUND]: "Особу не знайдено",
  [TranslationKey.PERSON_LOAD_FAILED]:
    "Ми не змогли завантажити деталі цієї особи. Плівка може бути відсутня або пошкоджена.",
  [TranslationKey.PERSON_BACK]: "Назад",
  [TranslationKey.PERSON_BIRTHDAY]: "День народження",
  [TranslationKey.PERSON_DEATHDAY]: "День смерті",
  [TranslationKey.PERSON_BIRTH_PLACE]: "Місце народження",
  [TranslationKey.PERSON_NO_INFO_TITLE]: "Додаткова інформація відсутня",
  [TranslationKey.PERSON_NO_INFO_DESC]:
    "TMDB не надає жодної додаткової інформації про цю особу.",
  [TranslationKey.PERSON_OPEN_IMDB]: "Відкрити в IMDB",
  [TranslationKey.PERSON_ANALYTICS_BACK]: "Назад",
  [TranslationKey.PERSON_ANALYTICS_SEARCH_PLACEHOLDER]: "Пошук...",
  [TranslationKey.PERSON_ANALYTICS_LOAD_FAILED]:
    "Не вдалося завантажити аналітику осіб",
  [TranslationKey.PERSON_ANALYTICS_EMPTY_TITLE]: "{{role}} не знайдено",
  [TranslationKey.PERSON_ANALYTICS_EMPTY_DESC]:
    "{{role}} не знайдено у вашому списку",
  [TranslationKey.PERSON_ROLE_DIRECTORS]: "Режисери",
  [TranslationKey.PERSON_ROLE_ACTORS]: "Актори",
  [TranslationKey.RESET_PASSWORD_EXIT]: "Вийти",
  [TranslationKey.RESET_PASSWORD_TITLE]: "Скидання пароля",
  [TranslationKey.RESET_PASSWORD_EMAIL_PROMPT]:
    "Введіть вашу електронну пошту, щоб скинути пароль",
  [TranslationKey.RESET_PASSWORD_EMAIL_LABEL]: "Електронна пошта",
  [TranslationKey.RESET_PASSWORD_SUBMIT]: "Скинути пароль",
  [TranslationKey.RESET_PASSWORD_OTP_PROMPT]:
    "Введіть код, надісланий на вашу електронну пошту",
  [TranslationKey.RESET_PASSWORD_OTP_LABEL]: "Код",
  [TranslationKey.RESET_PASSWORD_VERIFY]: "Підтвердити",
  [TranslationKey.RESET_PASSWORD_NEW_PROMPT]: "Введіть новий пароль",
  [TranslationKey.RESET_PASSWORD_CONFIRM_LABEL]: "Підтвердіть пароль",
  [TranslationKey.RESET_PASSWORD_SAVE]: "Зберегти",
  [TranslationKey.SEARCH_TITLE]: "Пошук",
  [TranslationKey.SEARCH_PLACEHOLDER]: "Пошук...",
  [TranslationKey.SEARCH_LOAD_FAILED_TITLE]:
    "Не вдалося завантажити результати пошуку",
  [TranslationKey.SEARCH_LOAD_FAILED_DESC]:
    "Ми не змогли отримати результати вашого пошуку. Будь ласка, спробуйте ще раз.",
  [TranslationKey.SEARCH_EMPTY_MATCH_TITLE]: "Збігів не знайдено",
  [TranslationKey.SEARCH_EMPTY_MATCH_DESC]:
    'Ми не змогли знайти жодного результату, що відповідає запиту "{{search}}". Спробуйте іншу назву.',
  [TranslationKey.SEARCH_EMPTY_TITLE]: "Шукайте фільми, серіали або людей",
  [TranslationKey.SEARCH_EMPTY_DESC]: "Почніть вводити текст для пошуку...",
  [TranslationKey.SEARCH_START_TYPING]: "Почніть вводити текст для пошуку...",
  [TranslationKey.AI_CHAT_TITLE]: "ШІ Чат",
  [TranslationKey.AI_CHAT_UPLOAD_PROMPT]:
    "Завантажте свій список IMDb, щоб отримувати персоналізовані рекомендації.",
  [TranslationKey.AI_CHAT_CLEAR_CONFIRM_TITLE]: "Очистити чат?",
  [TranslationKey.AI_CHAT_CLEAR_CONFIRM_DESC]:
    "Це назавжди видалить історію вашого чату.",
  [TranslationKey.AI_CHAT_CLEAR_CANCEL]: "Скасувати",
  [TranslationKey.AI_CHAT_CLEAR_CONFIRM]: "Очистити",
  [TranslationKey.AI_CHAT_CLEARING]: "Очищення...",
  [TranslationKey.AI_CHAT_INPUT_PLACEHOLDER]:
    "Запитай про рекомендації... (наприклад, 'Порекомендуй щось схоже на Початок')",
  [TranslationKey.AI_CHAT_INPUT_PLACEHOLDER_SHORT]:
    "Запитай про рекомендації...",
  [TranslationKey.AI_CHAT_INPUT_ARIA]: "Поле вводу повідомлення",
  [TranslationKey.AI_CHAT_SEND_ARIA]: "Надіслати повідомлення",
  [TranslationKey.AI_CHAT_NO_MESSAGES]: "Поки що немає повідомлень",
  [TranslationKey.AI_CHAT_TOO_MANY_REQUESTS]:
    "Забагато повідомлень. Зачекайте хвилину і спробуйте ще раз.",
  [TranslationKey.LISTS_TITLE]: "Списки",
  [TranslationKey.LISTS_CREATE_LIST]: "Створити список",
  [TranslationKey.LISTS_AI_LIMIT_INFO]:
    "ШІ-чат може обробляти лише 10 ваших останніх списків.",
  [TranslationKey.LISTS_SEARCH_PLACEHOLDER]: "Пошук списків за назвою...",
  [TranslationKey.LISTS_LOAD_FAILED_TITLE]: "Не вдалося завантажити списки",
  [TranslationKey.LISTS_LOAD_FAILED_DESC]:
    "Ми не змогли отримати ваші списки фільмів. Будь ласка, спробуйте ще раз.",
  [TranslationKey.LISTS_EMPTY_MATCH_TITLE]: "Збігів не знайдено",
  [TranslationKey.LISTS_EMPTY_MATCH_DESC]:
    'Ми не змогли знайти списки, що відповідають запиту "{{search}}". Спробуйте іншу назву.',
  [TranslationKey.LISTS_EMPTY_TITLE]: "Готові проаналізувати свою кіноісторію?",
  [TranslationKey.LISTS_EMPTY_DESC]:
    "Завантажте файл експорту IMDB, щоб створити список і відкрити детальну аналітику вашої колекції фільмів.",
  [TranslationKey.LISTS_VIEW_DETAILS]: "Переглянути деталі списку",
  [TranslationKey.LISTS_PROCESSING]: "Обробка...",
  [TranslationKey.LISTS_ERROR_TITLE]:
    "Під час обробки вашого списку виникла помилка.",
  [TranslationKey.LISTS_ERROR_RETRY]:
    "Будь ласка, створіть новий список з валідним списком IMDB.",
  [TranslationKey.LISTS_PARTIAL_IMPORT]:
    "Не всі дані імпортовано. Відредагуйте список і завантажте файл ще раз.",
  [TranslationKey.LIST_ANALYTICS_TITLE]: "Аналітика",
  [TranslationKey.COMMON_LOGOUT]: "Вийти",
  [TranslationKey.COMMON_PROFILE]: "Профіль",
  [TranslationKey.HEADER_TITLE]: "Кіноман",
  [TranslationKey.COMMON_UNKNOWN_ERROR]: "Виникла невідома помилка",
  [TranslationKey.COMMON_TRY_AGAIN]: "Спробувати знову",
  [TranslationKey.COMMON_PLEASE_TRY_LATER]: "Будь ласка, спробуйте пізніше",
  [TranslationKey.COMMON_SEARCH_PLACEHOLDER]: "Пошук...",
  [TranslationKey.COMMON_VIEW_ALL]: "Переглянути всі",
  [TranslationKey.COMMON_ALL]: "Всі",
  [TranslationKey.COMMON_GENRE]: "Жанр",
  [TranslationKey.COMMON_YEAR]: "Рік",
  [TranslationKey.COMMON_MEDIA_TYPE]: "Тип медіа",
  [TranslationKey.COMMON_SELECT_GENRE]: "Оберіть жанр",
  [TranslationKey.COMMON_SELECT_YEAR]: "Оберіть рік",
  [TranslationKey.COMMON_SELECT_MEDIA_TYPE]: "Оберіть тип медіа",
  [TranslationKey.COMMON_ALL_GENRES]: "Всі жанри",
  [TranslationKey.COMMON_ALL_YEARS]: "Всі роки",
  [TranslationKey.COMMON_ALL_TYPES]: "Всі типи",
  [TranslationKey.COMMON_MOVIE]: "Фільм",
  [TranslationKey.COMMON_TV_SHOW]: "Серіал",
  [TranslationKey.COMMON_DATA_NOT_FOUND]: "Даних не знайдено",
  [TranslationKey.COMMON_NO_MEDIA_FOUND]: "Медіа не знайдено у вашому списку",
  [TranslationKey.SIDEBAR_DASHBOARD]: "Дашборд",
  [TranslationKey.SIDEBAR_MY_LISTS]: "Мої списки",
  [TranslationKey.SIDEBAR_AI_CHAT]: "AI Чат",
  [TranslationKey.SIDEBAR_SEARCH]: "Пошук",
  [TranslationKey.SIDEBAR_MENU]: "Меню",
  [TranslationKey.USER_PROFILE_TITLE]: "Мій профіль",
  [TranslationKey.USER_PROFILE_EMAIL_LABEL]: "Email:",
  [TranslationKey.USER_PROFILE_NAME_LABEL]: "Ім'я",
  [TranslationKey.USER_PROFILE_NAME_PLACEHOLDER]: "Олександр Петренко",
  [TranslationKey.USER_PROFILE_RESET]: "Скинути",
  [TranslationKey.USER_PROFILE_SAVE]: "Зберегти",
  [TranslationKey.USER_PROFILE_DELETE_ACCOUNT]: "Видалити акаунт",
  [TranslationKey.USER_PROFILE_DELETE_CONFIRM_TITLE]: "Видалити акаунт",
  [TranslationKey.USER_PROFILE_DELETE_CONFIRM_TEXT]:
    "Ви впевнені, що хочете видалити свій акаунт?",
  [TranslationKey.USER_PROFILE_DELETE_CONFIRM_SUBTEXT]:
    "Цю дію неможливо скасувати. Ваш акаунт та всі пов'язані дані будуть видалені назавжди.",
  [TranslationKey.USER_PROFILE_DELETE_CANCEL]: "Скасувати",
  [TranslationKey.USER_PROFILE_DELETE_DELETING]: "Видалення...",
  [TranslationKey.USER_PROFILE_CHANGE_PASSWORD]: "Змінити пароль",
  [TranslationKey.USER_PROFILE_CHANGE_PASSWORD_TITLE]: "Зміна пароля",
  [TranslationKey.USER_PROFILE_CHANGE_PASSWORD_CONFIRM]: "Підтвердіть пароль",
  [TranslationKey.USER_PROFILE_CHANGE_PASSWORD_CANCEL]: "Скасувати",
  [TranslationKey.USER_PROFILE_CHANGE_PASSWORD_SAVING]: "Збереження...",
  [TranslationKey.USER_PROFILE_CHANGE_PASSWORD_SAVE]: "Зберегти",
  [TranslationKey.LIST_MEDIAS_TITLE]: "Список",
  [TranslationKey.LIST_UPCOMING_TITLE]: "Серіали з новими серіями",
  [TranslationKey.LIST_AMOUNT_TOTAL_ITEMS]: "Всього елементів",
  [TranslationKey.LIST_AMOUNT_MOVIES_RUNTIME]: "Загальний час фільмів",
  [TranslationKey.LIST_AMOUNT_TV_RUNTIME]: "Загальний час серіалів",
  [TranslationKey.LIST_AMOUNT_TV_RUNTIME_TOOLTIP]:
    "Приблизний час на основі середньої тривалості та кількості серій",
  [TranslationKey.LIST_AMOUNT_TOTAL_RUNTIME]: "Загальний час",
  [TranslationKey.LIST_MEDIA_TYPES_TITLE]: "Типи медіа",
  [TranslationKey.LIST_MEDIA_TYPES_LOAD_FAILED]:
    "Не вдалося завантажити аналітику типів медіа",
  [TranslationKey.LIST_MEDIA_TYPES_EMPTY_TITLE]: "Типів медіа не знайдено",
  [TranslationKey.LIST_MEDIA_TYPES_EMPTY_DESC]:
    "У вашому списку не знайдено типів медіа",
  [TranslationKey.LIST_RATING_TITLE]: "Розподіл рейтингів",
  [TranslationKey.LIST_RATING_LOAD_FAILED]:
    "Не вдалося завантажити аналітику рейтингів",
  [TranslationKey.LIST_YEARS_TITLE]: "Розподіл за роками",
  [TranslationKey.LIST_YEARS_LOAD_FAILED]:
    "Не вдалося завантажити аналітику за роками",
  [TranslationKey.LIST_GENRES_TITLE]: "Жанри",
  [TranslationKey.LIST_GENRES_LOAD_FAILED]:
    "Не вдалося завантажити аналітику жанрів",
  [TranslationKey.LIST_GENRES_EMPTY_TITLE]: "Жанрів не знайдено",
  [TranslationKey.LIST_GENRES_EMPTY_DESC]: "У вашому списку не знайдено жанрів",
  [TranslationKey.LIST_COMPANIES_TITLE]: "Студії виробництва",
  [TranslationKey.LIST_COMPANIES_LOAD_FAILED]:
    "Не вдалося завантажити аналітику студій",
  [TranslationKey.LIST_COMPANIES_EMPTY_TITLE]: "Студій не знайдено",
  [TranslationKey.LIST_COMPANIES_EMPTY_DESC]:
    "У вашому списку не знайдено студій",
  [TranslationKey.LIST_COUNTRIES_TITLE]: "Країни виробництва",
  [TranslationKey.LIST_COUNTRIES_LOAD_FAILED]:
    "Не вдалося завантажити аналітику країн",
  [TranslationKey.LIST_COUNTRIES_EMPTY_TITLE]: "Країн не знайдено",
  [TranslationKey.LIST_COUNTRIES_EMPTY_DESC]:
    "У вашому списку не знайдено країн",
  [TranslationKey.LIST_PERSONS_LOAD_FAILED]:
    "Не вдалося завантажити аналітику осіб",
  [TranslationKey.LIST_PERSONS_EMPTY_TITLE]: "{{role}} не знайдено",
  [TranslationKey.LIST_PERSONS_EMPTY_DESC]:
    "{{role}} не знайдено у вашому списку",
  [TranslationKey.VALIDATION_REQUIRED]: "Поле обов'язкове",
  [TranslationKey.VALIDATION_EMAIL_INVALID]: "Невірний формат email",
  [TranslationKey.VALIDATION_PASSWORD_MIN]:
    "Пароль повинен містити щонайменше 8 символів",
  [TranslationKey.VALIDATION_PASSWORD_STRENGTH]:
    "Пароль повинен містити хоча б одну маленьку літеру, одну велику літеру, одну цифру та один спеціальний символ",
  [TranslationKey.VALIDATION_PASSWORD_MATCH]: "Паролі повинні збігатися",
  [TranslationKey.VALIDATION_NAME_REQUIRED]: "Ім'я обов'язкове",
  [TranslationKey.VALIDATION_EMAIL_REQUIRED]: "Email обов'язковий",
  [TranslationKey.VALIDATION_PASSWORD_REQUIRED]: "Пароль обов'язковий",
  [TranslationKey.VALIDATION_CODE_REQUIRED]: "Код обов'язковий",
  [TranslationKey.VALIDATION_CODE_INVALID]: "Код повинен містити 4 цифри",
  [TranslationKey.VALIDATION_LIST_NAME_REQUIRED]: "Назва списку обов'язкова",
  [TranslationKey.VALIDATION_NAME_MAX]:
    "Назва повинна містити не більше 255 символів",
  [TranslationKey.VALIDATION_FILE_REQUIRED]: "Файл обов'язковий",
  [TranslationKey.VALIDATION_FILE_TOO_LARGE]: "Файл має бути меншим за 5 МБ",
  [TranslationKey.VALIDATION_FILE_INVALID_TYPE]: "Дозволені лише файли .csv",
  [TranslationKey.VALIDATION_MESSAGE_REQUIRED]:
    "Повідомлення не може бути порожнім",
  [TranslationKey.VALIDATION_MESSAGE_MAX]:
    "Повідомлення має містити не більше 1000 символів",
  [TranslationKey.USER_PROFILE_UPDATE_SUCCESS]:
    "Дані вашого профілю успішно оновлено",
  [TranslationKey.LANG_EN]: "Англійська",
  [TranslationKey.LANG_UK]: "Українська",
  [TranslationKey.AUTH_LOGIN_FAILED]: "Помилка входу",
  [TranslationKey.RESET_PASSWORD_SUCCESS]: "Пароль успішно скинуто",
  [TranslationKey.USER_PROFILE_DELETE_SUCCESS]: "Акаунт успішно видалено",
  [TranslationKey.USER_PROFILE_CHANGE_PASSWORD_SUCCESS]:
    "Пароль успішно змінено",
  [TranslationKey.COMMON_ERROR]: "Помилка",
} as const;
