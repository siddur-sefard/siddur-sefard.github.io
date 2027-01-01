// The three languages of the app: he, yi, en. The davening itself is always in Lashon Kodesh.
// One line each: key | English | Yiddish | Hebrew. Left empty = the key itself (or the Hebrew, for the names of tefillos). {0} {1} are filled in.
const LANGS = [['he', 'עברית'], ['yi', 'אידיש'], ['en', 'English']];
let LNG = 'he'; // set from the settings each time the home page is drawn
const LX = {};
const _ = (k, ...a) => { const x = LX[k], l = LNG, s = x && (l === 'en' ? x[0] : l === 'yi' ? x[1] || x[2] : x[2]) || k; return a.length ? s.replace(/\{(\d)\}/g, (m, i) => a[i]) : s; };
`שחרית|Shacharis
מנחה|Mincha
מעריב|Maariv
סידור|Siddur
לוח|Luach
היום|Today|היינט
עד {0}|Until {0}|ביז {0}
מ־{0}|From {0}|פון {0}
המשך|Continue|ווייטער
נוסח ספרד|Nusach Sefard
כל הסידור|The whole siddur|דער גאנצער סידור
חיפוש: תפילה, ברכה, פרק תהילים|Search a tefillah or kapitel|זוכן א תפלה אדער קאפיטל
חיפוש|Search|זוכן
לא נמצא. נסה מילה אחרת.|Nothing found. Try another word.|נישט געפינען. פרובירט אן אנדערע ווארט.
✓ שמור במכשיר, עובד בלי אינטרנט|✓ Saved on this phone, works without internet|✓ שוין אויפן פאון, מ׳דארף נישט קיין אינטערנעט
סימניות|Bookmarks|בוקמארקס
סגור|Done|דאן
זמנים|Zmanim
כל הזמנים|All zmanim|אלע זמנים
מחר|tomorrow|מארגן
עלות השחר|Alos Hashachar
הנץ החמה|Sunrise (Netz)
סוף ק״ש מג״א|Latest Shema (MGA)
סוף ק״ש גר״א|Latest Shema (Gra)
סוף תפילה|Latest Shacharis
חצות|Chatzos
מנחה גדולה|Mincha Gedolah
מנחה קטנה|Mincha Ketanah
פלג המנחה|Plag Hamincha
שקיעה|Sunset (Shkiah)
צאת הכוכבים|Nightfall (Tzeis)
רבינו תם (72 דק׳)|Rabbeinu Tam (72 min)|רבינו תם (72 מינוט)
הדלקת נרות (18 דק׳)|Candle lighting (18 min)|ליכט צינדן (18 מינוט)
{0} של {1}|{0}, {1}|{0}, {1}
ראש חודש: יעלה ויבוא|Rosh Chodesh: Yaaleh V'yavo
חול המועד: יעלה ויבוא|Chol Hamoed: Yaaleh V'yavo
חנוכה, יום {0}: על הנסים|Chanukah, day {0}: Al Hanissim|חנוכה, טאג {0}: על הנסים
פורים: על הנסים|Purim: Al Hanissim
עשרת ימי תשובה: המלך הקדוש|Aseres Yemei Teshuvah: Hamelech Hakadosh
ספירת העומר: {0}|Sefiras Haomer: {0}
שבת קודש|Shabbos Kodesh
יום טוב|Yom Tov
עננו|Aneinu
משיב הרוח|Mashiv Haruach
מוריד הטל|Morid Hatal
ותן טל ומטר|V'sein Tal Umatar
ותן ברכה|V'sein Bracha
אומרים תחנון|Tachanun is said|מ׳זאגט תחנון
אין תחנון|No Tachanun|נישטא קיין תחנון
קריאה לראש חודש|Rosh Chodesh reading
קריאה לחנוכה|Chanukah reading
סליחות|Selichos
הדלקת נרות חנוכה|Lighting the menorah|חנוכה ליכט
לא היום|Not today|נישט היינט
לא היום: {0}|Not today: {0}|נישט היינט: {0}
היום אין תחנון ›|No Tachanun today ›|היינט איז נישטא קיין תחנון ›
היום אין תחנון ✓ <u>להחזיר</u>|No Tachanun today ✓ <u>Bring it back</u>|היינט איז נישטא קיין תחנון ✓ <u>צוריק</u>
ספירת העומר כאן ›|Count the omer here ›|ספירה דא ›
＋ על צורת המנורה|＋ About the menorah|＋ וועגן די מנורה
{0}: זהו נוסח של חול, וכל ההוספות מוצגות.|{0}: this is the weekday davening, with every addition shown.|{0}: דאס איז דאס וואכעדיגע דאווענען, מיט אלע הוספות.
קריאת התורה: {0}|Torah reading: {0}|ליינען: {0}
כהן|Kohen
לוי|Levi
ישראל|Yisrael
רביעי|Revi'i
רביעי, בספר שני|Revi'i, in the second sefer|רביעי, אין צווייטן ספר
הפטרה (השלישי הוא המפטיר)|Haftarah (the third aliyah is Maftir)|הפטרה (דער שלישי איז מפטיר)
ראש חודש וחנוכה|Rosh Chodesh and Chanukah
יום {0} של חנוכה|Day {0} of Chanukah|טאג {0} פון חנוכה
ויחל|Vayechal
ברכת המזון|Bentching
קריאת שמע שעל המיטה|Krias Shema al Hamitah|קריאת שמע שעל המיטה
תפילת הדרך|Tefillas Haderech
ברכה אחרונה|Bracha Acharonah
סדר ברכות|Brachos
תהילים|Tehillim|תהלים
פרק {0}|Kapitel {0}|קאפיטל {0}
פסוק {0}|Pasuk {0}
מתחילת הפרק|From the beginning of the kapitel|פונעם אנהייב
סיימת את של היום ✓|You finished today's part ✓|פארטיג פאר היינט ✓
היום: {0}|Today: {0}|היינט: {0}
אוחז ב{0}|Up to {0}|מ׳האלט ביי {0}
השבוע|This week|די וואך
שבוע שעבר {0}|Last week {0}|לעצטע וואך {0}
המשך: {0}|Continue: {0}|ווייטער: {0}
אפשר להמשיך מ{0}|You can go on from {0}|מ׳קען ווייטער גיין פון {0}
תהילים של {0} · נשארו {1} מתוך {2}|Tehillim for {0} · {1} of {2} left|תהלים פאר {0} · געבליבן {1} פון {2}
תהילים של {0}|Tehillim for {0}|תהלים פאר {0}
{0} מתוך {1}|{0} of {1}|{0} פון {1}
{0} לחודש|day {0} of the month|{0} אין חודש
הסבב הזה: {0} מתוך 150|This round: {0} of 150|געזאגט {0} פון 150
סיימת את כל התהילים פעם אחת|You finished all of Tehillim once|איר האט געענדיגט גאנץ תהלים איינמאל
סיימת את כל התהילים {0} פעמים|You finished all of Tehillim {0} times|איר האט געענדיגט גאנץ תהלים {0} מאל
✓ נאמר|✓ Said|✓ געזאגט
סיימתי|I finished|געזאגט
 · המשך| · Continue| · ווייטער
כאן אני אוחז|This is where I'm up to|דא האלט איך
או שים סימניה כאן:|Or put a ribbon here:|אדער לייגט דא א בוקמארק:
פנויה|Free|ליידיג
עכשיו ב{0}|Now at {0}|יעצט ביי {0}
סימניה {0}|Ribbon {0}|בוקמארק {0}
פתח פרק ולחץ על הסימניה|Open a kapitel and tap the bookmark|עפנט א קאפיטל און דרוקט אויפן בוקמארק
סיימת את כל התהילים!|You finished all of Tehillim!|געענדיגט גאנץ תהלים!
סוף ספר תהילים|End of Sefer Tehillim|סוף ספר תהלים
סבב חדש|New round|פון פריש
שוחזר ✓|Restored ✓|צוריק ✓
שמות בפרק קי״ט|Names in Kapitel 119|נעמען אין קאפיטל קי״ט
הפסוקים לפי אותיות השם|The pesukim for each letter of a name|די פסוקים לויט די אותיות פון א נאמען
כתוב שם, ותקבל את הפסוקים של כל אות לפי הסדר.|Type a name and get the pesukim of each letter, in order.|שרייבט אריין א נאמען, און איר באקומט די פסוקים פון יעדע אות.
Type the name in Hebrew letters||שרייבט דעם נאמען אויף אידיש|כתוב את השם באותיות עבריות
Hebrew letters||אותיות|אותיות
רווח|Space
להוסיף {0}|Add {0}|צולייגן {0}
לעילוי נשמת|For a neshamah|לעילוי נשמת
יש נוהגים, לחולה|Some say this for a choleh|טייל זאגן עס פאר א חולה
פתח את הפסוקים|Open the pesukim|עפענען
תפילות|Tefillos|תפילות
לפני, אחרי, ועוד|Before, after and more|פאר, נאך, און נאך
שמות בקי״ט|Names in 119|נעמען אין קי״ט
לפי אותיות השם|By the letters of a name|לויט די אותיות
עם אמירת תהילים|With Tehillim|ביים זאגן תהלים
בקשות|Requests|בקשות
לעילוי נשמה|For a neshamah|לעילוי נשמה
לפני תהילים|Before Tehillim|פאר תהלים
אחרי תהילים|After Tehillim|נאך תהלים
אחרי ספר שלם|After a whole sefer|נאך א גאנצן ספר
לחולה|For a choleh|פאר א חולה
לפרנסה|For parnassah|פאר פרנסה
על הקבר|At the kever|ביים קבר
משניות לעילוי נשמה|Mishnayos for a neshamah|משניות לעילוי נשמה
לכו נרננה|Lechu neranena|לכו נרננה
יהי רצון, לכו נרננה|Yehi ratzon, Lechu neranena|יהי רצון, לכו נרננה
מי יתן מציון, יהי רצון|Mi yiten mitzion, Yehi ratzon|מי יתן מציון, יהי רצון
פרקים, אותיות השם, תפילה|Kapitlech, letters of the name, tefillah|קאפיטלעך, אותיות השם, תפילה
פרקים ותפילה|Kapitlech and tefillah|קאפיטלעך און תפילה
שבעה פרקים, אותיות השם, אל מלא רחמים|Seven kapitlech, letters of the name, Kel Molei|זיבן קאפיטלעך, אותיות השם, אל מלא רחמים
אותיות השם, כלים כ״ד, מקואות ז׳|Letters of the name, Keilim 24, Mikvaos 7|אותיות השם, כלים כ״ד, מקואות ז׳
חמשה פרקים|5 kapitlech|פינף קאפיטלעך
ל״ו פרקים|36 kapitlech|ל״ו קאפיטלעך
איש|Man|מאן
אשה|Woman|פרוי
אפשר גם בלי שם.|You can leave the name out.|מען קען אויך אן א נאמען.
פתח|Open|עפענען
ספר {0}|Sefer {0}|ספר {0}
ראשון|Rishon|ראשון
שני|Sheini|שני
שלישי|Shlishi|שלישי
חמישי|Chamishi|חמישי
יהי רצון לפני תהילים|Yehi ratzon before Tehillim|יהי רצון פאר תהלים
סיום ספר {0}: מי יתן מציון, יהי רצון|End of Sefer {0}: Yehi ratzon|סוף ספר {0}: מי יתן מציון, יהי רצון
אחרי תהילים: מי יתן מציון, יהי רצון|After Tehillim: Yehi ratzon|נאך תהלים: מי יתן מציון, יהי רצון
שמות שמורים|Saved names|געסעיווטע נעמען
Start over||אנהייבן פון פריש|להתחיל מחדש
Clear today's marks||אויסמעקן היינט|למחוק את הסימונים של היום
Only what was marked today||נאר וואס מ׳האט היינט געמארקט|רק מה שסומן היום
Clear everything||אויסמעקן אלעס|למחוק הכל
All marks and counts go back to 0. Your ribbons stay.||אלעס גייט צוריק צו 0. די בוקמארקס בלייבן.|כל הסימונים והספירות חוזרים ל־0. הסימניות נשארות.
Tap again to confirm||דרוקט נאכאמאל, זיכער?|לחץ שוב לאישור
To undo one kapitel, open it and tap "✓ Said" at its end.||נאר איין קאפיטל? עפנט עס, און דרוקט ביים סוף אויף "✓ געזאגט".|לביטול פרק אחד, פתח אותו ולחץ על "✓ נאמר" בסופו.
נמחק ✓|Cleared ✓|אויסגעמעקט ✓
Finish the sefer||ענדיגן גאנץ תהלים|סיום הספר
My own pace||ווי איך וויל|בקצב שלי
Days of the week||טעג פון וואך|ימי השבוע
Days of the month||טעג פון חודש|ימי החודש
Your own pace continues from where you stopped. Days of the week and Days of the month give you each day's portion. The day changes at sunset, and the week starts Sunday.||״ווי איך וויל״ גייט ווייטער פון וואו איר האלט. ״טעג פון וואך״ און ״טעג פון חודש״ געבן אייך וואס צו זאגן יעדן טאג. די שקיעה הייבט זיך אן א נייער טאג, און די וואך הייבט זיך אן זונטאג.|בקצב שלך ממשיכים מהמקום שעצרת. ימי השבוע וימי החודש נותנים לך את החלק של כל יום. היום מתחלף בשקיעה, והשבוע מתחיל ביום ראשון.
Ribbon names||נעמען פון די בוקמארקס|שמות הסימניות
Backup||בעקאפ|גיבוי
Your count lives only on this phone. Copy it into a note now and then.||דער חשבון איז נאר אויפן פאון. קאפיט עס פון צייט צו צייט אריין אין די נאוטס.|הספירה שמורה רק במכשיר הזה. כדאי להעתיק אותה מדי פעם לפתק.
Copy backup||קאפי דעם בעקאפ|העתקת הגיבוי
Paste a backup here to restore it||פעיסט דא דעם בעקאפ|הדבק כאן גיבוי כדי לשחזר
Restore from the pasted backup||ברענגען צוריק פונעם בעקאפ|שחזור מהגיבוי שהודבק
Start a new round from 0||אנהייבן גאנץ תהלים פון פריש|התחלת סבב חדש מ־0
Your weekly and monthly counts stay||דער חשבון פון די וואך און חודש בלייבט|הספירה השבועית והחודשית נשארת
Tap again to start the new round||דרוקט נאכאמאל אנצוהייבן|לחץ שוב כדי להתחיל
Copied ✓||געקאפיט ✓|הועתק ✓
Could not copy||עס האט זיך נישט געקאפיט|ההעתקה לא הצליחה
That is not a Tehillim backup. Nothing was changed.||דאס איז נישט קיין תהלים בעקאפ. גארנישט האט זיך געטוישט.|זה אינו גיבוי של תהילים. דבר לא השתנה.
Settings||סעטטינגס|הגדרות
Language||שפראך|שפה
Ksav Ashuris||כתב אשורית|כתב אשורית
Haimish||היימיש|היימיש
Handwriting||האנטשריפט|כתב יד
ArtScroll style||ארטסקראל|סגנון ארטסקרול
Siddur font|Siddur|סידור|סידור
Plain||פשוט|פשוט
Text size||סייז פון די אותיות|גודל האותיות
Layout||לעיאוט|תצוגה
Auto||אויטאמעטיק|אוטומטי
Pages||בלעטער|דפים
Scroll||סקראול|גלילה
Paper||פאפיר|נייר
White||ווייס|לבן
Linen||לייוונט|פשתן
Velvet||סאמעט|קטיפה
Old sefer||אלטער ספר|ספר ישן
Black||שווארץ|שחור
Purple||פורפל|סגול
Colors||קאלירן|צבעים
Day||טאג|יום
Night||נאכט|לילה
Show||ווייזן|הצג
Today only||נאר היינט|רק של היום
Everything||אלעס|הכל
Only what is said today||נאר וואס מען זאגט היינט|רק מה שאומרים היום
About this siddur||איבער דעם סידור|אודות הסידור
Deeper tefillos||טיפערע תפילות|תפילות נוספות על דרך הסוד
Kabbalah, kavanos and personal, in Shacharis||קבלה, כוונות און פערזענליך, ביי שחרית|קבלה, כוונות ותפילות אישיות, בשחרית
With Yiddish, for every day||מיט אידיש, פאר יעדן טאג|עם אידיש, לכל יום
כוונות|Kavanos
תפלה לתשובה|Tefillah for teshuvah
תפלה על הפרנסה|Tefillah for parnassah
תפלה לקיבוץ ניצוצות הקדושה|Tefillah to gather the nitzotzos
צלותא דאמוראי|Tefillos of the Amoraim
תפלה על עצירת גשמים בארץ ישראל|Tefillah for rain in Eretz Yisroel
תפלה לכוונת אמן|Tefillah for Kavanas Amen
לשם יחוד לברכת התורה|L'shem Yichud for Birchas HaTorah
אל אלהי הרוחות|Keil Elokei Haruchos
והנני מכון, קודם עטיפת הטלית|V'hineni Mechaven, before the tallis
לא יתיצב איש בפניכם|Lo Yisyatzev Ish Bifneichem
הליכה לבית הכנסת|Walking to Shul
כניסה לבית הכנסת|Entering Shul
תפלות משערי ציון|Tefillos from Shaarei Tzion
קודם נתינת הצדקה|Before giving tzedakah
תפלות לטהרת המחשבה|Tefillos for pure thoughts
מסירת מודעה נגד היצר|Mesiras Modaah
כוונת המרכבה|Kavanas HaMerkava
תפלה מבעל אור לשמים|Tefillah of the Ohr Lashamayim
Halacha notes||הלכות|הערות הלכה
Hide||באהאלטן|הסתר
City||שטאט|עיר
Auto layout: two pages when the phone is open, one column when it is closed. In pages, swipe or tap the edge to turn.||אויטאמעטיק: ווען דער פאון איז אפן זעט מען צוויי בלעטער, און ווען ער איז צו איינס. איבערדרייען א בלאט: שלעפט מיטן פינגער אדער דרוקט אויפן זייט.|אוטומטי: שני עמודים כשהמכשיר פתוח, טור אחד כשהוא סגור. בדפים, החלק או לחץ בצד כדי לדפדף.
Additions and zmanim are calculated, and minhagim differ. Check a printed siddur or luach when in doubt.||די זמנים און הוספות זענען אויסגערעכנט אויפן קאמפיוטער, און עס זענען דא פארשידענע מנהגים. אויב איז מען נישט זיכער, קוקט אריין אין א סידור אדער א לוח.|ההוספות והזמנים מחושבים, והמנהגים שונים. בספק יש לבדוק בסידור או בלוח מודפס.
Sources and credits||מקורות|מקורות וזכויות
The Jewish day starts the evening before.||דער טאג הייבט זיך אן די נאכט פאר דעם.|היום מתחיל מהערב שלפניו.
It is after sunset, so it is already {0}.||עס איז שוין נאך די שקיעה, האלט מען שוין ביי {0}.|כבר אחרי השקיעה, ולכן כבר {0}.
Tonight at sunset it becomes {0}.||היינט די שקיעה ווערט {0}.|היום בשקיעה מתחיל {0}.
The text did not load. Check the connection, then open the siddur again.||דער סידור האט זיך נישט אריינגעלאודט. קוקט נאך דאס אינטערנעט, און עפנט עס נאכאמאל.|הטקסט לא נטען. בדוק את החיבור ופתח שוב את הסידור.
Brooklyn / New York||ברוקלין / ניו יארק|ברוקלין / ניו יורק
Monroe (Kiryas Joel)||קרית יואל (מאנרא)|קרית יואל (מונרו)
Monsey||מאנסי|מונסי
Lakewood||לעיקוואוד|לייקווד
Montreal||מאנטריאל|מונטריאול
Toronto||טאראנטא|טורונטו
Miami||מיאמי|מיאמי
Cleveland||קליוולאנד|קליבלנד
Chicago||שיקאגא|שיקגו
Los Angeles||לאס אנדזשעלעס|לוס אנג׳לס
London||לאנדאן|לונדון
Manchester||מאנטשעסטער|מנצ׳סטר
Antwerp||אנטווערפן|אנטוורפן
Vienna||ווין|וינה
Jerusalem||ירושלים|ירושלים
Bnei Brak||בני ברק|בני ברק
Tzfas / Meron||צפת / מירון|צפת / מירון
Melbourne||מעלבורן|מלבורן
ימי החול|Weekdays|אינדערוואכן
ברכות|Brachos
שבת|Shabbos
ראש חודש ומועדים|Rosh Chodesh and Yomim Tovim
תפילות וסגולות|Tefillos and segulos
שחרית לימות החול|Weekday Shacharis
תוספות אחרי שחרית|After Shacharis|נאך שחרית
מנחה לימות החול|Weekday Mincha
ערבית לימות החול|Weekday Maariv
שירים לל"ג בעומר|Songs for Lag Baomer|ל"ג בעומר ניגונים
ברכות ותפילות שונות|Other brachos and tefillos|אנדערע ברכות און תפילות
סדר ברכת המזון|Birkas Hamazon
ברכות הנהנין|Brachos on food
מנחה לערב שבת|Erev Shabbos Mincha
ערבית של שבת|Shabbos Maariv
סעודת ליל שבת|Friday night meal
שחרית של שבת|Shabbos Shacharis
סעודת שבת|Shabbos day meal
מנחה לשבת קודש|Shabbos Mincha
סעודה שלישית|Shalosh Seudos|שלש סעודות
למוצאי שבת|Motzei Shabbos
לראש חודש|Rosh Chodesh
לשלש רגלים|The Shalosh Regalim
ניסן|Nissan
הגדה של פסח|Haggadah
סוכות|Sukkos
שמחת תורה|Simchas Torah
יוצרות|Yotzros
חנוכה|Chanukah
פורים|Purim
תעניות ואבלות|Fast days and aveilus
סדר הקריאות|Torah readings
תפילות וסגולות שונות|Various tefillos and segulos
מוסף של שבת|Shabbos Musaf
סדר השכמת הבוקר|Modeh Ani
קריאת שמע|Krias Shema
ציצית|Tzitzis
סדר ברכת השחר|Netilas Yadayim, Asher Yatzar
הריני מכון|Hareini Mechavein
ברכות התורה|Birchos Hatorah
סדר עטיפת הטלית|Putting on the tallis|אנטון די טלית
סדר הנחת תפילין|Putting on tefillin|לייגן תפילין
תפלה קודם התפלה|Tefillah before davening|א תפלה פארן דאווענען
פתח אליהו|Pasach Eliyahu
תפלה מרבי אלימלך מליזענסק|Tefillah of Reb Elimelech of Lizhensk|תפלה פון ר׳ אלימלך מליזענסק
תפלה מרבי אלימלך מליזענסק זי״ע|Tefillah of Reb Elimelech of Lizhensk zy"a|תפלה פון ר׳ אלימלך מליזענסק זי״ע
הכנה לתפלה|Preparing for davening|הכנה צום דאווענען
אודה לא-ל|Odeh La'Kel
סדר תפלת השחר|Mah Tovu
הריני מקבל עלי|Hareini Mekabel Alai
יגדל|Yigdal
ברכות השחר|Birchos Hashachar
עקידה|Akeidah
קריאת שמע בשלימות|The whole Krias Shema|די גאנצע קריאת שמע
קרבנות|Korbanos
מוסף לשבת ולראש חודש|Musaf of Shabbos and Rosh Chodesh
ברייתא דר' ישמעאל|Rabbi Yishmael
מזמור לדוד מי יגור|Mizmor L'Dovid Mi Yagur
תפלת שחרית|Shacharis
פסוקי דזמרה|Pesukei D'zimrah
מזמור לדוד, מי יגור|Mizmor L'Dovid, Mi Yagur
הודו|Hodu
מזמור שיר חנכת הבית|Mizmor Shir Chanukas Habayis
ה׳ מלך|Hashem Melech
ברוך שאמר|Baruch She'amar
מזמור לתודה|Mizmor L'Sodah
יהי כבוד|Yehi Chavod
אשרי|Ashrei
הללויה|Hallelukah
ברוך ה׳ לעולם|Baruch Hashem L'olam
ויברך דוד|Vayevarech Dovid
אז ישיר|Az Yashir
ישתבח|Yishtabach
חצי קדיש|Half Kaddish
ברכו|Barchu
קריאת שמע וברכותיה|Krias Shema and its brachos
יוצר אור|Yotzer Ohr
אהבת עולם|Ahavas Olam
אמת ויציב|Emes V'yatziv
אבות|Avos
עמידה|Shemoneh Esrei|שמונה עשרה
גבורות|Gevuros
קדושה|Kedushah
קדושת השם|Atah Kadosh
בינה|Atah Chonen
תשובה|Hashiveinu
סליחה|Selach Lanu
גאולה|Re'eh V'onyeinu
רפואה|Refa'einu
ברכת השנים|Bareich Aleinu
קיבוץ גליות|Teka B'shofar
דין|Hashivah Shofteinu
ברכת המינים|V'lamalshinim
צדיקים|Al Hatzaddikim
בנין ירושלים|V'lirushalayim
מלכות בית דוד|Es Tzemach
קבלת תפלה|Shema Koleinu
וידוי, ותפלה על הפרנסה|Viduy, and tefillah for parnassah|וידוי, און א תפלה אויף פרנסה
עבודה|Retzei
יעלה ויבוא|Yaaleh V'yavo
הודאה|Modim
על הנסים|Al Hanissim
ברכת כהנים|Birkas Kohanim
שלום|Sim Shalom
אלהי נצור|Elokai Netzor
אבינו מלכנו|Avinu Malkeinu
סדר תחנון|Tachanun
תחנון|Tachanun
לשני וחמישי|Monday and Thursday|מאנטאג און דאנערשטאג
שומר ישראל|Shomer Yisrael
השבוע: {0}|This week: {0}|די וואך: {0}
תענית, ראש חודש וחול המועד|Fast days, Rosh Chodesh, Chol Hamoed|תענית, ראש חודש און חול המועד
סדר הוצאת ספר תורה|Taking out the Sefer Torah|ארויסנעמען די ספר תורה
אל ארך אפים, מנהג אשכנז|Kel Erech Apayim, minhag Ashkenaz
עשרת ימי תשובה: י״ג מדות, שיר למעלות, יהי רצון|Aseres Yemei Teshuvah: 13 Middos, Shir Lamaalos, Yehi Ratzon
ברכה אחרי הקריאה|Bracha after the reading|ברכה נאכן ליינען
ברכת הגומל|Birkas Hagomel
ברוך שפטרני|Baruch Shepetarani
אחר הקריאה|After the reading|נאכן ליינען
למנצח|Lamnatzeiach
ובא לציון|Uva L'tzion
קדיש שלם|Kaddish Shalem
הכנסת ספר תורה|Returning the Sefer Torah|אריינלייגן די ספר תורה
בית יעקב|Beis Yaakov
תפלה לדוד, הטה ה׳ אזנך|Tefillah L'Dovid
שיר של יום|Shir Shel Yom
הושיענו, נוסח אחר|Hoshi'einu, another version|הושיענו, אן אנדער נוסח
שיר של שאר הימים|Shir Shel Yom of the other days|שיר של יום פון די אנדערע טעג
ברכי נפשי|Barchi Nafshi
בבית האבל|In a house of mourning|ביי אן אבל
קדיש יתום|Mourner's Kaddish
קוה, אין כאלהינו|Kaveh, Ein Kelokeinu
עלינו|Aleinu
לדוד ה׳ אורי|L'Dovid Hashem Ori
שש זכירות|The Six Zechiros
שלשה עשר עקרים|The Thirteen Ikarim
פרשת היראה|Parshas Hayirah
פרשת התשובה|Parshas Hateshuvah
פרשת המן|Parshas Haman
בקשות לאחר התפילה|Requests after davening|בקשות נאכן דאווענען
פרק שירה|Perek Shirah
תפלת מנחה|Mincha
יהי רצון על קרבן התמיד|Yehi Ratzon on the Korban Tamid
קריאה לתענית ציבור|Reading for a fast day|ליינען א תענית ציבור
קבלת תענית|Accepting a fast|אויפנעמען א תענית
תפלה לאחר התענית|Tefillah after a fast|תפלה נאכן תענית
למנצח לבני קרח|Lamnatzeiach Livnei Korach
שיר המעלות|Shir Hamaalos
תפלת ערבית|Maariv|מעריב
והוא רחום|V'hu Rachum
המעריב ערבים|Hamaariv Aravim
אמת ואמונה|Emes V'emunah
השכיבנו|Hashkiveinu
שלום רב, יש נוהגים|Shalom Rav, some say|שלום רב, טייל זאגן
ואתה קדוש|V'atah Kadosh
שיר למעלות|Shir Lamaalos
סדר ספירת העומר|Sefiras Haomer|ספירה ציילן
כל ימי הספירה|All the days of the omer|אלע טעג פון ספירה
כל קריאת שמע|The full Kriyas Shema|די גאנצע קריאת שמע
המולד: {0}, {1} ו-{2} חלקים|Molad: {0}, {1} and {2} chalakim|דער מולד: {0}, {1} און {2} חלקים
ויתן לך|Vayiten Lecha|ויתן לך
גאט פון אברהם|Got Fun Avrohom|גאט פון אברהם
בלשון הקודש|In Lashon Hakodesh|אויף לשון הקודש
קידוש לבנה|Kiddush Levanah
קריאת שמע לתפילין דרבינו תם|Krias Shema for Rabbeinu Tam Tefillin
הלילה|tonight|היינט ביינאכט
{0} ימים: מ{1}|After {0} days: from {1}|נאך {0} טעג: פון {1}
סדר קידוש לבנה|Kiddush Levanah
סדר קריאת שמע שעל המטה|Krias Shema al Hamitah|קריאת שמע שעל המטה
סדר סעודה וברכותיה|The meal and its brachos|וואשן און ברכות ביים עסן
זימון לסעודת חתן|Zimun at a chosson's meal
רצה והחליצנו|Retzei V'hachalitzeinu
שכח רצה או יעלה ויבוא|Forgot Retzei or Yaaleh V'yavo|פארגעסן רצה אדער יעלה ויבוא
אורח: ברכה לבעל הבית|Guest: bracha for the host|א גאסט: ברכה פארן בעל הבית
הרחמן לשבת, ר״ח ויו״ט|Harachaman for Shabbos, Rosh Chodesh, Yom Tov
הרחמן לברית מילה|Harachaman at a bris
שכח על הנסים|Forgot Al Hanissim|פארגעסן על הנסים
סדר ברכת הנהנין|Brachos on food
סדר ברכה אחרונה|Bracha Acharonah
על פירות ארץ ישראל|On fruits of Eretz Yisrael|אויף פירות ארץ ישראל
בורא נפשות|Borei Nefashos
סדר תפלת הדרך|Tefillas Haderech
תוספות לתפלת הדרך|Additions to Tefillas Haderech
תפילת הדרך לטסים באוירון|Tefillas Haderech for flying|תפלת הדרך אויפן עראפלאן
ריח טוב שבפירות|Fragrant fruits
שמן אפרסמון|Balsam oil
הים הגדול|The great sea
ברכות שונות|Other brachos|אנדערע ברכות
סדר הפרשת חלה|Separating challah|נעמען חלה
סדר הפרשת תרומות ומעשרות|Separating terumos and maasros
סדר הלל|Hallel
קריאת התורה לראש חדש|Torah reading for Rosh Chodesh|ליינען ראש חודש
אשרי ובא לציון|Ashrei, Uva L'tzion
החזרת ספר תורה|Returning the Sefer Torah|אריינלייגן די ספר תורה
מוסף לראש חודש|Rosh Chodesh Musaf
אחר תפילת מוסף|After Musaf|נאך מוסף
סדר הדלקת נרות חנוכה|Lighting the Chanukah menorah|חנוכה ליכט
קריאת התורה|Torah reading|ליינען
זמר לשבת חנוכה|Zemer for Shabbos Chanukah
אחר התפילה|After davening|נאכן דאווענען
מזמור לדוד ה׳ רועי, למנצח, מנורה|Mizmor L'Dovid, Lamnatzeiach, menorah
סדר ברכות אירוסין ונשואין|Brachos of a chasunah
סדר שבע ברכות|Sheva Brachos
סדר ברית מילה|Bris Milah
סדר פדיון הבן|Pidyon Haben
סדר ערוב תבשילין|Eruv Tavshilin
סדר הדלקת נרות שבת|Shabbos candle lighting|ליכט צינדן שבת
שיר השירים|Shir Hashirim
קבלת שבת|Kabbalas Shabbos
שלום עליכם|Shalom Aleichem
אשת חיל|Eishes Chayil
קידוש ליל שבת|Friday night Kiddush|קידוש פרייטאג צונאכטס
קידוש ליום השבת|Shabbos day Kiddush|קידוש שבת אינדערפרי
זמירות לליל שבת|Friday night Zemiros
זמירות ליום השבת|Shabbos day Zemiros
פרקי אבות|Pirkei Avos
סדר הבדלה|Havdalah
סדר נטילת לולב|Shaking lulav|לולב
הלל|Hallel
שבועות|Shavuos
קריאת המגילה|Megillah
סדר יום פורים|Purim day
סדר יום כיפור קטן|Yom Kippur Katan
סדר ברכת כהנים|Birkas Kohanim
לחש לעין הרע|For ayin hara|עין הרע אפשפרעכן
אגרת הרמב"ן|Iggeres HaRamban
תפילת השל"ה הקדוש|Tefillah of the Shelah Hakadosh
תפילה על הפרנסה|Tefillah for parnassah|א תפלה אויף פרנסה
תשעה באב|Tisha B'Av
צום גדליה|Tzom Gedaliah
עשרה בטבת|Asarah B'Teves
תענית אסתר|Taanis Esther
שבעה עשר בתמוז|Shivah Asar B'Tammuz
י״ז בתמוז|17 Tammuz
ראש השנה|Rosh Hashanah
יום כיפור|Yom Kippur
הושענא רבה|Hoshana Rabbah
חוה״מ|Chol Hamoed
חול המועד פסח|Chol Hamoed Pesach
חול המועד סוכות|Chol Hamoed Sukkos
פסח|Pesach
שביעי של פסח|Seventh day of Pesach
אחרון של פסח|Last day of Pesach
שמיני עצרת|Shemini Atzeres
שושן פורים|Shushan Purim
פורים קטן|Purim Katan
ר״ח|R"Ch
ראש חודש|Rosh Chodesh
ט״ו בשבט|Tu B'Shevat
פסח שני|Pesach Sheini
ל״ג בעומר|Lag Baomer
ט״ו באב|Tu B'Av
שבת חול המועד סוכות|Shabbos Chol Hamoed Sukkos
שבת חול המועד פסח|Shabbos Chol Hamoed Pesach
אייר|Iyar
סיון|Sivan
תמוז|Tammuz
אב|Av
אלול|Elul
תשרי|Tishrei
חשון|Cheshvan
כסלו|Kislev
טבת|Teves
שבט|Shevat
אדר|Adar
אדר א׳|Adar I
אדר ב׳|Adar II`.split('\n').forEach(l => { const [k, en, yi, he] = l.split('|'); LX[k] = [en, yi, he]; });
// the sedras, for "Parshas ..." and the reading of the day
'בראשית|Bereishis|נח|Noach|לך לך|Lech Lecha|וירא|Vayeira|חיי שרה|Chayei Sarah|תולדות|Toldos|ויצא|Vayeitzei|וישלח|Vayishlach|וישב|Vayeishev|מקץ|Mikeitz|ויגש|Vayigash|ויחי|Vayechi|שמות|Shemos|וארא|Va\'eira|בא|Bo|בשלח|Beshalach|יתרו|Yisro|משפטים|Mishpatim|תרומה|Terumah|תצוה|Tetzaveh|כי תשא|Ki Sisa|ויקהל|Vayakhel|פקודי|Pekudei|ויקרא|Vayikra|צו|Tzav|שמיני|Shemini|תזריע|Tazria|מצורע|Metzora|אחרי|Acharei|קדושים|Kedoshim|אמור|Emor|בהר|Behar|בחוקתי|Bechukosai|במדבר|Bamidbar|נשא|Nasso|בהעלותך|Behaaloscha|שלח|Shelach|קרח|Korach|חוקת|Chukas|בלק|Balak|פינחס|Pinchas|מטות|Matos|מסעי|Masei|דברים|Devarim|ואתחנן|Va\'eschanan|עקב|Eikev|ראה|Re\'eh|שופטים|Shoftim|כי תצא|Ki Seitzei|כי תבוא|Ki Savo|נצבים|Nitzavim|וילך|Vayeilech|האזינו|Haazinu|וזאת הברכה|V\'zos Habrachah'.split('|').forEach((x, i, a) => { if (i % 2) LX['S:' + a[i - 1]] = [x]; });
const PARSHA = s => !/^פרשת /.test(s) ? _(s) : LNG === 'en' ? PARSHA.en(s) : s;
PARSHA.en = s => 'Parshas ' + s.slice(5).split('־').map(x => (LX['S:' + x] || [x])[0]).join('-');
const G = n => LNG === 'en' ? String(n) : Day.gem(n);
const WD = { he: ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת קודש'], yi: ['זונטאג', 'מאנטאג', 'דינסטאג', 'מיטוואך', 'דאנערשטאג', 'פרייטאג', 'שבת קודש'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Shabbos'] };
const MO = { he: ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'], yi: ['יאנואר', 'פעברואר', 'מערטש', 'אפריל', 'מאי', 'יוני', 'יולי', 'אויגוסט', 'סעפטעמבער', 'אקטאבער', 'נאוועמבער', 'דעצעמבער'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
const lg = () => LNG;
// a day by name; a night by the way each language names it: ליל חמישי is Wednesday night
const dayName = (n, night) => { const l = lg(), w = WD[l]; if (!night) return l === 'he' ? 'יום ' + w[n % 7] : w[n % 7]; if (l === 'he') return 'ליל ' + w[n % 7]; const p = (n + 6) % 7; return p === 6 ? _('למוצאי שבת').replace(/^ל/, '') : l === 'en' ? w[p] + ' night' : w[p] + ' ביינאכט'; };
const engDate = n => { const d = Day.fromRd(n), l = lg(), m = MO[l][d.m - 1]; return l === 'en' ? `${m} ${d.d}, ${d.y}` : `${d.d} ${l === 'he' ? 'ב' : ''}${m} ${d.y}`; };
const mon3 = n => { const m = MO[lg()][Day.fromRd(n).m - 1]; return m.length > 4 ? m.slice(0, 3) + (LNG === 'en' ? '' : '׳') : m; };
const hebDate = (h, y) => G(h.d) + ' ' + _(Day.name(h)) + (y ? ' ' + (LNG === 'en' ? h.y : Day.gem(h.y % 1000)) : '');
const feast = x => { const m = x.match(/^חנוכה, יום (.)\S*( · .*)?$/); return m ? _('יום {0} של חנוכה', G('אבגדהוזח'.indexOf(m[1]) + 1)) + (m[2] ? ' · ' + _('ראש חודש') : '') : _(x); };
