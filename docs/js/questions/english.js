// English words with their Arabic meaning. Each line: word | meaning | example | its translation.
// WORDS is grouped by kind of word and then by level 1 to 3, so the wrong answers come from words
// like the asked one. Words of one line in NOT_TOGETHER have meanings too close to share a question.
export const WORDS = {
  noun: [
`
bridge|جسر|We walked across the bridge.|مشينا فوق الجسر.
kitchen|مطبخ|Dad is cooking in the kitchen.|بابا يطبخ في المطبخ.
river|نهر|The boat moved slowly down the river.|تحرك القارب ببطء في النهر.
neighbour|جار|Our neighbour has a big garden.|جارنا عنده حديقة كبيرة.
mirror|مرآة|She looked at herself in the mirror.|نظرت إلى نفسها في المرآة.
pillow|مخدة|He put his head on the pillow and slept.|وضع رأسه على المخدة ونام.
blanket|بطانية|The baby is under a warm blanket.|الطفل تحت بطانية دافئة.
key|مفتاح|I lost the key to my car.|ضيعت مفتاح سيارتي.
window|شباك|Please open the window.|افتح الشباك من فضلك.
ceiling|سقف|There is a lamp on the ceiling.|يوجد مصباح في السقف.
floor|أرضية|The cat is sleeping on the floor.|القطة نائمة على الأرضية.
wall|حائط|We painted the wall blue.|صبغنا الحائط باللون الأزرق.
roof|سطح البيت|Rain was falling on the roof.|كان المطر ينزل على سطح البيت.
stairs|درج|She ran up the stairs.|صعدت الدرج راكضة.
bottle|قنينة|There is a bottle of water in the bag.|توجد قنينة ماء في الحقيبة.
spoon|ملعقة|I need a spoon for my soup.|أحتاج ملعقة للشوربة.
knife|سكين|Be careful, the knife is sharp.|انتبه، السكين حادة.
plate|صحن|He put the rice on my plate.|وضع الرز في صحني.
salt|ملح|This food needs a little salt.|هذا الأكل يحتاج قليلاً من الملح.
sugar|سكر|Do not put too much sugar in it.|لا تضع فيه سكراً كثيراً.
butter|زبدة|He put butter on the bread.|وضع زبدة على الخبز.
honey|عسل|Bees make honey.|النحل يصنع العسل.
onion|بصل|Cutting an onion makes me cry.|تقطيع البصل يجعلني أبكي.
garlic|ثوم|This sauce has too much garlic.|هذه الصلصة فيها ثوم كثير.
potato|بطاطا|He ate a hot potato.|أكل بطاطا حارة.
watermelon|رقي (بطيخ أحمر)|Cold watermelon is great in summer.|الرقي البارد رائع في الصيف.
grape|عنب|She gave me a green grape.|أعطتني حبة عنب خضراء.
lemon|ليمون|Add some lemon to the salad.|أضف بعض الليمون إلى السلطة.
sheep|خروف|The farmer lost one sheep.|فقد الفلاح خروفاً واحداً.
horse|حصان|The horse ran very fast.|ركض الحصان بسرعة كبيرة.
duck|بطة|A duck is swimming in the lake.|بطة تسبح في البحيرة.
rabbit|أرنب|The rabbit is eating a carrot.|الأرنب يأكل جزرة.
bird|طير|A small bird is singing outside.|طير صغير يغني في الخارج.
fish|سمك|We ate fish for lunch.|أكلنا سمكاً على الغداء.
butterfly|فراشة|A yellow butterfly landed on the flower.|حطت فراشة صفراء على الوردة.
ant|نملة|An ant can carry heavy things.|تستطيع النملة حمل أشياء ثقيلة.
snake|أفعى|He saw a long snake in the grass.|رأى أفعى طويلة في العشب.
tree|شجرة|We sat under a big tree.|جلسنا تحت شجرة كبيرة.
leaf|ورقة شجر|A yellow leaf fell from the tree.|سقطت ورقة صفراء من الشجرة.
cloud|غيمة|There is not one cloud in the sky.|لا توجد غيمة واحدة في السماء.
rain|مطر|The rain stopped an hour ago.|توقف المطر قبل ساعة.
snow|ثلج|Children love playing in the snow.|يحب الأطفال اللعب في الثلج.
moon|قمر|The moon is bright tonight.|القمر مضيء هذه الليلة.
star|نجمة|I can see a star above the house.|أستطيع رؤية نجمة فوق البيت.
sea|بحر|We swam in the sea.|سبحنا في البحر.
island|جزيرة|They live on a small island.|يعيشون في جزيرة صغيرة.
beach|شاطئ|The children are playing on the beach.|الأطفال يلعبون على الشاطئ.
street|شارع|This street is very quiet.|هذا الشارع هادئ جداً.
village|قرية|My grandfather was born in a village.|ولد جدي في قرية.
city|مدينة|Baghdad is a big city.|بغداد مدينة كبيرة.
market|سوق|She buys vegetables from the market.|تشتري الخضروات من السوق.
hospital|مستشفى|The ambulance took him to the hospital.|أخذته سيارة الإسعاف إلى المستشفى.
airport|مطار|Our plane leaves from the new airport.|طائرتنا تغادر من المطار الجديد.
library|مكتبة عامة|I study at the library every Sunday.|أدرس في المكتبة العامة كل أحد.
farm|مزرعة|They have ten cows on their farm.|عندهم عشر بقرات في مزرعتهم.
teacher|معلم|The teacher asked an easy question.|سأل المعلم سؤالاً سهلاً.
nurse|ممرضة|The nurse gave me my medicine.|أعطتني الممرضة دوائي.
driver|سائق|The driver stopped at the red light.|توقف السائق عند الضوء الأحمر.
farmer|فلاح|The farmer wakes up before the sun.|يستيقظ الفلاح قبل الشمس.
baker|خباز|The baker makes fresh bread every morning.|يصنع الخباز خبزاً طازجاً كل صباح.
friend|صديق|My best friend lives near me.|أعز صديق لي يسكن قربي.
grandmother|جدة|My grandmother tells wonderful stories.|جدتي تحكي قصصاً رائعة.
uncle|عم أو خال|My uncle works in Basra.|عمي يعمل في البصرة.
guest|ضيف|We have a guest for dinner.|عندنا ضيف على العشاء.
child|طفل|The child is laughing.|الطفل يضحك.
hair|شعر الراس|She has long black hair.|شعرها أسود طويل.
finger|إصبع|I cut my finger.|جرحت إصبعي.
knee|ركبة|He hurt his knee in the game.|أصيبت ركبته في المباراة.
shoulder|كتف|The bird sat on his shoulder.|وقف الطير على كتفه.
tooth|سن|The dentist fixed my tooth.|أصلح الطبيب سني.
tongue|لسان|The hot soup burned my tongue.|الشوربة الحارة حرقت لساني.
heart|قلب|My heart is beating fast.|قلبي يدق بسرعة.
shirt|قميص|He is wearing a white shirt.|يلبس قميصاً أبيض.
shoes|حذاء|Take off your shoes at the door.|اخلع حذاءك عند الباب.
hat|قبعة|The wind took my hat.|أخذت الريح قبعتي.
umbrella|مظلة|Take an umbrella, it is raining.|خذ مظلة، إنها تمطر.
glasses|نظارات|I cannot read without my glasses.|لا أستطيع القراءة بدون نظاراتي.
ring|خاتم|He gave her a gold ring.|أعطاها خاتماً من ذهب.
gift|هدية|This gift is for my mother.|هذه الهدية لأمي.
letter|رسالة|She wrote a letter to her friend.|كتبت رسالة إلى صديقتها.
pen|قلم حبر|Can I use your pen?|هل يمكنني استخدام قلمك؟
page|صفحة|Open your book at page ten.|افتح كتابك على الصفحة العاشرة.
story|قصة|He told us a funny story.|حكى لنا قصة مضحكة.
picture|صورة|There is a picture of my family on the wall.|توجد صورة عائلتي على الحائط.
lesson|درس|Today's lesson was very short.|كان درس اليوم قصيراً جداً.
answer|جواب|I know the answer.|أعرف الجواب.
week|أسبوع|I will see you next week.|سأراك الأسبوع القادم.
month|شهر|He was sick for a month.|كان مريضاً لمدة شهر.
winter|شتاء|The nights are long in winter.|الليالي طويلة في الشتاء.
autumn|خريف|Leaves fall in autumn.|تسقط الأوراق في الخريف.
morning|صباح|I run in the park every morning.|أركض في الحديقة كل صباح.
train|قطار|The train is late today.|القطار متأخر اليوم.
bicycle|دراجة هوائية|He goes to school by bicycle.|يذهب إلى المدرسة بالدراجة الهوائية.
ship|سفينة|The ship crossed the ocean.|عبرت السفينة المحيط.
ticket|تذكرة|I bought a ticket for the match.|اشتريت تذكرة للمباراة.
money|مال|He saved his money for a year.|ادخر ماله لمدة سنة.
clock|ساعة حائط|The clock on the wall is broken.|الساعة على الحائط معطلة.
candle|شمعة|She lit a candle in the dark room.|أشعلت شمعة في الغرفة المظلمة.
soap|صابون|Wash your hands with soap.|اغسل يديك بالصابون.
towel|منشفة|Can you give me a clean towel?|هل تعطيني منشفة نظيفة؟
broom|مكنسة|He cleaned the floor with a broom.|نظف الأرضية بمكنسة.
needle|إبرة|She fixed the button with a needle.|ثبتت الزر بإبرة.
bread|خبز|I eat bread with every meal.|آكل الخبز مع كل وجبة.
cheese|جبن|She ate bread and cheese.|أكلت خبزاً وجبناً.
egg|بيضة|I had an egg for breakfast.|أكلت بيضة في الفطور.
apple|تفاحة|He ate a red apple.|أكل تفاحة حمراء.
milk|حليب|The cat drinks milk.|القطة تشرب الحليب.
rice|رز|We eat rice almost every day.|نأكل الرز كل يوم تقريباً.
meat|لحم|This meat needs an hour in the oven.|يحتاج هذا اللحم ساعة في الفرن.
chicken|دجاج|We ordered chicken and salad.|طلبنا دجاجاً وسلطة.
cucumber|خيار|Slice the cucumber for the salad.|قطّع الخيار للسلطة.
carrot|جزر|The soup has carrot and potato in it.|في الشوربة جزر وبطاطا.
door|باب|Someone is at the door.|شخص ما عند الباب.
chair|كرسي|Sit on this chair.|اجلس على هذا الكرسي.
bed|سرير|My bed is next to the window.|سريري بجانب الشباك.
lamp|مصباح|Turn on the lamp, please.|شغّل المصباح من فضلك.
fridge|ثلاجة|The juice is in the fridge.|العصير في الثلاجة.
scissors|مقص|Cut the paper with scissors.|اقطع الورقة بالمقص.
box|صندوق|There is a box under the table.|يوجد صندوق تحت الطاولة.
wallet|محفظة|He left his wallet at home.|نسي محفظته في البيت.
bag|حقيبة|Her bag is full of books.|حقيبتها مليئة بالكتب.
dress|فستان|She bought a green dress.|اشترت فستاناً أخضر.
trousers|بنطلون|These trousers are too long.|هذا البنطلون طويل جداً.
belt|حزام|He needs a belt for these trousers.|يحتاج حزاماً لهذا البنطلون.
gloves|قفازات|Wear gloves, it is freezing.|البس قفازات، الجو متجمد.
doctor|طبيب|The doctor looked at my knee.|فحص الطبيب ركبتي.
student|طالب|Every student has a book.|لكل طالب كتاب.
police|شرطة|The police stopped the car.|أوقفت الشرطة السيارة.
king|ملك|The king lived in a palace.|عاش الملك في قصر.
daughter|ابنة|Their daughter is five years old.|ابنتهم عمرها خمس سنوات.
wife|زوجة|His wife is a doctor.|زوجته طبيبة.
face|وجه|Wash your face with cold water.|اغسل وجهك بماء بارد.
nose|أنف|The clown has a red nose.|للمهرج أنف أحمر.
ear|أذن|He said it in my ear.|قالها في أذني.
mouth|فم|Open your mouth.|افتح فمك.
neck|رقبة|The giraffe has a long neck.|للزرافة رقبة طويلة.
elbow|كوع|I hit my elbow on the table.|ضربت كوعي بالطاولة.
stone|حجر|He threw a stone into the lake.|رمى حجراً في البحيرة.
sand|رمل|There is sand in my shoes.|يوجد رمل في حذائي.
sun|شمس|The sun rises in the east.|تشرق الشمس من الشرق.
wind|ريح|The wind closed the door.|أغلقت الريح الباب.
fire|نار|They sat around the fire.|جلسوا حول النار.
lake|بحيرة|The lake is frozen in January.|تكون البحيرة متجمدة في كانون الثاني.
garden|حديقة|She grows roses in her garden.|تزرع الورود في حديقتها.
flower|وردة|He picked a flower for his mother.|قطف وردة لأمه.
grass|عشب|The cows are eating grass.|الأبقار تأكل العشب.
cow|بقرة|The cow gives us milk.|تعطينا البقرة الحليب.
goat|معزة|The goat climbed the rock.|تسلقت المعزة الصخرة.
camel|جمل|A camel can live without water for days.|يستطيع الجمل أن يعيش أياماً بدون ماء.
lion|أسد|The lion sleeps in the shade.|ينام الأسد في الظل.
elephant|فيل|The elephant drinks with its trunk.|يشرب الفيل بخرطومه.
monkey|قرد|The monkey stole my banana.|سرق القرد موزتي.
mouse|فأر|A mouse ran under the bed.|ركض فأر تحت السرير.
spider|عنكبوت|There is a spider on the wall.|يوجد عنكبوت على الحائط.
`,
`
advice|نصيحة|My father gave me good advice.|أعطاني أبي نصيحة جيدة.
habit|عادة|Reading before bed is a good habit.|القراءة قبل النوم عادة جيدة.
journey|رحلة|The journey took two days.|استغرقت الرحلة يومين.
purpose|غرض|The purpose of this tool is simple.|الغرض من هذه الأداة بسيط.
opinion|رأي|What is your opinion about this film?|ما رأيك في هذا الفيلم؟
decision|قرار|It was a hard decision.|كان قراراً صعباً.
experience|خبرة|She has ten years of experience.|لديها خبرة عشر سنوات.
knowledge|معرفة|His knowledge of history is amazing.|معرفته بالتاريخ مذهلة.
mistake|خطأ|Everyone makes a mistake sometimes.|كل شخص يرتكب خطأ أحياناً.
success|نجاح|Hard work is the key to success.|العمل الجاد مفتاح النجاح.
failure|فشل|Failure can teach you a lot.|الفشل يمكن أن يعلمك الكثير.
effort|جهد|This job needs a lot of effort.|هذا العمل يحتاج جهداً كبيراً.
goal|هدف|My goal is to read ten books this year.|هدفي أن أقرأ عشرة كتب هذه السنة.
dream|حلم|I had a strange dream last night.|رأيت حلماً غريباً الليلة الماضية.
promise|وعد|He kept his promise.|أوفى بوعده.
secret|سر|Can you keep a secret?|هل تستطيع أن تحفظ سراً؟
truth|حقيقة|Tell me the truth.|قل لي الحقيقة.
lie|كذبة|That story is a lie.|تلك القصة كذبة.
fear|خوف|He has a fear of dogs.|لديه خوف من الكلاب.
anger|غضب|She could not hide her anger.|لم تستطع أن تخفي غضبها.
joy|فرح|Her face was full of joy.|كان وجهها مليئاً بالفرح.
pain|ألم|I feel pain in my back.|أشعر بألم في ظهري.
health|صحة|Walking is good for your health.|المشي مفيد لصحتك.
disease|مرض|This disease attacks the lungs.|هذا المرض يصيب الرئتين.
medicine|دواء|Take this medicine after meals.|خذ هذا الدواء بعد الأكل.
injury|إصابة|The player left because of an injury.|خرج اللاعب بسبب إصابة.
blood|دم|The heart moves blood around the body.|القلب يحرك الدم في الجسم.
bone|عظم|He broke a bone in his hand.|كسر عظماً في يده.
skin|جلد|The sun can burn your skin.|يمكن للشمس أن تحرق جلدك.
brain|دماغ|The brain needs sleep.|يحتاج الدماغ إلى النوم.
lung|رئة|The doctor listened to my left lung.|فحص الطبيب رئتي اليسرى.
stomach|معدة|I have a pain in my stomach.|عندي ألم في معدتي.
breath|نَفَس|Take a deep breath.|خذ نفساً عميقاً.
weather|طقس|The weather changes quickly here.|يتغير الطقس بسرعة هنا.
storm|عاصفة|The storm broke many trees.|كسرت العاصفة أشجاراً كثيرة.
flood|فيضان|The flood covered the fields.|غطى الفيضان الحقول.
earthquake|زلزال|The earthquake lasted one minute.|استمر الزلزال دقيقة واحدة.
drought|جفاف|The drought killed the crops.|قتل الجفاف المحاصيل.
desert|صحراء|Few plants grow in the desert.|قليل من النباتات ينمو في الصحراء.
forest|غابة|We got lost in the forest.|ضعنا في الغابة.
valley|وادي|A river runs through the valley.|يجري نهر عبر الوادي.
hill|تل|The castle is on a hill.|القلعة فوق تل.
cave|كهف|Bats live in that cave.|تعيش الخفافيش في ذلك الكهف.
shore|ساحل|The waves pushed the boat to the shore.|دفعت الأمواج القارب إلى الساحل.
wave|موجة|A big wave hit the boat.|ضربت موجة كبيرة القارب.
soil|تربة|These flowers need good soil.|هذه الزهور تحتاج تربة جيدة.
seed|بذرة|Every tree starts as a small seed.|كل شجرة تبدأ بذرة صغيرة.
root|جذر|The root takes water from the ground.|يأخذ الجذر الماء من الأرض.
branch|غصن|A bird is sitting on the branch.|يقف طير على الغصن.
crop|محصول|Wheat is an important crop.|القمح محصول مهم.
wheat|قمح|Bread is made from wheat.|يُصنع الخبز من القمح.
wool|صوف|This coat is made of wool.|هذا المعطف مصنوع من الصوف.
cotton|قطن|I prefer cotton shirts in summer.|أفضل قمصان القطن في الصيف.
leather|جلد طبيعي|He bought a leather belt.|اشترى حزاماً من الجلد الطبيعي.
gold|ذهب|Gold is a soft metal.|الذهب معدن لين.
silver|فضة|She wears a silver chain.|تلبس سلسلة من الفضة.
iron|حديد|The gate is made of iron.|البوابة مصنوعة من الحديد.
wood|خشب|This table is made of wood.|هذه الطاولة مصنوعة من الخشب.
tool|أداة|A hammer is a useful tool.|المطرقة أداة مفيدة.
hammer|مطرقة|Hit the nail with a hammer.|اضرب المسمار بالمطرقة.
ladder|سلّم نقّال|He climbed the ladder to the roof.|صعد السلم إلى السطح.
rope|حبل|Tie the boat with a rope.|اربط القارب بحبل.
engine|محرك|The engine is making a strange noise.|المحرك يصدر صوتاً غريباً.
wheel|عجلة|One wheel of the cart is broken.|إحدى عجلات العربة مكسورة.
fuel|وقود|The car ran out of fuel.|نفد وقود السيارة.
speed|سرعة|The speed of light is very high.|سرعة الضوء عالية جداً.
distance|مسافة|The distance between the two cities is short.|المسافة بين المدينتين قصيرة.
weight|وزن|He lost weight last year.|نقص وزنه السنة الماضية.
height|ارتفاع|What is the height of that tower?|ما ارتفاع ذلك البرج؟
shape|شكل|The cake has the shape of a heart.|الكعكة على شكل قلب.
size|حجم|These boxes are the same size.|هذه الصناديق بنفس الحجم.
border|حدود|They crossed the border at night.|عبروا الحدود في الليل.
government|حكومة|The government built new roads.|بنت الحكومة طرقاً جديدة.
law|قانون|The law protects everyone.|القانون يحمي الجميع.
judge|قاضٍ|The judge listened to both sides.|استمع القاضي إلى الطرفين.
lawyer|محامي|She called her lawyer.|اتصلت بمحاميها.
thief|لص|The thief ran away with the bag.|هرب اللص بالحقيبة.
prison|سجن|He spent two years in prison.|قضى سنتين في السجن.
crime|جريمة|Stealing is a crime.|السرقة جريمة.
army|جيش|He joined the army at twenty.|انضم إلى الجيش في العشرين.
soldier|جندي|The soldier wrote to his family.|كتب الجندي إلى عائلته.
enemy|عدو|The enemy attacked at dawn.|هجم العدو عند الفجر.
war|حرب|The war ended in 1918.|انتهت الحرب سنة 1918.
peace|سلام|People want to live in peace.|يريد الناس العيش في سلام.
freedom|حرية|They fought for their freedom.|قاتلوا من أجل حريتهم.
citizen|مواطن|Every citizen has the right to vote.|لكل مواطن حق التصويت.
society|مجتمع|Schools play a big role in society.|للمدارس دور كبير في المجتمع.
education|تعليم|Education opens many doors.|التعليم يفتح أبواباً كثيرة.
exam|امتحان|I passed the exam.|نجحت في الامتحان.
degree|شهادة جامعية|She has a degree in physics.|لديها شهادة جامعية في الفيزياء.
science|علم|Science answers many questions.|العلم يجيب عن أسئلة كثيرة.
language|لغة|Arabic is a rich language.|العربية لغة غنية.
sentence|جملة|Write a sentence with this word.|اكتب جملة بهذه الكلمة.
dictionary|قاموس|Look it up in the dictionary.|ابحث عنها في القاموس.
newspaper|جريدة|My grandfather reads the newspaper daily.|يقرأ جدي الجريدة يومياً.
news|أخبار|I heard the good news.|سمعت الأخبار الجيدة.
writer|كاتب|He is my favourite writer.|هو كاتبي المفضل.
poem|قصيدة|She learned the poem by heart.|حفظت القصيدة عن ظهر قلب.
novel|رواية|This novel has three hundred pages.|هذه الرواية من ثلاثمئة صفحة.
audience|جمهور|The audience clapped for ten minutes.|صفق الجمهور عشر دقائق.
stage|مسرح (خشبة)|The singer walked onto the stage.|صعد المغني إلى خشبة المسرح.
player|لاعب|The best player scored twice.|سجل أفضل لاعب هدفين.
race|سباق|She won the race easily.|فازت بالسباق بسهولة.
prize|جائزة|He won first prize.|فاز بالجائزة الأولى.
price|سعر|The price went up again.|ارتفع السعر مرة أخرى.
customer|زبون|The customer asked for a smaller size.|طلب الزبون حجماً أصغر.
company|شركة|He works for a large company.|يعمل في شركة كبيرة.
employee|موظف|Every employee gets a day off.|يحصل كل موظف على يوم إجازة.
salary|راتب|Her salary is paid monthly.|يُدفع راتبها شهرياً.
debt|دَين|He paid his debt in full.|سدد دَينه بالكامل.
profit|ربح|The shop made a good profit.|حقق المحل ربحاً جيداً.
tax|ضريبة|There is a tax on imported cars.|توجد ضريبة على السيارات المستوردة.
factory|مصنع|The factory makes glass.|المصنع ينتج الزجاج.
office|مكتب|My office is on the third floor.|مكتبي في الطابق الثالث.
meeting|اجتماع|The meeting starts at ten.|يبدأ الاجتماع في العاشرة.
passport|جواز سفر|You need a passport to travel.|تحتاج جواز سفر حتى تسافر.
luggage|أمتعة|Our luggage did not arrive.|لم تصل أمتعتنا.
passenger|راكب|Every passenger must wear a belt.|يجب على كل راكب ربط الحزام.
accident|حادث|There was an accident on the road.|وقع حادث على الطريق.
tourist|سائح|A tourist asked me the way.|سألني سائح عن الطريق.
wedding|عرس|Two hundred people came to the wedding.|حضر العرس مئتا شخص.
funeral|جنازة|Hundreds walked in the funeral.|مشى المئات في الجنازة.
birth|ولادة|They celebrated the birth of their son.|احتفلوا بولادة ابنهم.
childhood|طفولة|He spent his childhood in Mosul.|قضى طفولته في الموصل.
age|عمر|What is the age of this tree?|كم عمر هذه الشجرة؟
century|قرن|The bridge was built a century ago.|بُني الجسر قبل قرن.
future|مستقبل|Nobody knows the future.|لا أحد يعرف المستقبل.
past|ماضٍ|Leave the past behind you.|اترك الماضي خلفك.
reason|سبب|There is a reason for everything.|يوجد سبب لكل شيء.
result|نتيجة|The result surprised everyone.|فاجأت النتيجة الجميع.
solution|حل|We found a simple solution.|وجدنا حلاً بسيطاً.
choice|اختيار|You made the right choice.|قمت بالاختيار الصحيح.
chance|فرصة|Give him another chance.|أعطه فرصة أخرى.
luck|حظ|I wish you good luck.|أتمنى لك حظاً سعيداً.
silence|صمت|There was silence in the room.|كان هناك صمت في الغرفة.
noise|ضوضاء|The noise woke the baby.|أيقظت الضوضاء الطفل.
shadow|ظل|The tree has a long shadow.|للشجرة ظل طويل.
smell|رائحة|I love the smell of rain.|أحب رائحة المطر.
taste|طعم|I like the taste of mint.|أحب طعم النعناع.
dust|غبار|There was dust on every shelf.|كان الغبار على كل رف.
shelf|رف|Put the book on the shelf.|ضع الكتاب على الرف.
drawer|جرّار|The scissors are in the drawer.|المقص في الجرّار.
curtain|ستارة|She closed the curtain.|أغلقت الستارة.
carpet|سجادة|We bought a red carpet.|اشترينا سجادة حمراء.
pocket|جيب|He put the coin in his pocket.|وضع العملة في جيبه.
sleeve|كُمّ|There is a hole in my sleeve.|يوجد ثقب في كُمّي.
bee|نحلة|A bee landed on the flower.|حطت نحلة على الوردة.
frog|ضفدع|The frog jumped into the water.|قفز الضفدع في الماء.
eagle|نسر|An eagle can see from very far.|يستطيع النسر أن يرى من بعيد جداً.
owl|بومة|The owl hunts at night.|تصطاد البومة في الليل.
wolf|ذئب|A wolf howled in the distance.|عوى ذئب من بعيد.
whale|حوت|The blue whale is the largest animal.|الحوت الأزرق أكبر الحيوانات.
turtle|سلحفاة|The turtle hides inside its shell.|تختبئ السلحفاة داخل صدفتها.
feather|ريشة|A white feather fell on the ground.|سقطت ريشة بيضاء على الأرض.
nest|عش|There are three eggs in the nest.|توجد ثلاث بيضات في العش.
wing|جناح|The bird hurt its wing.|أصاب الطير جناحه.
tail|ذيل|The dog moved its tail happily.|حرك الكلب ذيله بفرح.
thunder|رعد|The thunder scared the children.|أخاف الرعد الأطفال.
lightning|برق|Lightning lit up the sky.|أضاء البرق السماء.
ability|قدرة|She has the ability to learn fast.|لديها قدرة على التعلم بسرعة.
address|عنوان السكن|Write your address here.|اكتب عنوان سكنك هنا.
agreement|اتفاق|The two countries signed an agreement.|وقّع البلدان اتفاقاً.
ambulance|سيارة إسعاف|Call an ambulance quickly!|اتصل بسيارة إسعاف بسرعة!
appointment|موعد|I have an appointment with the dentist.|عندي موعد مع طبيب الأسنان.
architect|مهندس معماري|The architect drew the new library.|رسم المهندس المعماري المكتبة الجديدة.
arrow|سهم|The arrow hit the tree.|أصاب السهم الشجرة.
artist|فنان|The artist painted my face.|رسم الفنان وجهي.
ash|رماد|Only ash was left after the fire.|لم يبقَ بعد النار إلا الرماد.
attention|انتباه|Pay attention to the teacher.|أعطِ انتباهك للمعلم.
balance|توازن|He lost his balance and fell.|فقد توازنه وسقط.
bandage|ضمادة|Put a bandage on the cut.|ضع ضمادة على الجرح.
battle|معركة|The battle lasted three days.|استمرت المعركة ثلاثة أيام.
beard|لحية|My grandfather has a white beard.|لجدي لحية بيضاء.
behaviour|سلوك|His behaviour in class is good.|سلوكه في الصف جيد.
belief|اعتقاد|It is a common belief in our town.|هذا اعتقاد شائع في بلدتنا.
bell|جرس|The bell rings at eight.|يدق الجرس في الثامنة.
benefit|فائدة|What is the benefit of this exercise?|ما فائدة هذا التمرين؟
bill|فاتورة|The electricity bill was high.|كانت فاتورة الكهرباء عالية.
bowl|إناء عميق|She gave me a bowl of soup.|أعطتني إناء شوربة.
bucket|سطل|Fill the bucket with water.|املأ السطل بالماء.
building|بناية|That building has twenty floors.|في تلك البناية عشرون طابقاً.
button|زر|One button is missing from my shirt.|زر واحد ناقص من قميصي.
cage|قفص|The bird flew out of its cage.|طار الطير من قفصه.
capital|عاصمة|Baghdad is the capital of Iraq.|بغداد عاصمة العراق.
carpenter|نجار|The carpenter made us a new door.|صنع لنا النجار باباً جديداً.
chain|سلسلة|The dog is on a chain.|الكلب مربوط بسلسلة.
cheek|خد|He kissed the baby on the cheek.|قبّل الطفل على خده.
chest|صدر|He felt a pain in his chest.|شعر بألم في صدره.
chimney|مدخنة|Smoke came out of the chimney.|خرج الدخان من المدخنة.
climate|مناخ|The climate here is hot and dry.|المناخ هنا حار وجاف.
coin|عملة معدنية|He found an old coin in the garden.|وجد عملة معدنية قديمة في الحديقة.
collar|ياقة|The collar of his shirt is dirty.|ياقة قميصه وسخة.
conversation|محادثة|We had a long conversation.|دارت بيننا محادثة طويلة.
corner|زاوية|There is a chair in the corner.|يوجد كرسي في الزاوية.
cost|كلفة|The cost of the trip was low.|كانت كلفة الرحلة قليلة.
crowd|حشد|A crowd gathered outside the shop.|تجمع حشد أمام المحل.
crown|تاج|The queen wore a gold crown.|لبست الملكة تاجاً ذهبياً.
culture|ثقافة|I want to learn about your culture.|أريد أن أتعلم عن ثقافتك.
damage|ضرر|The storm caused a lot of damage.|سببت العاصفة ضرراً كبيراً.
danger|خطر|The ship was in danger.|كانت السفينة في خطر.
death|موت|He is not afraid of death.|هو لا يخاف من الموت.
desk|طاولة كتابة|Her computer is on the desk.|حاسوبها على طاولة الكتابة.
detail|تفصيل|Tell me every detail.|احكِ لي كل تفصيل.
donkey|حمار|The donkey carried the bags.|حمل الحمار الأكياس.
dough|عجين|Leave the dough to rest for an hour.|اترك العجين يرتاح ساعة.
edge|حافة|Do not stand near the edge.|لا تقف قرب الحافة.
electricity|كهرباء|The electricity went off again.|انقطعت الكهرباء مرة أخرى.
elevator|مصعد|The elevator is out of order.|المصعد معطل.
entrance|مدخل|Meet me at the entrance.|لاقني عند المدخل.
environment|بيئة|Plastic harms the environment.|البلاستيك يضر البيئة.
event|حدث|The match was the biggest event of the year.|كانت المباراة أكبر حدث في السنة.
evidence|أدلة|There was no evidence against him.|لم تكن هناك أدلة ضده.
example|مثال|Give me an example.|أعطني مثالاً.
eyebrow|حاجب|He raised one eyebrow.|رفع حاجباً واحداً.
fence|سياج|The horse jumped over the fence.|قفز الحصان فوق السياج.
fever|حمّى|The child has a high fever.|عند الطفل حمى عالية.
fist|قبضة اليد|He hit the table with his fist.|ضرب الطاولة بقبضة يده.
flag|علم الدولة|The flag has three colours.|في علم الدولة ثلاثة ألوان.
flour|طحين|Mix the flour with water.|اخلط الطحين مع الماء.
fog|ضباب|The planes stopped because of the fog.|توقفت الطائرات بسبب الضباب.
forehead|جبين|There was sweat on his forehead.|كان العرق على جبينه.
fountain|نافورة|Children play around the fountain.|يلعب الأطفال حول النافورة.
friendship|صداقة|Our friendship is twenty years old.|عمر صداقتنا عشرون سنة.
furniture|أثاث|We bought furniture for the new flat.|اشترينا أثاثاً للشقة الجديدة.
generation|جيل|Each generation has its own music.|لكل جيل موسيقاه.
ghost|شبح|She says she saw a ghost.|تقول إنها رأت شبحاً.
giant|عملاق|The giant lived in a castle.|عاش العملاق في قلعة.
glue|صمغ|Fix the paper with glue.|ثبّت الورق بالصمغ.
gun|سلاح ناري|The guard carries a gun.|يحمل الحارس سلاحاً نارياً.
heat|حرارة|The heat in July is terrible.|الحرارة في تموز فظيعة.
hero|بطل|He became a hero after the fire.|أصبح بطلاً بعد الحريق.
hole|ثقب|There is a hole in the bucket.|يوجد ثقب في السطل.
holiday|عطلة|We are going north for the holiday.|سنذهب إلى الشمال في العطلة.
horn|قرن حيوان|The goat has a broken horn.|للمعزة قرن مكسور.
hunger|جوع|He was weak from hunger.|كان ضعيفاً من الجوع.
imagination|خيال|Children have a wonderful imagination.|عند الأطفال خيال رائع.
insect|حشرة|A strange insect sat on the leaf.|وقفت حشرة غريبة على الورقة.
instrument|آلة موسيقية|The oud is a musical instrument.|العود آلة موسيقية.
invitation|بطاقة دعوة|I got an invitation to the wedding.|وصلتني بطاقة دعوة إلى العرس.
jewellery|مجوهرات|She keeps her jewellery in a box.|تحفظ مجوهراتها في صندوق.
joke|نكتة|Nobody laughed at his joke.|لم يضحك أحد على نكتته.
justice|عدالة|The people asked for justice.|طالب الناس بالعدالة.
kidney|كلية (عضو)|She gave her brother a kidney.|أعطت أخاها كلية.
kingdom|مملكة|The kingdom was rich and strong.|كانت المملكة غنية وقوية.
knot|عقدة|I cannot open this knot.|لا أستطيع أن أفك هذه العقدة.
leader|قائد|The team needs a new leader.|يحتاج الفريق قائداً جديداً.
lid|غطاء|Put the lid on the pot.|ضع الغطاء على القدر.
lip|شفة|He bit his lip.|عضّ شفته.
liver|كبد|The liver cleans the blood.|ينظف الكبد الدم.
lock|قفل|We changed the lock on the door.|غيّرنا قفل الباب.
loss|خسارة|The loss of his job was hard.|كانت خسارة عمله صعبة.
map|خريطة|Show me your village on the map.|أرني قريتك على الخريطة.
memory|ذاكرة|My grandmother has a strong memory.|لجدتي ذاكرة قوية.
message|رسالة قصيرة|I left you a message on your phone.|تركت لك رسالة قصيرة على هاتفك.
minister|وزير|The minister opened the new hospital.|افتتح الوزير المستشفى الجديد.
miracle|معجزة|It is a miracle that he is alive.|بقاؤه حياً معجزة.
mosquito|بعوضة|A mosquito bit me last night.|لدغتني بعوضة الليلة الماضية.
mud|طين|His boots were covered in mud.|كان حذاؤه مغطى بالطين.
muscle|عضلة|He hurt a muscle in his leg.|أصيبت عضلة في ساقه.
nail|مسمار|Hang the picture on that nail.|علّق الصورة على ذلك المسمار.
nature|طبيعة|We spent the day in nature.|قضينا اليوم في الطبيعة.
oven|فرن|The bread is in the oven.|الخبز في الفرن.
owner|مالك|Who is the owner of this car?|من مالك هذه السيارة؟
path|ممر|The path goes through the garden.|يمر الممر عبر الحديقة.
pepper|فلفل|Add salt and pepper.|أضف الملح والفلفل.
permission|إذن|You need permission to enter.|تحتاج إذناً للدخول.
pharmacy|صيدلية|The pharmacy is open all night.|الصيدلية مفتوحة طول الليل.
pigeon|حمامة|A pigeon landed on the window.|حطت حمامة على الشباك.
poet|شاعر|Al-Mutanabbi was a great poet.|كان المتنبي شاعراً عظيماً.
poison|سمّ|This poison kills rats.|هذا السم يقتل الجرذان.
population|عدد السكان|The population of the city is growing.|عدد سكان المدينة يزداد.
pot|قدر الطبخ|The pot is full of soup.|القدر مليء بالشوربة.
power|قوة|The king lost his power.|فقد الملك قوته.
prisoner|سجين|The prisoner dug a tunnel.|حفر السجين نفقاً.
proof|إثبات|Do you have proof of that?|هل عندك إثبات على ذلك؟
queen|ملكة|The queen spoke to the crowd.|تكلمت الملكة مع الحشد.
rainbow|قوس قزح|We saw a rainbow after the rain.|رأينا قوس قزح بعد المطر.
receipt|وصل الشراء|Keep the receipt.|احتفظ بوصل الشراء.
religion|دين (عقيدة)|People of every religion live here.|يعيش هنا ناس من كل دين.
risk|مخاطرة|It is a big risk.|إنها مخاطرة كبيرة.
rubbish|نفايات|Take out the rubbish, please.|أخرج النفايات من فضلك.
sail|شراع|The boat has a white sail.|للقارب شراع أبيض.
scar|ندبة|He has a scar on his chin.|عنده ندبة على ذقنه.
season|فصل من السنة|Spring is my favourite season.|الربيع فصلي المفضل.
servant|خادم|The servant opened the gate.|فتح الخادم البوابة.
shop|دكان|The shop sells bread and milk.|يبيع الدكان الخبز والحليب.
sign|لافتة|The sign says "no parking".|تقول اللافتة: ممنوع الوقوف.
skill|مهارة|Cooking is a useful skill.|الطبخ مهارة مفيدة.
smoke|دخان|Smoke filled the room.|ملأ الدخان الغرفة.
square|مربع|Draw a square on the paper.|ارسم مربعاً على الورقة.
suitcase|حقيبة سفر|My suitcase is too heavy.|حقيبة سفري ثقيلة جداً.
surprise|مفاجأة|The party was a surprise.|كانت الحفلة مفاجأة.
sweat|عرق|Sweat ran down his face.|سال العرق على وجهه.
sword|سيف|The knight raised his sword.|رفع الفارس سيفه.
tailor|خياط|The tailor made me a suit.|خاط لي الخياط بدلة.
tear|دمعة|A tear fell on the letter.|سقطت دمعة على الرسالة.
tent|خيمة|We slept in a tent.|نمنا في خيمة.
throat|حلق|My throat hurts.|حلقي يؤلمني.
thumb|إبهام|He hit his thumb with the hammer.|ضرب إبهامه بالمطرقة.
tower|برج|You can see the tower from here.|يمكنك أن ترى البرج من هنا.
toy|لعبة أطفال|The boy lost his toy.|ضيّع الولد لعبته.
translation|ترجمة|This is a good translation.|هذه ترجمة جيدة.
trap|فخ|The mouse avoided the trap.|تجنب الفأر الفخ.
tunnel|نفق|The train went into a tunnel.|دخل القطار في نفق.
twin|توأم|He has a twin brother.|عنده أخ توأم.
view|منظر|The view from the top is amazing.|المنظر من القمة مذهل.
violence|عنف|He hates violence.|هو يكره العنف.
visitor|زائر|A visitor came to see you.|جاء زائر ليراك.
voice|صوت الإنسان|She has a lovely voice.|صوتها جميل.
waiter|نادل|The waiter brought our food.|جلب النادل طعامنا.
wire|سلك|The wire is not connected.|السلك غير موصول.
world|عالَم|He travelled around the world.|سافر حول العالم.
worm|دودة|The bird pulled a worm from the ground.|سحب الطير دودة من الأرض.
`,
`
abundance|وفرة|The region has an abundance of water.|في المنطقة وفرة من الماء.
accomplice|شريك بالجريمة|The thief had an accomplice in the bank.|كان للص شريك بالجريمة في المصرف.
adversary|خصم|He respected his old adversary.|كان يحترم خصمه القديم.
allegiance|ولاء|The soldiers swore allegiance to the king.|أقسم الجنود على الولاء للملك.
ambiguity|غموض المعنى|There is some ambiguity in the contract.|في العقد شيء من غموض المعنى.
ambush|كمين|The army fell into an ambush.|وقع الجيش في كمين.
ancestor|سَلَف|His ancestor came from Yemen.|جاء سَلَفه من اليمن.
anguish|كرب شديد|She cried out in anguish.|صرخت من شدة الكرب.
apprentice|متدرّب على مهنة|The carpenter teaches his apprentice.|يعلّم النجار المتدرب عنده.
arrogance|غطرسة|His arrogance lost him many friends.|غطرسته أفقدته أصدقاء كثيرين.
asset|شيء ثمين يملكه|Her patience is her greatest asset.|صبرها أثمن شيء تملكه.
bargain|صفقة رابحة|This coat was a real bargain.|كان هذا المعطف صفقة رابحة حقاً.
beggar|متسوّل|He gave the beggar some bread.|أعطى المتسول بعض الخبز.
betrayal|خيانة|She never forgave his betrayal.|لم تغفر خيانته أبداً.
blacksmith|حدّاد|The blacksmith hit the hot iron.|ضرب الحدّاد الحديد الساخن.
blizzard|عاصفة ثلجية|The blizzard closed every road.|أغلقت العاصفة الثلجية كل الطرق.
blossom|زهر الشجر|The tree is covered in white blossom.|الشجرة مغطاة بزهر أبيض.
bribe|رشوة|The officer refused the bribe.|رفض الضابط الرشوة.
burden|عبء|He did not want to be a burden on anyone.|لم يرد أن يكون عبئاً على أحد.
candidate|مرشّح|The candidate gave a long speech.|ألقى المرشح خطاباً طويلاً.
cemetery|مقبرة|They visited the old cemetery.|زاروا المقبرة القديمة.
chaos|فوضى|There was chaos after the storm.|عمّت الفوضى بعد العاصفة.
clue|دليل يحل اللغز|The police found a clue near the door.|وجدت الشرطة دليلاً قرب الباب.
colleague|زميل عمل|My colleague helped me with the report.|ساعدني زميلي في التقرير.
compassion|تعاطف|The nurse showed great compassion.|أظهرت الممرضة تعاطفاً كبيراً.
compromise|حل وسط|Both sides reached a compromise.|توصل الطرفان إلى حل وسط.
conscience|ضمير|My conscience would not let me lie.|لم يسمح لي ضميري بالكذب.
consequence|عاقبة|Every action has a consequence.|لكل فعل عاقبة.
conspiracy|مؤامرة|The king discovered the conspiracy.|اكتشف الملك المؤامرة.
contempt|احتقار|He looked at the liar with contempt.|نظر إلى الكاذب باحتقار.
courage|شجاعة|It takes courage to tell the truth.|قول الحقيقة يحتاج شجاعة.
courtyard|فناء البيت|The children played in the courtyard.|لعب الأطفال في فناء البيت.
cradle|مهد|The baby slept in a wooden cradle.|نام الطفل في مهد خشبي.
craftsman|حِرَفي|The craftsman made the door by hand.|صنع الحِرَفي الباب بيده.
creditor|دائن|He paid every creditor in the end.|سدد لكل دائن في النهاية.
cure|علاج شافٍ|There is no cure for this illness yet.|لا يوجد علاج شافٍ لهذا المرض بعد.
curfew|حظر التجول|The city was under curfew.|كانت المدينة تحت حظر التجول.
curse|لعنة|They believed the ring carried a curse.|آمنوا بأن الخاتم يحمل لعنة.
dawn|فجر|The fishermen leave at dawn.|يغادر الصيادون عند الفجر.
deadline|موعد نهائي|The deadline for the report is Thursday.|الموعد النهائي للتقرير هو الخميس.
defeat|هزيمة|The defeat was hard for the team.|كانت الهزيمة صعبة على الفريق.
delusion|وهم|He lived under the delusion that he was a king.|عاش في وهم أنه ملك.
descendant|من نسل|She is a descendant of a famous poet.|هي من نسل شاعر مشهور.
despair|يأس|After losing his job, he felt despair.|بعد أن خسر عمله شعر باليأس.
destiny|قَدَر|He believed it was his destiny to lead.|آمن بأن القيادة قَدَره.
dilemma|معضلة|I face a real dilemma.|أواجه معضلة حقيقية.
disaster|كارثة|The fire was a disaster for the village.|كان الحريق كارثة على القرية.
disgrace|خزي|His crime brought disgrace to the family.|جلبت جريمته الخزي للعائلة.
disguise|تنكّر|He entered the palace in disguise.|دخل القصر متنكراً.
dispute|نزاع|The dispute over the land lasted years.|استمر النزاع على الأرض سنوات.
dowry|مهر|Her dowry was three gold coins.|كان مهرها ثلاث قطع ذهبية.
dusk|غسق|Bats come out at dusk.|تخرج الخفافيش عند الغسق.
embassy|سفارة|He lost his passport and went to the embassy.|فقد جوازه فذهب إلى السفارة.
endurance|قدرة التحمّل|A marathon is a test of endurance.|الماراثون اختبار لقدرة التحمل.
envy|حسد|Her success filled him with envy.|ملأه نجاحها بالحسد.
epidemic|وباء|The epidemic spread through the city.|انتشر الوباء في المدينة.
errand|مشوار لقضاء حاجة|I have to run an errand for my mother.|عليّ مشوار أقضي فيه حاجة لأمي.
exile|منفى|The poet died in exile.|مات الشاعر في المنفى.
famine|مجاعة|Thousands left because of the famine.|رحل الآلاف بسبب المجاعة.
fate|مصير|Nobody knows the fate of the lost ship.|لا أحد يعرف مصير السفينة المفقودة.
flaw|عيب|There is a small flaw in the glass.|يوجد عيب صغير في الزجاج.
fortress|حصن|The fortress stood on a high rock.|كان الحصن فوق صخرة عالية.
fraud|احتيال|He went to prison for fraud.|دخل السجن بتهمة الاحتيال.
gesture|إيماءة|She answered with a gesture of her hand.|أجابت بإيماءة من يدها.
glacier|نهر جليدي|The glacier is getting smaller.|النهر الجليدي يصغر.
glimpse|لمحة|I caught a glimpse of the actor.|رأيت الممثل لمحة سريعة.
gossip|نميمة|Do not listen to office gossip.|لا تستمع إلى نميمة المكتب.
gratitude|امتنان|I want to express my gratitude.|أريد أن أعبّر عن امتناني.
greed|جشع|Greed destroyed the whole company.|دمّر الجشع الشركة كلها.
grief|حزن شديد|Her grief lasted for years.|استمر حزنها الشديد سنوات.
grudge|ضغينة|He still holds a grudge against me.|ما زال يحمل ضغينة ضدي.
harbour|ميناء|The ships waited in the harbour.|انتظرت السفن في الميناء.
harvest|حصاد|The whole village helps with the harvest.|تساعد القرية كلها في الحصاد.
heir|وريث|The king died without an heir.|مات الملك بدون وريث.
heritage|تراث|This museum protects our heritage.|هذا المتحف يحمي تراثنا.
hostage|رهينة|The hostage was freed at last.|أُطلق سراح الرهينة أخيراً.
humility|تواضع|He accepted the prize with humility.|استلم الجائزة بتواضع.
hypocrisy|نفاق|I cannot stand such hypocrisy.|لا أطيق هذا النفاق.
incentive|حافز|The bonus is an incentive to work harder.|المكافأة حافز للعمل أكثر.
inheritance|ميراث|They argued over the inheritance.|تخاصموا على الميراث.
insight|بصيرة|The book gives a deep insight into the past.|يعطي الكتاب بصيرة عميقة في الماضي.
insult|إهانة|He took the joke as an insult.|اعتبر النكتة إهانة.
interpreter|مترجم فوري|The interpreter repeated his words in Arabic.|أعاد المترجم الفوري كلامه بالعربية.
jealousy|غيرة|Jealousy ruined their friendship.|أفسدت الغيرة صداقتهما.
labyrinth|متاهة|The old city is a labyrinth of small streets.|المدينة القديمة متاهة من الشوارع الصغيرة.
landlord|صاحب المُلك المؤجَّر|The landlord raised our rent.|رفع صاحب المُلك إيجارنا.
leisure|وقت الفراغ|He reads in his hours of leisure.|يقرأ في ساعات فراغه.
loyalty|وفاء|Dogs are known for their loyalty.|الكلاب معروفة بالوفاء.
martyr|شهيد|The street is named after a martyr.|الشارع مسمى باسم شهيد.
mercy|رحمة|The prisoner begged for mercy.|توسل السجين طلباً للرحمة.
merchant|تاجر|The merchant sold silk and spices.|باع التاجر الحرير والبهارات.
misery|بؤس|War brought misery to the people.|جلبت الحرب البؤس للناس.
mourning|حِداد|The family is in mourning.|العائلة في حِداد.
negligence|إهمال|The accident happened because of negligence.|وقع الحادث بسبب الإهمال.
nomad|بدوي رحّال|The nomad moved with his camels.|تنقّل البدوي الرحال مع إبله.
nostalgia|حنين إلى الماضي|Old songs fill me with nostalgia.|تملؤني الأغاني القديمة بالحنين إلى الماضي.
oath|يمين (قَسَم)|The witness took an oath.|أدى الشاهد اليمين.
obstacle|عقبة|Fear is the biggest obstacle.|الخوف أكبر عقبة.
offspring|ذُرّية|The lioness protects her offspring.|تحمي اللبوة صغارها.
orphan|يتيم|The orphan was raised by his aunt.|ربّت العمة اليتيم.
outcome|محصّلة|We are waiting for the outcome of the talks.|ننتظر محصلة المحادثات.
patience|صبر|Fishing needs a lot of patience.|صيد السمك يحتاج صبراً كثيراً.
peak|ذروة (قمة)|The climbers reached the peak at noon.|وصل المتسلقون إلى القمة ظهراً.
penalty|عقوبة|The penalty for speeding is high.|عقوبة السرعة الزائدة كبيرة.
pilgrim|حاجّ|The pilgrim walked for forty days.|مشى الحاج أربعين يوماً.
pledge|تعهّد|He made a pledge to help the poor.|قدم تعهداً بمساعدة الفقراء.
plague|طاعون|The plague killed half the town.|قتل الطاعون نصف البلدة.
poverty|فقر|He grew up in poverty.|نشأ في فقر.
prejudice|تحيّز مسبق|We must fight prejudice.|يجب أن نحارب التحيز المسبق.
prey|فريسة|The eagle caught its prey.|أمسك النسر فريسته.
prophecy|نبوءة|The old prophecy came true.|تحققت النبوءة القديمة.
rebellion|تمرّد|The king crushed the rebellion.|سحق الملك التمرد.
refuge|ملجأ|They found refuge in a cave.|وجدوا ملجأ في كهف.
regret|ندم|I have no regret about leaving.|ليس عندي ندم على الرحيل.
remorse|تأنيب الضمير|The killer showed no remorse.|لم يُظهر القاتل أي تأنيب للضمير.
reputation|سمعة|The doctor has an excellent reputation.|للطبيب سمعة ممتازة.
revenge|انتقام|He wanted revenge for his brother.|أراد الانتقام لأخيه.
rumour|إشاعة|The rumour spread quickly.|انتشرت الإشاعة بسرعة.
sacrifice|تضحية|We remember their sacrifice.|نتذكر تضحيتهم.
scarcity|شُحّ|There is a scarcity of clean water.|يوجد شُحّ في الماء النظيف.
scholar|عالِم باحث|The scholar spent his life with old books.|قضى العالم الباحث حياته مع الكتب القديمة.
shame|خجل من ذنب|His face was red with shame.|احمرّ وجهه من الخجل.
shelter|مأوى|The city built a shelter for the homeless.|بنت المدينة مأوى للمشردين.
shipwreck|حطام سفينة|Divers found an ancient shipwreck.|وجد الغواصون حطام سفينة قديمة.
siege|حصار|The siege lasted nine months.|استمر الحصار تسعة أشهر.
slavery|عبودية|Slavery was ended by law.|أُنهيت العبودية بالقانون.
solitude|عزلة|The writer enjoys his solitude.|يستمتع الكاتب بعزلته.
sorrow|أسى|Her eyes were full of sorrow.|كانت عيناها مليئتين بالأسى.
stranger|شخص غريب|Never open the door to a stranger.|لا تفتح الباب لشخص غريب.
surgeon|جرّاح|The surgeon worked for eight hours.|عمل الجراح ثماني ساعات.
suspicion|شبهة|His lies raised suspicion.|أثارت أكاذيبه الشبهة.
temptation|إغراء|He could not resist the temptation.|لم يستطع مقاومة الإغراء.
threat|تهديد|The letter contained a threat.|احتوت الرسالة على تهديد.
threshold|عتبة|She stopped at the threshold.|توقفت عند العتبة.
throne|عرش|The prince took the throne at sixteen.|اعتلى الأمير العرش في السادسة عشرة.
tomb|ضريح|They found gold in the king's tomb.|وجدوا ذهباً في ضريح الملك.
traitor|خائن|They called him a traitor.|سمّوه خائناً.
treason|خيانة عظمى|He was tried for treason.|حوكم بتهمة الخيانة العظمى.
treasure|كنز|Pirates buried the treasure here.|دفن القراصنة الكنز هنا.
tribe|قبيلة|The tribe lives near the river.|تعيش القبيلة قرب النهر.
triumph|انتصار باهر|The new bridge is a triumph of engineering.|الجسر الجديد انتصار باهر للهندسة.
turmoil|اضطراب|The country was in turmoil.|كانت البلاد في اضطراب.
tyrant|طاغية|The people rose against the tyrant.|ثار الشعب على الطاغية.
vengeance|ثأر|He returned to take vengeance.|عاد ليأخذ ثأره.
verdict|حكم المحكمة|The jury gave its verdict.|أعلنت هيئة المحلفين حكمها.
victim|ضحية|The victim was taken to hospital.|نُقلت الضحية إلى المستشفى.
virtue|فضيلة|Patience is a virtue.|الصبر فضيلة.
volunteer|متطوع|A volunteer teaches them for free.|متطوع يعلمهم مجاناً.
weakness|نقطة ضعف|Chocolate is my only weakness.|الشوكولاتة نقطة ضعفي الوحيدة.
wealth|ثروة|He gave his wealth to the poor.|أعطى ثروته للفقراء.
widow|أرملة|The widow raised three children.|ربّت الأرملة ثلاثة أطفال.
wilderness|برّية مقفرة|They were lost in the wilderness.|تاهوا في البرية المقفرة.
wisdom|حكمة|People came to him for his wisdom.|جاءه الناس طلباً لحكمته.
witness|شاهد|The witness saw everything.|رأى الشاهد كل شيء.
wound|جرح|The wound healed in a week.|شُفي الجرح خلال أسبوع.
`,
  ],
  verb: [
`
sleep|ينام|Babies sleep a lot.|ينام الأطفال الرضع كثيراً.
swim|يسبح|I swim in the pool every Friday.|أسبح في المسبح كل جمعة.
laugh|يضحك|His jokes always make me laugh.|نكاته دائماً تجعلني أضحك.
cry|يبكي|Please do not cry.|أرجوك لا تبكِ.
listen|يستمع|I listen to the radio at night.|أستمع إلى الراديو في الليل.
speak|يتكلم|She can speak three languages.|تستطيع أن تتكلم ثلاث لغات.
write|يكتب|I write my name in English.|أكتب اسمي بالإنكليزية.
read|يقرأ|They read a story every night.|يقرؤون قصة كل ليلة.
draw|يرسم|Can you draw a horse?|هل تستطيع أن ترسم حصاناً؟
sing|يغني|The children sing together.|يغني الأطفال معاً.
dance|يرقص|They dance at every wedding.|يرقصون في كل عرس.
jump|يقفز|The cat can jump over the wall.|تستطيع القطة أن تقفز فوق الحائط.
climb|يتسلق|He likes to climb mountains.|يحب أن يتسلق الجبال.
fly|يطير|Penguins cannot fly.|البطريق لا يستطيع أن يطير.
fall|يسقط|Hold the glass well or it will fall.|امسك الكأس جيداً وإلا سيسقط.
run|يركض|I run for twenty minutes a day.|أركض عشرين دقيقة في اليوم.
walk|يمشي|We walk to school together.|نمشي إلى المدرسة معاً.
sit|يجلس|You can sit next to me.|يمكنك أن تجلس بجانبي.
stand|يقف|Please stand behind the line.|قف خلف الخط من فضلك.
open|يفتح|The shop will open at nine.|سيفتح المحل في التاسعة.
close|يغلق|Close the door, please.|أغلق الباب من فضلك.
buy|يشتري|I want to buy a new phone.|أريد أن أشتري هاتفاً جديداً.
sell|يبيع|They sell fresh fruit here.|يبيعون فواكه طازجة هنا.
pay|يدفع|I will pay for lunch today.|سأدفع ثمن الغداء اليوم.
give|يعطي|Give me your hand.|أعطني يدك.
take|يأخذ|Take this book with you.|خذ هذا الكتاب معك.
bring|يجلب|Can you bring some bread?|هل يمكنك أن تجلب بعض الخبز؟
send|يرسل|I will send you a message.|سأرسل لك رسالة.
cook|يطبخ|My brother can cook very well.|أخي يستطيع أن يطبخ بشكل جيد جداً.
wash|يغسل|Wash the apples before you eat them.|اغسل التفاح قبل أن تأكله.
clean|ينظف|We clean the house on Saturdays.|ننظف البيت أيام السبت.
cut|يقطع|Cut the cake into six pieces.|قطّع الكعكة إلى ست قطع.
help|يساعد|Can you help me with this box?|هل يمكنك أن تساعدني في هذا الصندوق؟
wait|ينتظر|Wait for me at the door.|انتظرني عند الباب.
learn|يتعلم|I want to learn to drive.|أريد أن أتعلم قيادة السيارة.
teach|يعلّم|She will teach us maths.|هي ستعلمنا الرياضيات.
think|يفكر|Think before you speak.|فكر قبل أن تتكلم.
know|يعرف|I know his name.|أعرف اسمه.
forget|ينسى|Do not forget your keys.|لا تنسَ مفاتيحك.
remember|يتذكر|I remember that day very well.|أتذكر ذلك اليوم جيداً.
ask|يسأل|You can ask me anything.|يمكنك أن تسألني أي شيء.
love|يحب|I love my family.|أحب عائلتي.
hate|يكره|I hate waiting in long lines.|أكره الانتظار في الطوابير الطويلة.
want|يريد|They want to go home.|يريدون الذهاب إلى البيت.
need|يحتاج|Plants need water and light.|تحتاج النباتات إلى الماء والضوء.
try|يحاول|Try again tomorrow.|حاول مرة أخرى غداً.
play|يلعب|The boys play football after school.|يلعب الأولاد كرة القدم بعد المدرسة.
win|يفوز|Our team can win this match.|يستطيع فريقنا أن يفوز بهذه المباراة.
lose|يخسر|Nobody likes to lose.|لا أحد يحب أن يخسر.
start|يبدأ|The film will start in five minutes.|سيبدأ الفيلم بعد خمس دقائق.
finish|يكمل|I must finish my work first.|يجب أن أكمل عملي أولاً.
live|يعيش|They live in a small house.|يعيشون في بيت صغير.
grow|ينمو|These trees grow very slowly.|تنمو هذه الأشجار ببطء شديد.
drink|يشرب|Drink more water in summer.|اشرب ماءً أكثر في الصيف.
wear|يلبس|He has to wear a uniform.|يجب أن يلبس زياً موحداً.
drive|يقود السيارة|My sister can drive a bus.|أختي تستطيع أن تقود الباص.
travel|يسافر|We travel every summer.|نسافر كل صيف.
arrive|يصل|The train will arrive at noon.|سيصل القطار عند الظهر.
leave|يغادر|We must leave now.|يجب أن نغادر الآن.
meet|يلتقي|Let us meet at the park.|لنلتقِ في الحديقة.
smile|يبتسم|You should smile more often.|يجب أن تبتسم أكثر.
push|يدفع بيده|Push the door, do not pull it.|ادفع الباب ولا تسحبه.
pull|يسحب|Pull the rope hard.|اسحب الحبل بقوة.
carry|يحمل|I can carry both bags.|أستطيع أن أحمل الحقيبتين.
break|يكسر|Be careful, do not break the plate.|انتبه، لا تكسر الصحن.
fix|يصلّح|Can you fix my bicycle?|هل يمكنك أن تصلّح دراجتي؟
build|يبني|They want to build a school here.|يريدون أن يبنوا مدرسة هنا.
hide|يختبئ|The cat likes to hide under the bed.|تحب القطة أن تختبئ تحت السرير.
find|يعثر على|I cannot find my glasses.|لا أستطيع العثور على نظاراتي.
choose|يختار|You can choose any colour.|يمكنك أن تختار أي لون.
count|يعدّ|The boy can count to one hundred.|يستطيع الولد أن يعدّ إلى المئة.
throw|يرمي|Throw the ball to me.|ارمِ الكرة إليّ.
catch|يمسك|The dog can catch the ball.|يستطيع الكلب أن يمسك الكرة.
kick|يركل|Kick the ball into the net.|اركل الكرة إلى الشبكة.
visit|يزور|We visit our grandparents every week.|نزور جدينا كل أسبوع.
eat|يأكل|We eat dinner at eight.|نأكل العشاء في الثامنة.
see|يرى|I can see the sea from here.|أستطيع أن أرى البحر من هنا.
hear|يسمع|Can you hear the birds?|هل تسمع الطيور؟
work|يعمل|They work six days a week.|يعملون ستة أيام في الأسبوع.
study|يدرس|I study in the evening.|أدرس في المساء.
stop|يتوقف|The bus will stop here.|سيتوقف الباص هنا.
touch|يلمس|Do not touch the hot pan.|لا تلمس المقلاة الحارة.
turn|يستدير|Turn left at the bank.|استدر يساراً عند المصرف.
answer|يجيب|Answer the question in one word.|أجب عن السؤال بكلمة واحدة.
`,
`
agree|يوافق|I agree with you completely.|أوافقك تماماً.
refuse|يرفض|He will refuse the offer.|سيرفض العرض.
accept|يقبل|Please accept this gift.|أرجو أن تقبل هذه الهدية.
allow|يسمح|They do not allow phones here.|لا يسمحون بالهواتف هنا.
forbid|يمنع|The rules forbid running near the pool.|القوانين تمنع الركض قرب المسبح.
avoid|يتجنب|Avoid the main road in the morning.|تجنب الطريق الرئيسي في الصباح.
believe|يصدّق|I believe every word you say.|أصدّق كل كلمة تقولها.
doubt|يشكّ|I doubt that he will come.|أشك في أنه سيأتي.
hope|يأمل|We hope to see you soon.|نأمل أن نراك قريباً.
wish|يتمنى|I wish I had more time.|أتمنى لو كان لدي وقت أكثر.
decide|يقرر|You must decide today.|يجب أن تقرر اليوم.
explain|يشرح|Can you explain this rule?|هل يمكنك أن تشرح هذه القاعدة؟
describe|يصف|Describe the man you saw.|صف الرجل الذي رأيته.
discuss|يناقش|We will discuss it at the meeting.|سنناقشه في الاجتماع.
argue|يتجادل|They argue about small things.|يتجادلون حول أشياء صغيرة.
complain|يشتكي|The neighbours complain about the noise.|يشتكي الجيران من الضوضاء.
apologize|يعتذر|You should apologize to her.|يجب أن تعتذر لها.
forgive|يسامح|I forgive you.|أنا أسامحك.
thank|يشكر|I want to thank you for your help.|أريد أن أشكرك على مساعدتك.
invite|يدعو|They invite us every year.|يدعوننا كل سنة.
promise|يعد|I promise to call you.|أعدك بأن أتصل بك.
warn|يحذّر|I must warn you about the dog.|يجب أن أحذرك من الكلب.
protect|يحمي|A helmet can protect your head.|يمكن للخوذة أن تحمي رأسك.
attack|يهاجم|Wolves attack in groups.|تهاجم الذئاب في مجموعات.
defend|يدافع|He tried to defend his friend.|حاول أن يدافع عن صديقه.
escape|يهرب|The bird tried to escape from the cage.|حاول الطير أن يهرب من القفص.
follow|يتبع|Follow me, I know the way.|اتبعني، أنا أعرف الطريق.
lead|يقود (مجموعة)|She will lead the team.|ستقود الفريق.
search|يبحث|They search for water in the desert.|يبحثون عن الماء في الصحراء.
discover|يكتشف|Scientists discover new species every year.|يكتشف العلماء أنواعاً جديدة كل سنة.
invent|يخترع|He tried to invent a better lamp.|حاول أن يخترع مصباحاً أفضل.
improve|يحسّن|I want to improve my English.|أريد أن أحسّن لغتي الإنكليزية.
increase|يزداد|Prices increase every year.|تزداد الأسعار كل سنة.
reduce|يقلل|We must reduce the noise.|يجب أن نقلل الضوضاء.
change|يغيّر|You can change your password here.|يمكنك أن تغيّر كلمة السر هنا.
compare|يقارن|Compare the two pictures.|قارن بين الصورتين.
measure|يقيس|Measure the table before you buy it.|قِس الطاولة قبل أن تشتريها.
weigh|يزن|These apples weigh two kilos.|يزن هذا التفاح كيلوغرامين.
borrow|يستعير|Can I borrow your pen?|هل يمكنني أن أستعير قلمك؟
lend|يعير|Can you lend me your car?|هل تعيرني سيارتك؟
earn|يكسب المال|They earn money by selling fish.|يكسبون المال من بيع السمك.
spend|ينفق|I spend too much on books.|أنفق كثيراً على الكتب.
save|يدّخر|We save a little money every month.|ندّخر قليلاً من المال كل شهر.
waste|يبدّد|Do not waste your time.|لا تبدّد وقتك.
share|يتقاسم|The brothers share one room.|يتقاسم الأخوان غرفة واحدة.
collect|يجمع|I collect old coins.|أجمع العملات القديمة.
gather|يتجمع|People gather in the square on Fridays.|يتجمع الناس في الساحة أيام الجمعة.
divide|يقسم|Divide the bread into four parts.|اقسم الخبز إلى أربعة أجزاء.
mix|يخلط|Mix the eggs with the flour.|اخلط البيض مع الطحين.
pour|يصبّ|Pour the milk into the bowl.|صب الحليب في الإناء.
boil|يغلي|Water will boil at one hundred degrees.|يغلي الماء عند مئة درجة.
fry|يقلي|Fry the onions first.|اقلِ البصل أولاً.
bake|يخبز|We bake our own bread.|نخبز خبزنا بأنفسنا.
burn|يحترق|Dry wood will burn quickly.|يحترق الخشب الجاف بسرعة.
freeze|يتجمد|The lake may freeze tonight.|قد تتجمد البحيرة الليلة.
melt|يذوب|Ice will melt in the sun.|يذوب الثلج في الشمس.
shine|يلمع|Her eyes shine when she is happy.|تلمع عيناها عندما تكون سعيدة.
blow|تهبّ (الريح)|Strong winds blow in March.|تهب رياح قوية في آذار.
shake|يهزّ|Shake the bottle before you open it.|هز القنينة قبل أن تفتحها.
bend|ينحني|Trees bend in the wind.|تنحني الأشجار في الريح.
fold|يطوي|Fold the paper in half.|اطوِ الورقة إلى نصفين.
tie|يربط|Tie your shoes before you run.|اربط حذاءك قبل أن تركض.
cover|يغطي|Snow will cover the mountains.|سيغطي الثلج الجبال.
fill|يملأ|Fill the glass with water.|املأ الكأس بالماء.
lift|يرفع|I cannot lift this stone.|لا أستطيع أن أرفع هذا الحجر.
drop|يُسقط من يده|Do not drop the baby's bottle.|لا تُسقط قنينة الطفل من يدك.
hang|يعلّق|Hang your coat behind the door.|علّق معطفك خلف الباب.
hit|يضرب|He hit the ball with his head.|ضرب الكرة برأسه.
bite|يعضّ|That dog does not bite.|ذلك الكلب لا يعض.
chew|يمضغ|Chew your food well.|امضغ طعامك جيداً.
swallow|يبتلع|It is hard to swallow this pill.|من الصعب أن أبتلع هذه الحبة.
breathe|يتنفس|Breathe slowly and relax.|تنفس ببطء واسترخِ.
cough|يسعل|The dust made him cough.|الغبار جعله يسعل.
whisper|يهمس|They whisper in the library.|يهمسون في المكتبة.
shout|يصرخ|You do not need to shout.|لا داعي أن تصرخ.
stare|يحدّق|It is rude to stare at people.|من قلة الأدب أن تحدّق في الناس.
notice|يلاحظ|Did you notice his new car?|هل لاحظت سيارته الجديدة؟
guess|يخمّن|Guess how old I am.|خمّن كم عمري.
prove|يُثبت|Can you prove it?|هل تستطيع أن تُثبت ذلك؟
suggest|يقترح|I suggest a short break.|أقترح استراحة قصيرة.
encourage|يشجّع|Good teachers encourage their students.|المعلمون الجيدون يشجعون طلابهم.
admire|يُعجب بـ|I admire her courage.|أنا معجب بشجاعتها.
respect|يحترم|Children should respect their parents.|يجب أن يحترم الأطفال والديهم.
trust|يثق|I trust my brother with my money.|أثق بأخي على مالي.
miss|يشتاق|I miss my old school.|أشتاق إلى مدرستي القديمة.
celebrate|يحتفل|We celebrate Eid with the family.|نحتفل بالعيد مع العائلة.
marry|يتزوج|They will marry in June.|سيتزوجان في حزيران.
belong|يعود ملكه لـ|These books belong to the school.|هذه الكتب تعود ملكيتها للمدرسة.
own|يملك|They own two houses.|يملكون بيتين.
rent|يستأجر|We rent a small flat.|نستأجر شقة صغيرة.
repair|يصلّح|He can repair any engine.|يستطيع أن يصلّح أي محرك.
destroy|يدمّر|Fire can destroy a whole forest.|يمكن للنار أن تدمر غابة كاملة.
produce|ينتج|These cows produce a lot of milk.|تنتج هذه الأبقار حليباً كثيراً.
plant|يزرع|We plant tomatoes in spring.|نزرع الطماطم في الربيع.
hunt|يصطاد|Lions hunt in the evening.|تصطاد الأسود في المساء.
feed|يُطعم|I feed the birds every day.|أُطعم الطيور كل يوم.
bury|يدفن|Dogs often bury bones.|تدفن الكلاب العظام عادة.
dig|يحفر|They had to dig a deep well.|اضطروا أن يحفروا بئراً عميقة.
float|يطفو|Wood can float on water.|يستطيع الخشب أن يطفو على الماء.
sink|يغرق (سفينة)|A small hole can make a ship sink.|ثقب صغير قد يجعل السفينة تغرق.
cross|يعبر|Look both ways before you cross the street.|انظر يميناً ويساراً قبل أن تعبر الشارع.
return|يرجع|They will return next month.|سيرجعون الشهر القادم.
delay|يؤجّل|We had to delay the trip.|اضطررنا أن نؤجل الرحلة.
cancel|يلغي|They may cancel the match.|قد يلغون المباراة.
join|ينضم|Would you like to join our team?|هل تحب أن تنضم إلى فريقنا؟
succeed|ينجح|If you work hard, you will succeed.|إذا عملت بجد ستنجح.
fail|يفشل|Do not be afraid to fail.|لا تخف أن تفشل.
practise|يتمرّن|I practise the piano every day.|أتمرن على البيانو كل يوم.
translate|يترجم|Can you translate this letter?|هل يمكنك أن تترجم هذه الرسالة؟
pronounce|يلفظ|How do you pronounce this word?|كيف تلفظ هذه الكلمة؟
repeat|يكرّر|Repeat the sentence after me.|كرّر الجملة بعدي.
steal|يسرق|Someone tried to steal my phone.|حاول شخص أن يسرق هاتفي.
punish|يعاقب|They will punish the thief.|سيعاقبون اللص.
add|يضيف|Add two spoons of sugar.|أضف ملعقتين من السكر.
admit|يُقرّ بـ|I admit that I was wrong.|أقرّ بأني كنت مخطئاً.
appear|يظهر|Stars appear when it gets dark.|تظهر النجوم عندما يحل الظلام.
attend|يحضر|I must attend the meeting.|يجب أن أحضر الاجتماع.
beat|يهزم|We can beat any team.|نستطيع أن نهزم أي فريق.
become|يصبح|She wants to become a pilot.|تريد أن تصبح طيارة.
calculate|يحسب|Calculate the price of ten tickets.|احسب سعر عشر تذاكر.
continue|يواصل|Let us continue after lunch.|لنواصل بعد الغداء.
create|يبتكر|They create beautiful games.|يبتكرون ألعاباً جميلة.
deliver|يوصّل بضاعة|We deliver food to your door.|نوصّل الطعام إلى باب بيتك.
demand|يطالب بـ|The workers demand better pay.|يطالب العمال بأجر أفضل.
depend|يتوقف على|It will depend on the weather.|سيتوقف ذلك على الطقس.
develop|يطوّر|They develop apps for phones.|يطورون تطبيقات للهواتف.
disturb|يعكّر الهدوء|Do not disturb the sleeping baby.|لا تعكّر هدوء الطفل النائم.
employ|يوظّف|The factory will employ fifty people.|سيوظف المصنع خمسين شخصاً.
enjoy|يستمتع|I enjoy long walks.|أستمتع بالمشي الطويل.
enter|يدخل|Knock before you enter.|دق الباب قبل أن تدخل.
examine|يفحص|The doctor will examine your eyes.|سيفحص الطبيب عينيك.
exist|يوجد|Do ghosts really exist?|هل توجد الأشباح حقاً؟
expect|يتوقع|I expect good results.|أتوقع نتائج جيدة.
fight|يقاتل|They fight for their land.|يقاتلون من أجل أرضهم.
greet|يسلّم على|He stood up to greet us.|وقف ليسلّم علينا.
guard|يحرس|Two dogs guard the farm.|يحرس المزرعة كلبان.
hurry|يستعجل|Hurry, the train is leaving!|استعجل، القطار سيغادر!
imagine|يتخيّل|Imagine a world without war.|تخيّل عالماً بلا حرب.
include|يشمل|The price does include breakfast.|السعر يشمل الفطور.
kneel|يركع|He had to kneel to fix the wheel.|اضطر أن يركع ليصلح العجلة.
knock|يطرق|Please knock on the door.|اطرق الباب من فضلك.
lick|يلعق|Cats lick their fur.|تلعق القطط فروها.
manage|يدير|She can manage a big team.|تستطيع أن تدير فريقاً كبيراً.
mean|يعني|What does this word mean?|ماذا تعني هذه الكلمة؟
mention|يذكر|He did not mention your name.|لم يذكر اسمك.
move|يتحرك|Do not move, there is a bee on you.|لا تتحرك، عليك نحلة.
offer|يعرض|They offer free lessons.|يعرضون دروساً مجانية.
organize|ينظّم|We will organize a party.|سننظم حفلة.
paint|يصبغ|We will paint the door green.|سنصبغ الباب باللون الأخضر.
pray|يصلّي|They pray five times a day.|يصلّون خمس مرات في اليوم.
prefer|يفضّل|I prefer fish to meat.|أفضّل السمك على اللحم.
prepare|يحضّر|Prepare your bag tonight.|حضّر حقيبتك الليلة.
prevent|يَحول دون|Washing hands can prevent illness.|غسل اليدين قد يحول دون المرض.
print|يطبع|Print two copies, please.|اطبع نسختين من فضلك.
provide|يوفّر (يؤمّن)|The hotel will provide towels.|سيوفر الفندق المناشف.
publish|ينشر|They will publish his book in May.|سينشرون كتابه في أيار.
receive|يستلم|You will receive a letter soon.|ستستلم رسالة قريباً.
recognize|يتعرّف على|I did not recognize you at first.|لم أتعرف عليك في البداية.
regret|يندم|You will regret it.|ستندم على ذلك.
release|يطلق سراح|They will release the prisoners.|سيطلقون سراح السجناء.
remove|يزيل|Remove the old paint first.|أزل الصبغ القديم أولاً.
replace|يستبدل|We must replace the battery.|يجب أن نستبدل البطارية.
require|يتطلّب|This job will require patience.|سيتطلب هذا العمل صبراً.
rescue|يُنقذ|They tried to rescue the climbers.|حاولوا أن ينقذوا المتسلقين.
rest|يرتاح|Rest for ten minutes.|ارتح عشر دقائق.
ride|يركب|He can ride a horse.|يستطيع أن يركب الحصان.
rob|يسطو على|They planned to rob a bank.|خططوا أن يسطوا على مصرف.
rule|يحكم|The queen will rule for many years.|ستحكم الملكة سنوات طويلة.
scratch|يخدش|The cat may scratch you.|قد تخدشك القطة.
sew|يخيط|My mother taught me to sew.|علمتني أمي أن أخيط.
shave|يحلق|I shave every morning.|أحلق كل صباح.
slip|ينزلق|You may slip on the ice.|قد تنزلق على الجليد.
sneeze|يعطس|Pepper makes me sneeze.|الفلفل يجعلني أعطس.
solve|يحلّ|Can you solve this puzzle?|هل تستطيع أن تحل هذا اللغز؟
spread|ينتشر|Fires spread quickly in summer.|تنتشر الحرائق بسرعة في الصيف.
stretch|يتمدّد|Stretch before you run.|تمدد قبل أن تركض.
suffer|يعاني|Many people suffer from back pain.|يعاني كثير من الناس من ألم الظهر.
support|يدعم|My family will support me.|ستدعمني عائلتي.
suppose|يظنّ|I suppose you are right.|أظن أنك على حق.
sweep|يكنس|Sweep the floor every day.|اكنس الأرضية كل يوم.
threaten|يهدّد|They threaten to close the road.|يهددون بإغلاق الطريق.
wake|يستيقظ|I wake at dawn.|أستيقظ عند الفجر.
whistle|يصفّر|He likes to whistle while he works.|يحب أن يصفّر وهو يعمل.
worry|يقلق|Do not worry about me.|لا تقلق عليّ.
yawn|يتثاءب|Long films make me yawn.|الأفلام الطويلة تجعلني أتثاءب.
`,
`
abandon|يهجر|They had to abandon the village.|اضطروا أن يهجروا القرية.
abolish|يلغي (قانوناً)|They want to abolish this old law.|يريدون أن يلغوا هذا القانون القديم.
absorb|يمتص|Towels absorb water.|تمتص المناشف الماء.
accuse|يتهم|Do not accuse me of lying.|لا تتهمني بالكذب.
acquire|يكتسب|Children acquire language quickly.|يكتسب الأطفال اللغة بسرعة.
adapt|يتأقلم|Camels adapt well to the desert.|تتأقلم الجمال جيداً مع الصحراء.
adore|يعشق|My children adore their grandmother.|أطفالي يعشقون جدتهم.
alleviate|يخفف (الألم)|This cream will alleviate the pain.|هذا المرهم سيخفف الألم.
amaze|يُدهش|Her voice will amaze you.|صوتها سيدهشك.
announce|يُعلن|They will announce the winner tonight.|سيعلنون الفائز الليلة.
anticipate|يتوقع|We anticipate heavy traffic.|نتوقع زحاماً شديداً.
applaud|يصفّق|The crowd began to applaud.|بدأ الجمهور يصفق.
approach|يقترب|Do not approach the wild dog.|لا تقترب من الكلب البري.
approve|يصادق على|The manager must approve the plan.|يجب أن يصادق المدير على الخطة.
assemble|يركّب (قطعاً)|It took an hour to assemble the bed.|استغرق تركيب السرير ساعة.
assume|يفترض|I assume you are the new teacher.|أفترض أنك المعلم الجديد.
attain|يبلغ (هدفاً)|She worked for years to attain her goal.|عملت سنوات حتى تبلغ هدفها.
banish|ينفي|The king will banish the traitor.|سينفي الملك الخائن.
beg|يتوسّل|I beg you to stay.|أتوسل إليك أن تبقى.
betray|يخون|I would never betray a friend.|لن أخون صديقاً أبداً.
blame|يلوم|Do not blame yourself.|لا تلُم نفسك.
bleed|ينزف|My finger started to bleed.|بدأ إصبعي ينزف.
bloom|يُزهر|The roses bloom in May.|تزهر الورود في أيار.
boast|يتباهى|He likes to boast about his car.|يحب أن يتباهى بسيارته.
bother|يزعج|Does the noise bother you?|هل تزعجك الضوضاء؟
burst|ينفجر (بالون)|The balloon will burst if you squeeze it.|سينفجر البالون إذا ضغطته.
carve|ينحت|He can carve animals from wood.|يستطيع أن ينحت حيوانات من الخشب.
chase|يطارد|Cats chase mice.|تطارد القطط الفئران.
cheat|يغشّ|He tried to cheat in the exam.|حاول أن يغش في الامتحان.
cherish|يعتزّ بـ|I cherish the memory of that day.|أعتز بذكرى ذلك اليوم.
collapse|ينهار|The old wall may collapse.|قد ينهار الجدار القديم.
comfort|يواسي|She tried to comfort the crying child.|حاولت أن تواسي الطفل الباكي.
compel|يُجبر|They cannot compel him to speak.|لا يستطيعون أن يجبروه على الكلام.
compete|يتنافس|Ten teams compete for the cup.|تتنافس عشرة فرق على الكأس.
conceal|يُخفي|He could not conceal his smile.|لم يستطع أن يخفي ابتسامته.
condemn|يُدين|World leaders condemn the attack.|يدين قادة العالم الهجوم.
confess|يعترف|He decided to confess everything.|قرر أن يعترف بكل شيء.
confuse|يُربك|These signs confuse the drivers.|هذه العلامات تربك السائقين.
conquer|يفتح (بلداً بالحرب)|Alexander wanted to conquer the world.|أراد الإسكندر أن يفتح العالم.
consult|يستشير|Consult your doctor first.|استشر طبيبك أولاً.
contaminate|يلوّث|Oil can contaminate the river.|يمكن للنفط أن يلوث النهر.
convince|يُقنع|I tried to convince my father.|حاولت أن أقنع أبي.
crawl|يحبو|The baby is learning to crawl.|الطفل يتعلم أن يحبو.
criticize|ينتقد|It is easy to criticize others.|من السهل أن تنتقد الآخرين.
crush|يسحق|Crush the garlic with a spoon.|اسحق الثوم بملعقة.
deceive|يخدع|Do not let his smile deceive you.|لا تدع ابتسامته تخدعك.
declare|يصرّح|Do you have anything to declare?|هل لديك شيء تصرّح به؟
decline|ينحدر|His health began to decline.|بدأت صحته تنحدر.
dedicate|يكرّس|She wants to dedicate her life to science.|تريد أن تكرس حياتها للعلم.
delight|يُبهج|The clown will delight the children.|سيبهج المهرج الأطفال.
demolish|يهدم|They will demolish the old cinema.|سيهدمون السينما القديمة.
deny|يُنكر|He will deny that he was there.|سينكر أنه كان هناك.
deprive|يحرم|Nobody can deprive you of your rights.|لا أحد يستطيع أن يحرمك من حقوقك.
descend|ينزل|The path will descend to the river.|سينزل الطريق إلى النهر.
deserve|يستحق|You deserve a rest.|أنت تستحق الراحة.
despise|يحتقر|I despise people who hurt animals.|أحتقر من يؤذي الحيوانات.
deteriorate|يتدهور|The weather may deteriorate tonight.|قد يتدهور الطقس الليلة.
detest|يمقت|They detest each other.|يمقت كل منهما الآخر.
devour|يلتهم|The hungry boys will devour the cake.|سيلتهم الأولاد الجائعون الكعكة.
diminish|يتضاءل|The pain will slowly diminish.|سيتضاءل الألم ببطء.
disappear|يختفي|The stars disappear in the morning.|تختفي النجوم في الصباح.
disappoint|يخيّب الأمل|I do not want to disappoint my parents.|لا أريد أن أخيب أمل والديّ.
dismiss|يصرف من العمل|The company had to dismiss ten workers.|اضطرت الشركة أن تصرف عشرة عمال.
dissolve|يذوب (في سائل)|Salt will dissolve in water.|يذوب الملح في الماء.
distract|يشتّت الانتباه|Phones distract drivers.|الهواتف تشتت انتباه السائقين.
donate|يتبرع|I donate blood twice a year.|أتبرع بالدم مرتين في السنة.
drown|يغرق (شخص)|Children can drown in shallow water.|قد يغرق الأطفال في ماء ضحل.
eliminate|يستأصل|The new system will eliminate mistakes.|النظام الجديد سيستأصل الأخطاء.
embrace|يحتضن|The brothers embrace after ten years.|يحتضن الأخوان بعضهما بعد عشر سنوات.
emerge|يبرز (من مكان)|The sun began to emerge from the clouds.|بدأت الشمس تبرز من بين الغيوم.
endure|يتحمّل|They had to endure a long winter.|اضطروا أن يتحملوا شتاءً طويلاً.
enhance|يعزّز|Salt can enhance the taste.|يمكن للملح أن يعزز الطعم.
entertain|يسلّي|He knows how to entertain his guests.|يعرف كيف يسلّي ضيوفه.
evacuate|يُخلي|Police had to evacuate the building.|اضطرت الشرطة أن تخلي البناية.
exaggerate|يبالغ|You always exaggerate the problem.|أنت دائماً تبالغ في المشكلة.
exceed|يتجاوز|Do not exceed the speed limit.|لا تتجاوز حد السرعة.
exclude|يستثني|Do not exclude anyone from the game.|لا تستثنِ أحداً من اللعبة.
exhaust|يُنهك|Long walks exhaust the old man.|المشي الطويل ينهك الرجل المسن.
expel|يطرد|The school may expel him.|قد تطرده المدرسة.
exploit|يستغل|They exploit poor workers.|يستغلون العمال الفقراء.
fade|يبهت|Colours fade in the sun.|تبهت الألوان في الشمس.
faint|يُغمى عليه|I may faint if I do not eat.|قد يغمى عليّ إذا لم آكل.
flee|يفرّ|Thousands had to flee from the war.|اضطر الآلاف أن يفروا من الحرب.
flourish|يزدهر|Trade began to flourish again.|بدأت التجارة تزدهر من جديد.
forge|يزوّر|He tried to forge my signature.|حاول أن يزوّر توقيعي.
frown|يعبس|Why do you frown when I sing?|لماذا تعبس عندما أغني؟
fulfil|يحقق (حلماً)|She will fulfil her dream one day.|ستحقق حلمها يوماً ما.
glow|يتوهّج|The coals glow in the dark.|يتوهج الجمر في الظلام.
grasp|يستوعب|It took me time to grasp the idea.|احتجت وقتاً حتى أستوعب الفكرة.
harm|يؤذي|This plant can harm animals.|هذه النبتة قد تؤذي الحيوانات.
hesitate|يتردد|Do not hesitate to call me.|لا تتردد في الاتصال بي.
hinder|يعيق|Heavy snow may hinder the rescue.|قد يعيق الثلج الكثيف الإنقاذ.
humiliate|يُذلّ|A good leader does not humiliate people.|القائد الجيد لا يذل الناس.
ignore|يتجاهل|Just ignore his comments.|تجاهل تعليقاته فقط.
imitate|يقلّد|Parrots imitate human voices.|تقلد الببغاوات أصوات البشر.
impose|يفرض|The state will impose a new tax.|ستفرض الدولة ضريبة جديدة.
inhabit|يسكن في|Many tribes inhabit this island.|تسكن قبائل كثيرة في هذه الجزيرة.
inherit|يرث|He will inherit his father's shop.|سيرث محل أبيه.
insist|يُصرّ|I insist on paying the bill.|أصر على دفع الفاتورة.
interrupt|يقاطع|Please do not interrupt me.|أرجوك لا تقاطعني.
invade|يغزو|The army will invade from the north.|سيغزو الجيش من الشمال.
irritate|يهيّج|This soap may irritate your skin.|قد يهيج هذا الصابون جلدك.
lament|يندب|They lament the loss of their home.|يندبون خسارة بيتهم.
linger|يتلكّأ|Do not linger after class.|لا تتلكأ بعد الدرس.
mock|يسخر من|It is cruel to mock his accent.|من القسوة أن تسخر من لهجته.
mourn|يحزن على ميت|They still mourn their son.|ما زالوا يحزنون على ابنهم.
neglect|يُهمل|Do not neglect your teeth.|لا تهمل أسنانك.
nourish|يغذّي|Rain and sun nourish the crops.|يغذي المطر والشمس المحاصيل.
obey|يطيع|Soldiers must obey orders.|يجب أن يطيع الجنود الأوامر.
obtain|يحصل على|You need to obtain a visa first.|يجب أن تحصل على تأشيرة أولاً.
offend|يجرح المشاعر|I did not mean to offend you.|لم أقصد أن أجرح مشاعرك.
omit|يُغفل ذِكر|Do not omit any names from the list.|لا تُغفل ذكر أي اسم في القائمة.
overcome|يتغلب على|She managed to overcome her fear.|استطاعت أن تتغلب على خوفها.
overthrow|يُطيح بـ|The rebels tried to overthrow the king.|حاول المتمردون أن يطيحوا بالملك.
perish|يهلك|Many sailors perish at sea.|يهلك بحارة كثيرون في البحر.
persist|يستمر رغم الصعوبة|You must persist if you want to win.|يجب أن تستمر رغم الصعوبة إذا أردت الفوز.
plead|يناشد|They plead with the judge for mercy.|يناشدون القاضي الرحمة.
plunder|ينهب|The soldiers began to plunder the town.|بدأ الجنود ينهبون البلدة.
postpone|يؤجّل|We must postpone the meeting.|يجب أن نؤجل الاجتماع.
praise|يمدح|Teachers should praise good work.|يجب أن يمدح المعلمون العمل الجيد.
predict|يتنبأ|Nobody can predict the future.|لا أحد يستطيع أن يتنبأ بالمستقبل.
pretend|يتظاهر|He likes to pretend he is asleep.|يحب أن يتظاهر بأنه نائم.
prevail|يسود|I hope justice will prevail.|آمل أن تسود العدالة.
pursue|يلاحق|Police pursue the stolen car.|تلاحق الشرطة السيارة المسروقة.
quarrel|يتخاصم|The sisters rarely quarrel.|نادراً ما تتخاصم الأختان.
recover|يتعافى|He will recover in a few weeks.|سيتعافى خلال أسابيع قليلة.
rehearse|يتدرب على عرض|The actors rehearse every evening.|يتدرب الممثلون كل مساء.
rejoice|يبتهج|The whole city will rejoice tonight.|ستبتهج المدينة كلها الليلة.
rely|يعتمد|You can rely on me.|يمكنك أن تعتمد عليّ.
renounce|يتخلى عن|He had to renounce the throne.|اضطر أن يتخلى عن العرش.
resemble|يشبه|You resemble your mother.|أنت تشبه أمك.
resent|يستاء من|They resent the new rules.|يستاؤون من القوانين الجديدة.
resign|يستقيل|The minister had to resign.|اضطر الوزير أن يستقيل.
resist|يقاوم|I cannot resist fresh bread.|لا أستطيع أن أقاوم الخبز الطازج.
restore|يرمّم|They restore old paintings.|يرممون اللوحات القديمة.
restrain|يكبح|He could not restrain his anger.|لم يستطع أن يكبح غضبه.
reveal|يكشف|She did not reveal the secret.|لم تكشف السر.
scatter|يبعثر|The wind will scatter the papers.|ستبعثر الريح الأوراق.
scold|يوبّخ|Do not scold him, he is only a child.|لا توبخه، إنه مجرد طفل.
seize|يستولي على|Rebels tried to seize the airport.|حاول المتمردون الاستيلاء على المطار.
shatter|يتهشّم|The glass will shatter if it falls.|سيتهشم الزجاج إذا سقط.
shiver|يرتعش من البرد|She began to shiver in the cold.|بدأت ترتعش من البرد.
shrink|ينكمش|Wool can shrink in hot water.|قد ينكمش الصوف في الماء الحار.
sigh|يتنهّد|He would sigh and look at the sea.|كان يتنهد وينظر إلى البحر.
smuggle|يهرّب بضاعة|They tried to smuggle gold.|حاولوا أن يهربوا ذهباً.
soothe|يهدّئ (ألماً)|Warm milk may soothe your throat.|قد يهدئ الحليب الدافئ حلقك.
starve|يتضوّر جوعاً|Many animals starve in winter.|تتضور حيوانات كثيرة جوعاً في الشتاء.
strive|يسعى جاهداً|We strive to do better.|نسعى جاهدين أن نقدم الأفضل.
stumble|يتعثّر|Hold my arm so you do not stumble.|امسك ذراعي حتى لا تتعثر.
submit|يقدّم (طلباً)|Submit your homework by Monday.|قدّم واجبك قبل الاثنين.
suffocate|يختنق|Without air, the fish will suffocate.|بدون هواء ستختنق السمكة.
summarize|يلخّص|Can you summarize the story?|هل يمكنك أن تلخص القصة؟
summon|يستدعي|The court will summon him again.|ستستدعيه المحكمة مرة أخرى.
surrender|يستسلم|They will never surrender.|لن يستسلموا أبداً.
surround|يحيط بـ|Mountains surround the city.|تحيط الجبال بالمدينة.
survive|ينجو|Few plants survive a hot summer.|قليل من النباتات ينجو من صيف حار.
sustain|يُديم|The soil cannot sustain so many trees.|لا تستطيع التربة أن تديم هذا العدد من الأشجار.
swear|يُقسم|I swear I did not take it.|أقسم أني لم آخذه.
tease|يمازح بإغاظة|His friends tease him about his hat.|يمازحه أصدقاؤه بإغاظة حول قبعته.
tempt|يُغري|The smell of bread will tempt you.|ستغريك رائحة الخبز.
tolerate|يتسامح مع|I will not tolerate lies.|لن أتسامح مع الكذب.
torment|يعذّب|Bad dreams torment him.|تعذبه الأحلام المزعجة.
tremble|يرتجف|His hands tremble when he is afraid.|ترتجف يداه عندما يخاف.
undermine|يقوّض|Lies undermine trust.|يقوّض الكذب الثقة.
urge|يحثّ|I urge you to see a doctor.|أحثك على مراجعة طبيب.
vanish|يتلاشى|The ship seemed to vanish in the fog.|بدت السفينة كأنها تتلاشى في الضباب.
wander|يتجوّل|I like to wander in the old market.|أحب أن أتجول في السوق القديم.
weep|ينتحب|She began to weep at the news.|بدأت تنتحب عند سماع الخبر.
wither|يذبل|The flowers wither without water.|تذبل الزهور بدون ماء.
yearn|يتوق|They yearn for peace.|يتوقون إلى السلام.
yield|يرضخ|He refused to yield to their demands.|رفض أن يرضخ لمطالبهم.
`,
  ],
  adjective: [
`
big|كبير|They live in a big house.|يعيشون في بيت كبير.
small|صغير|I have a small bag.|عندي حقيبة صغيرة.
tall|طويل القامة|My brother is very tall.|أخي طويل القامة جداً.
short|قصير|It was a short trip.|كانت رحلة قصيرة.
fast|سريع|This car is very fast.|هذه السيارة سريعة جداً.
slow|بطيء|The internet is slow today.|الإنترنت بطيء اليوم.
hot|حار|July is a hot month.|تموز شهر حار.
cold|بارد|The water is too cold.|الماء بارد جداً.
new|جديد|I like your new shoes.|يعجبني حذاؤك الجديد.
old|قديم|This is an old building.|هذه بناية قديمة.
young|شاب (صغير السن)|She is too young to drive.|هي صغيرة السن على قيادة السيارة.
happy|سعيد|He was happy with his gift.|كان سعيداً بهديته.
sad|حزين|Why are you so sad?|لماذا أنت حزين هكذا؟
angry|غاضب|My father was angry with me.|كان أبي غاضباً مني.
hungry|جائع|I am hungry, let us eat.|أنا جائع، لنأكل.
thirsty|عطشان|The dog is thirsty.|الكلب عطشان.
tired|تعبان|I was tired after work.|كنت تعباناً بعد العمل.
sick|مريض|He stayed home because he was sick.|بقي في البيت لأنه كان مريضاً.
strong|قوي|You need strong arms for this job.|تحتاج ذراعين قويتين لهذا العمل.
weak|ضعيف|The light here is weak.|الضوء هنا ضعيف.
clean|نظيف|The room is clean now.|الغرفة نظيفة الآن.
dirty|وسخ|Do not touch it, your hands are dirty.|لا تلمسه، يداك وسختان.
easy|سهل|The test was easy.|كان الامتحان سهلاً.
difficult|صعب|This is a difficult question.|هذا سؤال صعب.
cheap|رخيص|The food here is cheap and good.|الأكل هنا رخيص وجيد.
expensive|غالي|That watch is too expensive.|تلك الساعة غالية جداً.
beautiful|جميل|What a beautiful day!|يا له من يوم جميل!
ugly|قبيح|He drew an ugly monster.|رسم وحشاً قبيحاً.
heavy|ثقيل|This box is heavy.|هذا الصندوق ثقيل.
light|خفيف|My new laptop is very light.|حاسوبي الجديد خفيف جداً.
full|ممتلئ|The bus is full.|الباص ممتلئ.
empty|فارغ|The bottle is empty.|القنينة فارغة.
wet|مبلل|My clothes are wet from the rain.|ملابسي مبللة من المطر.
dry|جاف|The ground is dry in summer.|الأرض جافة في الصيف.
soft|ناعم|This pillow is soft.|هذه المخدة ناعمة.
loud|عالي الصوت|The music was very loud.|كانت الموسيقى عالية الصوت جداً.
quiet|هادئ|The house is quiet at night.|البيت هادئ في الليل.
rich|غني|He became rich from his farm.|أصبح غنياً من مزرعته.
poor|فقير|They help poor families.|يساعدون العائلات الفقيرة.
kind|طيب|Your mother is a kind woman.|أمك امرأة طيبة.
brave|شجاع|The brave man saved the child.|الرجل الشجاع أنقذ الطفل.
clever|ذكي|She is a clever student.|هي طالبة ذكية.
lazy|كسول|The lazy cat sleeps all day.|القطة الكسولة تنام طول اليوم.
funny|مضحك|He told a funny joke.|حكى نكتة مضحكة.
busy|مشغول|I am busy this week.|أنا مشغول هذا الأسبوع.
late|متأخر|Sorry, I am late.|آسف، أنا متأخر.
early|مبكر|We took an early train.|أخذنا قطاراً مبكراً.
sweet|حلو المذاق|These oranges are sweet.|هذا البرتقال حلو المذاق.
sour|حامض|Lemons taste sour.|طعم الليمون حامض.
salty|مالح|The soup is too salty.|الشوربة مالحة جداً.
dark|مظلم|It is dark outside.|الجو مظلم في الخارج.
bright|ساطع|The sun is bright this morning.|الشمس ساطعة هذا الصباح.
wide|عريض|The river is wide here.|النهر عريض هنا.
deep|عميق|The lake is very deep.|البحيرة عميقة جداً.
high|مرتفع|That is a high mountain.|ذلك جبل مرتفع.
round|دائري|We sat at a round table.|جلسنا حول طاولة دائرية.
sharp|حاد|A sharp knife cuts easily.|السكين الحادة تقطع بسهولة.
safe|آمن|This road is safe at night.|هذا الطريق آمن في الليل.
dangerous|خطير|Swimming here is dangerous.|السباحة هنا خطيرة.
famous|مشهور|He is a famous singer.|هو مغنٍ مشهور.
fresh|طازج|I bought fresh fish.|اشتريت سمكاً طازجاً.
free|مجاني|The museum is free on Fridays.|المتحف مجاني أيام الجمعة.
wrong|خاطئ|You took the wrong bus.|أخذت الباص الخاطئ.
healthy|صحي|Vegetables are healthy food.|الخضروات طعام صحي.
long|طويل|She has a long name.|اسمها طويل.
near|قريب|The school is near.|المدرسة قريبة.
black|أسود|He drives a black car.|يقود سيارة سوداء.
white|أبيض|The walls are white.|الجدران بيضاء.
green|أخضر|The leaves are green.|الأوراق خضراء.
yellow|أصفر|I like the yellow flowers.|تعجبني الزهور الصفراء.
blue|أزرق|The sky is blue.|السماء زرقاء.
first|أول|Today is my first day at work.|اليوم أول يوم لي في العمل.
last|أخير|This is the last piece of cake.|هذه القطعة الأخيرة من الكعكة.
`,
`
honest|صادق|He is an honest man.|هو رجل صادق.
polite|مؤدب|She is always polite to guests.|هي مؤدبة دائماً مع الضيوف.
rude|وقح|That was a rude answer.|كان ذلك جواباً وقحاً.
patient|صبور|Be patient with small children.|كن صبوراً مع الأطفال الصغار.
proud|فخور|We are proud of you.|نحن فخورون بك.
shy|خجول|The shy boy did not speak.|لم يتكلم الولد الخجول.
jealous|غيور|He is jealous of his brother.|هو يغار من أخيه.
selfish|أناني|Do not be selfish, share your food.|لا تكن أنانياً، شارك طعامك.
generous|كريم|My generous aunt gives to everyone.|عمتي الكريمة تعطي الجميع.
greedy|طمّاع|The greedy king wanted more gold.|الملك الطماع أراد ذهباً أكثر.
stubborn|عنيد|He is as stubborn as a mule.|هو عنيد مثل البغل.
curious|فضولي|Curious children ask many questions.|الأطفال الفضوليون يسألون كثيراً.
careful|حذِر|Be careful on the wet floor.|كن حذراً على الأرضية المبللة.
careless|مُهمِل|One careless driver caused the accident.|سائق مُهمل واحد سبب الحادث.
nervous|متوتر|I was nervous before the exam.|كنت متوتراً قبل الامتحان.
afraid|خائف|She is afraid of the dark.|هي خائفة من الظلام.
surprised|متفاجئ|I was surprised by the news.|كنت متفاجئاً بالخبر.
bored|يشعر بالملل|The bored students looked at the clock.|الطلاب الذين يشعرون بالملل نظروا إلى الساعة.
excited|متحمس|The kids are excited about the trip.|الأطفال متحمسون للرحلة.
lonely|وحيد|He felt lonely in the new city.|شعر بأنه وحيد في المدينة الجديدة.
calm|هادئ الأعصاب|Stay calm and call for help.|ابقَ هادئ الأعصاب واطلب المساعدة.
serious|جادّ|Are you serious or joking?|هل أنت جاد أم تمزح؟
strange|غريب|I heard a strange sound.|سمعت صوتاً غريباً.
common|شائع|This is a common mistake.|هذا خطأ شائع.
rare|نادر|This is a rare bird.|هذا طير نادر.
useful|مفيد|He gave me a useful book.|أعطاني كتاباً مفيداً.
useless|عديم الفائدة|This broken pen is useless.|هذا القلم المكسور عديم الفائدة.
necessary|ضروري|Water is necessary for life.|الماء ضروري للحياة.
possible|ممكن|Is it possible to change the date?|هل من الممكن تغيير الموعد؟
impossible|مستحيل|Nothing is impossible.|لا شيء مستحيل.
important|مهم|This is an important letter.|هذه رسالة مهمة.
simple|بسيط|The plan is simple.|الخطة بسيطة.
complicated|معقّد|The instructions are complicated.|التعليمات معقّدة.
true|صحيح|Is that story true?|هل تلك القصة صحيحة؟
false|غير صحيح|He gave a false name.|أعطى اسماً غير صحيح.
equal|متساوٍ|Cut it into two equal parts.|قطّعه إلى جزأين متساويين.
similar|مشابه|Your bag is similar to mine.|حقيبتك مشابهة لحقيبتي.
different|مختلف|The twins have different hobbies.|للتوأم هوايات مختلفة.
modern|حديث|They live in a modern house.|يعيشون في بيت حديث.
ancient|عتيق جداً|Babylon is an ancient city.|بابل مدينة عتيقة جداً.
narrow|ضيّق|The street is too narrow for a bus.|الشارع ضيّق جداً على الباص.
thick|سميك|He was reading a thick book.|كان يقرأ كتاباً سميكاً.
thin|رفيع|Cut the cheese into thin pieces.|قطّع الجبن إلى قطع رفيعة.
flat|مسطّح|The land here is flat.|الأرض هنا مسطحة.
smooth|أملس|The stone is smooth and cold.|الحجر أملس وبارد.
rough|خشن|His hands are rough from hard work.|يداه خشنتان من العمل الشاق.
tight|ضيّق (ملابس)|These shoes are too tight.|هذا الحذاء ضيق جداً.
loose|رخو|One of the screws is loose.|أحد البراغي رخو.
broken|مكسور|The chair is broken.|الكرسي مكسور.
bitter|مُرّ|The medicine tastes bitter.|طعم الدواء مُرّ.
spicy|حارّ (بالبهارات)|I love spicy food.|أحب الأكل الحار بالبهارات.
delicious|لذيذ|Your cake is delicious.|كعكتك لذيذة.
raw|نيء|Some people eat raw fish.|بعض الناس يأكلون السمك النيء.
ripe|ناضج|The dates are ripe now.|التمر ناضج الآن.
rotten|متعفّن|Throw away the rotten apple.|ارمِ التفاحة المتعفنة.
frozen|مجمّد|We bought frozen vegetables.|اشترينا خضروات مجمّدة.
warm|دافئ|Wear warm clothes in winter.|البس ملابس دافئة في الشتاء.
cloudy|غائم|It was a cloudy morning.|كان صباحاً غائماً.
foggy|ضبابي|Drive slowly on foggy days.|قد السيارة ببطء في الأيام الضبابية.
asleep|نائم|The baby is asleep.|الطفل نائم.
awake|مستيقظ|I was awake all night.|كنت مستيقظاً طول الليل.
alive|على قيد الحياة|His grandfather is still alive.|جده ما زال على قيد الحياة.
dead|ميّت|The plant is dead.|النبتة ميتة.
blind|أعمى|The dog helps the blind man.|الكلب يساعد الرجل الأعمى.
deaf|أصمّ|She is deaf in one ear.|هي صماء في أذن واحدة.
bald|أصلع|My uncle is bald.|عمي أصلع.
married|متزوج|Are you married?|هل أنت متزوج؟
single|أعزب|He is thirty and still single.|عمره ثلاثون وما زال أعزب.
pregnant|حامل|The pregnant woman sat down.|جلست المرأة الحامل.
foreign|أجنبي|She speaks two foreign languages.|تتكلم لغتين أجنبيتين.
local|محلي|We ate at a local restaurant.|أكلنا في مطعم محلي.
public|عام|This is a public park.|هذه حديقة عامة.
private|خاص|This is a private road.|هذا طريق خاص.
daily|يومي|A daily walk is good for you.|المشي اليومي مفيد لك.
sudden|مفاجئ|There was a sudden noise.|كان هناك صوت مفاجئ.
huge|ضخم|An elephant is a huge animal.|الفيل حيوان ضخم.
tiny|صغير جداً|A tiny insect was on the leaf.|كانت حشرة صغيرة جداً على الورقة.
enough|كافٍ|We have enough time.|عندنا وقت كافٍ.
extra|إضافي|Bring an extra blanket.|اجلب بطانية إضافية.
wild|برّي|Wild animals live in this forest.|تعيش حيوانات برية في هذه الغابة.
friendly|ودود|The people here are friendly.|الناس هنا ودودون.
handsome|وسيم|The handsome actor smiled.|ابتسم الممثل الوسيم.
ready|جاهز|Dinner is ready.|العشاء جاهز.
certain|متأكد|I am certain that I locked the door.|أنا متأكد أني قفلت الباب.
lucky|محظوظ|You are lucky to have such friends.|أنت محظوظ بمثل هؤلاء الأصدقاء.
guilty|مذنب|The judge said he was guilty.|قال القاضي إنه مذنب.
innocent|بريء|The innocent man went home.|عاد الرجل البريء إلى بيته.
crowded|مزدحم|The market is crowded on Fridays.|السوق مزدحم أيام الجمعة.
comfortable|مريح|This chair is comfortable.|هذا الكرسي مريح.
familiar|مألوف|His face is familiar to me.|وجهه مألوف لي.
wise|حكيم|The wise old man gave an answer.|أعطى الشيخ الحكيم جواباً.
foolish|أحمق|It was a foolish idea.|كانت فكرة حمقاء.
active|نشيط|My grandmother is still active.|جدتي ما زالت نشيطة.
bare|عارٍ|He walked on the sand with bare feet.|مشى على الرمل بأقدام عارية.
boiling|يغلي (حار جداً)|Be careful, the water is boiling.|انتبه، الماء يغلي.
central|مركزي|The central station is busy.|المحطة المركزية مزدحمة.
cheerful|مرح|She has a cheerful smile.|عندها ابتسامة مرحة.
complete|كامل|I have the complete set of stamps.|عندي مجموعة الطوابع كاملة.
confused|مرتبك|The confused tourist looked at the map.|نظر السائح المرتبك إلى الخريطة.
cooked|مطبوخ|The rice is cooked.|الرز مطبوخ.
creative|مبدع|Our art teacher is very creative.|معلم الفن عندنا مبدع جداً.
curly|مجعّد|The boy has curly hair.|للولد شعر مجعد.
drunk|سكران|The drunk man could not walk.|لم يستطع الرجل السكران أن يمشي.
electric|كهربائي|He bought an electric car.|اشترى سيارة كهربائية.
exciting|مشوّق|The end of the film was exciting.|كانت نهاية الفيلم مشوّقة.
fair|منصف|The judge was fair to everyone.|كان القاضي منصفاً مع الجميع.
fat|سمين|The fat cat sleeps by the fire.|تنام القطة السمينة قرب النار.
favourite|مفضّل|Blue is my favourite colour.|الأزرق لوني المفضل.
golden|ذهبي|She has golden hair.|شعرها ذهبي.
hidden|مَخفي|They found a hidden door.|وجدوا باباً مخفياً.
historical|تاريخي|It is a historical film.|إنه فيلم تاريخي.
human|بشري|The human body needs water.|يحتاج الجسم البشري الماء.
imaginary|خيالي|The child has an imaginary friend.|للطفل صديق خيالي.
independent|مستقل|The country became independent in 1932.|أصبح البلد مستقلاً سنة 1932.
international|دولي|This is an international airport.|هذا مطار دولي.
lost|ضائع|We found the lost key.|وجدنا المفتاح الضائع.
low|منخفض|The table is too low.|الطاولة منخفضة جداً.
main|رئيسي|The main road is closed.|الطريق الرئيسي مغلق.
military|عسكري|He wore a military uniform.|لبس زياً عسكرياً.
missing|مفقود|The missing boy was found safe.|عُثر على الولد المفقود سالماً.
muddy|موحل|Take off your muddy boots.|اخلع حذاءك الموحل.
mysterious|غامض|A mysterious man knocked on the door.|طرق رجل غامض الباب.
natural|طبيعي|This juice is natural.|هذا العصير طبيعي.
nuclear|نووي|The country has two nuclear plants.|في البلد محطتان نوويتان.
official|رسمي|Arabic is the official language.|العربية هي اللغة الرسمية.
peaceful|مسالم|They are a peaceful people.|هم شعب مسالم.
perfect|مثالي|It was a perfect day.|كان يوماً مثالياً.
pleasant|لطيف|We had a pleasant evening.|قضينا مساءً لطيفاً.
poisonous|سامّ|Some mushrooms are poisonous.|بعض أنواع الفطر سامة.
popular|محبوب من الناس|He is a popular singer.|هو مغنٍ محبوب من الناس.
powerful|ذو نفوذ|She is the most powerful woman in the country.|هي أكثر امرأة ذات نفوذ في البلد.
practical|عملي|It is a cheap and practical car.|هي سيارة رخيصة وعملية.
religious|متديّن|My grandparents are religious.|جدي وجدتي متدينان.
responsible|مسؤول|Who is responsible for this mess?|من المسؤول عن هذه الفوضى؟
royal|ملكي|The royal family lives here.|تعيش هنا العائلة الملكية.
satisfied|راضٍ|I am satisfied with the result.|أنا راضٍ عن النتيجة.
scary|مرعب|That was a scary film.|كان ذلك فيلماً مرعباً.
silly|سخيف|Stop asking silly questions.|توقف عن الأسئلة السخيفة.
slippery|زَلِق|The floor is wet and slippery.|الأرضية مبللة وزلقة.
social|اجتماعي|Humans are social animals.|البشر كائنات اجتماعية.
solid|صلب|Ice is solid water.|الثلج ماء صلب.
special|خاص مميّز|Today is a special day for us.|اليوم يوم خاص ومميز لنا.
square|مربع الشكل|The room is almost square.|الغرفة مربعة الشكل تقريباً.
stupid|غبي|It was a stupid mistake.|كان خطأ غبياً.
successful|ناجح|She is a successful writer.|هي كاتبة ناجحة.
sunny|مشمس|It is sunny and warm today.|الجو مشمس ودافئ اليوم.
talented|موهوب|He is a talented young player.|هو لاعب شاب موهوب.
terrible|فظيع|The traffic was terrible.|كان الزحام فظيعاً.
typical|نموذجي معتاد|This is a typical Iraqi breakfast.|هذا فطور عراقي نموذجي.
unknown|مجهول|The author of the poem is unknown.|كاتب القصيدة مجهول.
usual|معتاد|He sat in his usual place.|جلس في مكانه المعتاد.
various|متعدد الأنواع|We sell various kinds of cheese.|نبيع أنواعاً متعددة من الجبن.
`,
`
absurd|سخيف (غير منطقي)|What an absurd idea!|يا لها من فكرة سخيفة!
abundant|وفير|Fish are abundant in this lake.|السمك وفير في هذه البحيرة.
adjacent|مجاور|He works in the adjacent room.|يعمل في الغرفة المجاورة.
affluent|ثري|They live in an affluent area.|يعيشون في منطقة ثرية.
aloof|متحفّظ (بعيد عن الناس)|He seems aloof, but he is kind.|يبدو متحفظاً لكنه طيب.
ambiguous|غامض المعنى|His answer was ambiguous.|كان جوابه غامض المعنى.
ambitious|طموح|She is an ambitious young doctor.|هي طبيبة شابة طموحة.
annual|سنوي|The annual meeting is in March.|الاجتماع السنوي في آذار.
anonymous|مجهول الاسم|He received an anonymous letter.|استلم رسالة مجهولة الاسم.
anxious|قَلِق|Parents are anxious on exam days.|يكون الأهل قلقين أيام الامتحانات.
apparent|ظاهر|There was no apparent reason.|لم يكن هناك سبب ظاهر.
arrogant|متغطرس|Nobody likes an arrogant boss.|لا أحد يحب مديراً متغطرساً.
astonished|مذهول|I was astonished by the price.|كنت مذهولاً من السعر.
authentic|أصلي|This is an authentic Roman coin.|هذه عملة رومانية أصلية.
awkward|مُحرِج|There was an awkward silence.|ساد صمت محرج.
barren|قاحل|Nothing grows on this barren land.|لا شيء ينمو في هذه الأرض القاحلة.
blunt|غير حاد|The knife is blunt and useless.|السكين غير حادة وبلا فائدة.
brief|موجز|He gave a brief speech.|ألقى كلمة موجزة.
brittle|هشّ سهل الكسر|Old bones become brittle.|تصبح العظام القديمة هشة سهلة الكسر.
captive|أسير|The captive soldiers were set free.|أُطلق سراح الجنود الأسرى.
casual|غير رسمي (ملابس)|You can wear casual clothes to the party.|يمكنك أن تلبس ملابس غير رسمية في الحفلة.
cautious|محترس|Be cautious when you buy online.|كن محترساً عندما تشتري عبر الإنترنت.
charming|ساحر|They stayed in a charming old house.|أقاموا في بيت قديم ساحر.
clumsy|أخرق|The clumsy waiter dropped the plates.|أسقط النادل الأخرق الصحون.
coherent|مترابط|He could not give a coherent answer.|لم يستطع أن يعطي جواباً مترابطاً.
compulsory|إجباري|School is compulsory until fifteen.|المدرسة إجبارية حتى الخامسة عشرة.
confident|واثق|She felt confident before the race.|شعرت بأنها واثقة قبل السباق.
contagious|مُعدٍ|The flu is very contagious.|الإنفلونزا معدية جداً.
controversial|مثير للجدل|It was a controversial decision.|كان قراراً مثيراً للجدل.
corrupt|فاسد (يأخذ رشوة)|The corrupt minister lost his job.|خسر الوزير الفاسد منصبه.
cosy|دافئ ومريح (مكان)|We sat in a cosy little room.|جلسنا في غرفة صغيرة دافئة ومريحة.
cowardly|جبان|It was a cowardly attack.|كان هجوماً جباناً.
crucial|حاسم|This is a crucial moment.|هذه لحظة حاسمة.
cruel|قاسي القلب|The cruel man hit his horse.|ضرب الرجل القاسي حصانه.
cunning|ماكر|The cunning fox escaped again.|هرب الثعلب الماكر مرة أخرى.
decent|لائق|He wants a decent job.|يريد عملاً لائقاً.
deliberate|متعمّد|It was a deliberate mistake.|كان خطأ متعمداً.
delicate|رقيق (ينكسر بسهولة)|These cups are very delicate.|هذه الأكواب رقيقة جداً.
dense|كثيف|We could not see through the dense fog.|لم نستطع الرؤية عبر الضباب الكثيف.
desperate|يائس|He was desperate for work.|كان يائساً في البحث عن عمل.
diligent|مجتهد|She is the most diligent student in class.|هي أكثر طالبة مجتهدة في الصف.
disgusting|مقرف|The smell was disgusting.|كانت الرائحة مقرفة.
distant|بعيد|We heard distant music.|سمعنا موسيقى بعيدة.
diverse|متنوع|The city has a diverse population.|في المدينة سكان متنوعون.
dizzy|دائخ|I feel dizzy when I stand up.|أشعر أني دائخ عندما أقف.
drowsy|نعسان|This medicine makes me drowsy.|هذا الدواء يجعلني نعساناً.
dull|باهت مملّ|It was a dull film.|كان فيلماً باهتاً ومملاً.
durable|متين|These boots are durable.|هذا الحذاء متين.
eager|متلهّف|The students are eager to learn.|الطلاب متلهفون للتعلم.
eccentric|غريب الأطوار|My eccentric uncle keeps ten parrots.|عمي غريب الأطوار يربي عشرة ببغاوات.
elegant|أنيق|She wore an elegant black dress.|لبست فستاناً أسود أنيقاً.
eloquent|فصيح|He was an eloquent speaker.|كان خطيباً فصيحاً.
embarrassed|مُحرَج|I was embarrassed by my mistake.|كنت محرجاً من خطئي.
enormous|هائل|They live in an enormous palace.|يعيشون في قصر هائل.
essential|أساسي|Sleep is essential for health.|النوم أساسي للصحة.
eternal|أبدي|They promised eternal friendship.|تعاهدا على صداقة أبدية.
exhausted|منهك|We were exhausted after the climb.|كنا منهكين بعد التسلق.
extinct|منقرض|The dodo is an extinct bird.|الدودو طير منقرض.
faithful|وفيّ|The faithful dog waited for years.|انتظر الكلب الوفي سنوات.
fatal|مميت|He made a fatal mistake.|ارتكب خطأ مميتاً.
fertile|خصب|The land near the river is fertile.|الأرض قرب النهر خصبة.
fierce|شرس|A fierce dog guards the house.|كلب شرس يحرس البيت.
flexible|مرن|Dancers need flexible bodies.|يحتاج الراقصون أجساماً مرنة.
fluent|طليق اللسان|He is fluent in Turkish.|هو طليق اللسان بالتركية.
fragile|قابل للكسر|Be careful, the box is fragile.|انتبه، الصندوق قابل للكسر.
frequent|متكرر|He is a frequent visitor here.|هو زائر متكرر هنا.
furious|شديد الغضب|My boss was furious with me.|كان مديري شديد الغضب مني.
genuine|حقيقي غير مزيّف|This is genuine leather.|هذا جلد حقيقي غير مزيف.
gloomy|كئيب|It was a gloomy winter day.|كان يوم شتاء كئيباً.
gorgeous|فاتن|She looked gorgeous in blue.|بدت فاتنة باللون الأزرق.
gradual|تدريجي|There was a gradual change in his mood.|كان هناك تغير تدريجي في مزاجه.
grateful|ممتنّ|I am grateful for your help.|أنا ممتن لمساعدتك.
harmless|غير مؤذٍ|This snake is harmless.|هذه الأفعى غير مؤذية.
harsh|قاسٍ|They survived a harsh winter.|نجوا من شتاء قاسٍ.
hasty|متسرّع|Do not make a hasty decision.|لا تتخذ قراراً متسرعاً.
hideous|بشع|He wore a hideous mask.|لبس قناعاً بشعاً.
hollow|مجوّف|The owl lives in a hollow tree.|تعيش البومة في شجرة مجوفة.
hostile|عدائي|The crowd was hostile to him.|كان الجمهور عدائياً نحوه.
humble|متواضع|He is rich but humble.|هو غني لكنه متواضع.
humid|رطب (جو)|Basra is hot and humid in August.|البصرة حارة ورطبة في آب.
idle|عاطل بلا عمل|The machines were idle all week.|كانت المكائن عاطلة طول الأسبوع.
illegal|غير قانوني|It is illegal to park here.|الوقوف هنا غير قانوني.
immense|شاسع|The desert is immense.|الصحراء شاسعة.
impatient|قليل الصبر|He is impatient in traffic.|هو قليل الصبر في الزحام.
inevitable|محتوم|Change is inevitable.|التغيير محتوم.
infinite|لا نهائي|The universe may be infinite.|قد يكون الكون لا نهائياً.
insane|مجنون|You would be insane to go out in this storm.|ستكون مجنوناً لو خرجت في هذه العاصفة.
intense|شديد|The heat was intense.|كان الحر شديداً.
invisible|غير مرئي|Air is invisible.|الهواء غير مرئي.
keen|شغوف|He is a keen reader.|هو قارئ شغوف.
legitimate|شرعي|The boy was the legitimate king.|كان الصبي هو الملك الشرعي.
lethal|قاتل|This poison is lethal.|هذا السم قاتل.
literate|يعرف القراءة والكتابة|Half the villagers were literate.|كان نصف أهل القرية يعرفون القراءة والكتابة.
magnificent|مهيب رائع|The palace has a magnificent garden.|للقصر حديقة مهيبة رائعة.
mandatory|إلزامي|Helmets are mandatory on this site.|الخوذ إلزامية في هذا الموقع.
mature|ناضج العقل|She is very mature for her age.|هي ناضجة العقل بالنسبة لعمرها.
melancholy|شجيّ (حزين)|He played a melancholy song.|عزف أغنية شجية.
mighty|جبّار|The mighty river flooded the plain.|أغرق النهر الجبار السهل.
miserable|تعيس|He was miserable without his friends.|كان تعيساً بدون أصدقائه.
modest|محتشم|She chose a modest dress.|اختارت فستاناً محتشماً.
moist|رطب قليلاً|Keep the soil moist.|أبقِ التربة رطبة قليلاً.
monotonous|رتيب|His voice is slow and monotonous.|صوته بطيء ورتيب.
naive|ساذج|I was too naive to see the trick.|كنت ساذجاً جداً فلم أرَ الخدعة.
notorious|سيئ السمعة|He was a notorious pirate.|كان قرصاناً سيئ السمعة.
numb|خدران|My fingers are numb from the cold.|أصابعي خدرانة من البرد.
obedient|مطيع|The dog is very obedient.|الكلب مطيع جداً.
obscure|مغمور (غير معروف)|He quoted an obscure poet.|اقتبس من شاعر مغمور.
obsolete|عفا عليه الزمن|Typewriters are now obsolete.|آلات الكتابة عفا عليها الزمن.
obstinate|مكابر|The obstinate child would not eat.|رفض الطفل المكابر أن يأكل.
obvious|واضح|The answer is obvious.|الجواب واضح.
odd|غير مألوف|It is odd that he did not call.|من غير المألوف أنه لم يتصل.
optimistic|متفائل|I am optimistic about the future.|أنا متفائل بالمستقبل.
pale|شاحب|You look pale, sit down.|تبدو شاحباً، اجلس.
peculiar|عجيب|The fruit has a peculiar shape.|للفاكهة شكل عجيب.
permanent|دائم|He found a permanent job.|وجد عملاً دائماً.
pessimistic|متشائم|Do not be so pessimistic.|لا تكن متشائماً هكذا.
precious|نفيس|Water is precious in the desert.|الماء نفيس في الصحراء.
precise|دقيق|I need precise numbers.|أحتاج أرقاماً دقيقة.
profound|بالغ العمق|The book had a profound effect on me.|كان للكتاب أثر بالغ العمق فيّ.
prosperous|مزدهر|It was a prosperous trading city.|كانت مدينة تجارية مزدهرة.
prudent|متبصّر|It is prudent to save some money.|من التبصّر أن تدخر بعض المال.
radical|جذري|The school needs radical change.|تحتاج المدرسة تغييراً جذرياً.
reckless|متهوّر|Reckless driving kills people.|القيادة المتهورة تقتل الناس.
redundant|زائد عن الحاجة|This word is redundant here.|هذه الكلمة زائدة عن الحاجة هنا.
reliable|يُعتمد عليه|I need a reliable car.|أحتاج سيارة يُعتمد عليها.
reluctant|متردد|He was reluctant to speak.|كان متردداً في الكلام.
remote|ناءٍ|They live in a remote village.|يعيشون في قرية نائية.
resilient|يتعافى بسرعة من الصعاب|Children are often resilient.|الأطفال غالباً يتعافون بسرعة من الصعاب.
ridiculous|مضحك وسخيف|You look ridiculous in that hat.|تبدو مضحكاً وسخيفاً بتلك القبعة.
rigid|صلب لا ينثني|The frame is made of rigid plastic.|الإطار من بلاستيك صلب لا ينثني.
ruthless|عديم الرحمة|He was a ruthless king.|كان ملكاً عديم الرحمة.
sacred|مقدّس|This is a sacred place.|هذا مكان مقدس.
scarce|شحيح|Jobs are scarce here.|فرص العمل شحيحة هنا.
sensible|عاقل|She gave me sensible advice.|أعطتني نصيحة عاقلة.
sensitive|حسّاس|He is sensitive to loud sounds.|هو حساس للأصوات العالية.
severe|حادّ وخطير (مرض)|She has a severe illness.|عندها مرض حاد وخطير.
shallow|ضحل|The children swim in shallow water.|يسبح الأطفال في ماء ضحل.
sincere|مخلص|Please accept my sincere thanks.|أرجو أن تقبل شكري المخلص.
sinister|مشؤوم|There was something sinister about the house.|كان في البيت شيء مشؤوم.
skeptical|مرتاب|I am skeptical about his story.|أنا مرتاب من قصته.
sober|رصين|He wore a sober grey suit.|لبس بدلة رمادية رصينة.
solemn|وقور|It was a solemn ceremony.|كانت مراسم وقورة.
spacious|واسع|They have a spacious living room.|عندهم غرفة معيشة واسعة.
splendid|بهيّ|We had a splendid view of the sea.|كان لدينا منظر بهي للبحر.
spontaneous|عفوي|Her spontaneous laugh surprised us.|فاجأتنا ضحكتها العفوية.
steep|شديد الانحدار|The path is steep and long.|الطريق شديد الانحدار وطويل.
sterile|معقّم|The doctor used a sterile needle.|استخدم الطبيب إبرة معقمة.
stiff|متيبّس|My neck is stiff this morning.|رقبتي متيبسة هذا الصباح.
subtle|خفيّ (بالكاد يُلاحظ)|There is a subtle difference between them.|يوجد فرق خفي بينهما.
superficial|سطحي|He has only a superficial knowledge of art.|معرفته بالفن سطحية فقط.
suspicious|مُريب|The police saw a suspicious car.|رأت الشرطة سيارة مريبة.
swift|خاطف السرعة|The swift horse won every race.|فاز الحصان خاطف السرعة بكل سباق.
tedious|مضجر|Filling in forms is tedious.|ملء الاستمارات عمل مضجر.
temporary|مؤقت|This is only a temporary solution.|هذا حل مؤقت فقط.
tender|طري (لحم)|The meat was tender and hot.|كان اللحم طرياً وحاراً.
thorough|شامل|The doctor did a thorough examination.|أجرى الطبيب فحصاً شاملاً.
timid|هيّاب|The timid cat hid from us.|اختبأت القطة الهيّابة منا.
toxic|سامّ|The factory produces toxic smoke.|ينتج المصنع دخاناً ساماً.
tranquil|ساكن هادئ|We camped by a tranquil lake.|خيّمنا قرب بحيرة ساكنة هادئة.
transparent|شفاف|The box has a transparent lid.|للصندوق غطاء شفاف.
trivial|تافه|They argue about trivial things.|يتجادلون حول أمور تافهة.
ubiquitous|موجود في كل مكان|Phones are ubiquitous today.|الهواتف موجودة في كل مكان اليوم.
unanimous|بالإجماع|The vote was unanimous.|كان التصويت بالإجماع.
urgent|عاجل|I have an urgent message for you.|عندي رسالة عاجلة لك.
vacant|شاغر|The seat next to me is vacant.|المقعد الذي بجانبي شاغر.
vague|مبهم|I have only a vague memory of him.|عندي ذكرى مبهمة عنه فقط.
vain|مغرور بمظهره|The vain prince loved his mirror.|أحب الأمير المغرور بمظهره مرآته.
valid|ساري المفعول|Your ticket is not valid today.|تذكرتك غير سارية المفعول اليوم.
vast|مترامي الأطراف|Russia is a vast country.|روسيا بلد مترامي الأطراف.
vicious|ضارٍ|A vicious dog attacked him.|هاجمه كلب ضارٍ.
violent|عنيف|There was a violent storm at sea.|كانت هناك عاصفة عنيفة في البحر.
vivid|نابض بالألوان|She painted with vivid colours.|رسمت بألوان نابضة.
vulnerable|معرّض للأذى|Old people are vulnerable to the cold.|كبار السن معرضون للأذى من البرد.
weary|مرهق|The weary travellers stopped to rest.|توقف المسافرون المرهقون ليرتاحوا.
wicked|شرير|The wicked witch lives in the forest.|تعيش الساحرة الشريرة في الغابة.
worthless|عديم القيمة|The old coins were worthless.|كانت العملات القديمة عديمة القيمة.
`,
  ],
  adverb: [
`
always|دائماً|She always comes on time.|تأتي دائماً في الوقت المحدد.
never|أبداً (ولا مرة)|I never eat meat.|لا آكل اللحم أبداً.
often|غالباً|We often eat at my uncle's house.|غالباً نأكل في بيت عمي.
sometimes|أحياناً|Sometimes I walk to work.|أحياناً أمشي إلى العمل.
soon|قريباً|The summer holiday will start soon.|ستبدأ العطلة الصيفية قريباً.
yesterday|أمس|It was very windy yesterday.|كان الجو عاصفاً جداً أمس.
tomorrow|غداً|Tomorrow is my birthday.|غداً عيد ميلادي.
together|معاً|Let us work together.|لنعمل معاً.
quickly|بسرعة|He ate his food quickly.|أكل طعامه بسرعة.
slowly|ببطء|Please speak slowly.|تكلم ببطء من فضلك.
again|مرة ثانية|Read the question again.|اقرأ السؤال مرة ثانية.
outside|في الخارج|The children are playing outside.|الأطفال يلعبون في الخارج.
upstairs|في الطابق العلوي|My room is upstairs.|غرفتي في الطابق العلوي.
tonight|هذه الليلة|We are having fish tonight.|سنأكل السمك هذه الليلة.
almost|تقريباً|I am almost ready.|أنا جاهز تقريباً.
only|فقط|I have only one brother.|عندي أخ واحد فقط.
now|الآن|I am busy now.|أنا مشغول الآن.
today|اليوم|We have no school today.|ليس عندنا مدرسة اليوم.
very|جداً|The water is very cold.|الماء بارد جداً.
inside|في الداخل|Come inside, it is raining.|تعال إلى الداخل، إنها تمطر.
`,
`
suddenly|فجأة|Suddenly, the lights went out.|فجأة انطفأت الأضواء.
finally|أخيراً|We finally arrived home.|أخيراً وصلنا إلى البيت.
recently|مؤخراً|I recently moved to Erbil.|انتقلت مؤخراً إلى أربيل.
immediately|فوراً|Call me immediately.|اتصل بي فوراً.
usually|عادةً|I usually wake up at six.|عادةً أستيقظ في السادسة.
rarely|نادراً|It rarely rains in summer.|نادراً ما تمطر في الصيف.
probably|على الأرجح|He is probably at home.|هو على الأرجح في البيت.
certainly|بالتأكيد|She will certainly pass.|ستنجح بالتأكيد.
exactly|بالضبط|It is exactly five o'clock.|الساعة الخامسة بالضبط.
completely|كلياً|I completely forgot your birthday.|نسيت عيد ميلادك كلياً.
carefully|بحذر|Open the box carefully.|افتح الصندوق بحذر.
easily|بسهولة|He solved it easily.|حلها بسهولة.
quietly|بهدوء|She closed the door quietly.|أغلقت الباب بهدوء.
especially|خصوصاً|I love fruit, especially grapes.|أحب الفواكه، خصوصاً العنب.
instead|بدلاً من ذلك|Do not drive, walk instead.|لا تقد السيارة، امشِ بدلاً من ذلك.
abroad|خارج البلد|My cousin studies abroad.|ابن عمي يدرس خارج البلد.
everywhere|في كل مكان|There was sand everywhere.|كان الرمل في كل مكان.
nearby|بالقرب|Is there a bank nearby?|هل يوجد مصرف بالقرب؟
forever|إلى الأبد|Nothing lasts forever.|لا شيء يدوم إلى الأبد.
twice|مرتين|I read the book twice.|قرأت الكتاب مرتين.
already|سبق أن|I have already eaten.|سبق أن أكلت.
quite|إلى حدٍّ ما|The film was quite good.|كان الفيلم جيداً إلى حد ما.
clearly|بوضوح|She speaks slowly and clearly.|تتكلم ببطء ووضوح.
secretly|سراً|They met secretly at night.|التقيا سراً في الليل.
safely|بأمان|The plane landed safely.|هبطت الطائرة بأمان.
truly|حقاً|I am truly sorry.|أنا آسف حقاً.
alone|لوحده|He lives alone.|يعيش لوحده.
`,
`
abruptly|على نحو مباغت|The car stopped abruptly.|توقفت السيارة على نحو مباغت.
accidentally|بدون قصد|I accidentally deleted the file.|حذفت الملف بدون قصد.
barely|بالكاد|I could barely hear him.|بالكاد كنت أسمعه.
deliberately|عن عمد|He deliberately broke the window.|كسر الشباك عن عمد.
eventually|في نهاية المطاف|Eventually, they found the road.|في نهاية المطاف وجدوا الطريق.
frankly|بصراحة|Frankly, I do not like it.|بصراحة، لا يعجبني.
furthermore|علاوة على ذلك|It is cheap; furthermore, it is healthy.|هو رخيص، وعلاوة على ذلك صحي.
gradually|تدريجياً|The sky gradually became dark.|أظلمت السماء تدريجياً.
hence|ولهذا السبب|The road is closed, hence the delay.|الطريق مغلق، ولهذا السبب التأخير.
intentionally|بقصد|She intentionally left the door open.|تركت الباب مفتوحاً بقصد.
meanwhile|في هذه الأثناء|I cooked; meanwhile, he set the table.|أنا طبخت، وفي هذه الأثناء جهز هو المائدة.
merely|مجرّد|He is merely a child.|هو مجرد طفل.
nevertheless|ورغم ذلك|It was raining; nevertheless, we went out.|كانت تمطر، ورغم ذلك خرجنا.
occasionally|بين حين وآخر|We occasionally eat out.|نأكل خارج البيت بين حين وآخر.
otherwise|وإلا|Hurry up, otherwise we will miss the bus.|أسرع، وإلا سيفوتنا الباص.
reluctantly|على مضض|He reluctantly agreed.|وافق على مضض.
scarcely|بصعوبة شديدة|She could scarcely breathe.|كانت تتنفس بصعوبة شديدة.
seldom|قلّما|He seldom smiles.|قلّما يبتسم.
simultaneously|في آن واحد|They answered simultaneously.|أجابا في آن واحد.
thoroughly|على نحو شامل|Clean the wound thoroughly.|نظف الجرح على نحو شامل.
`,
  ],
};

export const NOT_TOGETHER = {
  noun: `
village city
wall fence
floor stairs
roof ceiling
beach sea shore lake river
street path tunnel corner
farmer servant
plate bowl pot
stone sand
money coin
picture view
letter message page
lamp sun candle fire
belt collar chain rope wire
door window entrance
box suitcase bag wallet
shop market
doctor nurse
garden farm nature
clock ring
shoes gloves
glasses mirror
broom needle
guest visitor friend neighbour stranger
goal purpose reason result dream
journey view
truth knowledge proof evidence reason
experience knowledge skill ability education science
opinion belief decision
choice chance luck decision
success profit prize benefit
failure loss mistake
joy peace silence
anger fear
pain injury disease fever hunger
medicine cure poison
weather climate nature
storm wave wind thunder lightning
flood wave
forest nature
hill valley cave path hole
shore border edge
soil mud dust ash
seed root branch crop wheat flour
skin leather
engine wheel
speed power
distance height size weight shape
government law society
law justice
judge lawyer
thief prisoner enemy
prison cage
crime violence
army soldier
war battle
enemy soldier
freedom permission
citizen population society crowd audience
education exam degree lesson
language sentence translation
newspaper news message
writer poet artist
poem novel story
audience crowd visitor
stage season
race battle
price cost bill tax salary
customer passenger visitor tourist owner
company factory office shop
employee servant waiter
salary profit prize
debt loss bill
meeting appointment event conversation agreement
accident event injury damage
wedding event holiday invitation
funeral death
birth childhood generation age century past
future past
solution result reason
noise voice silence
shadow ghost smoke fog
smell taste
shelf drawer desk
curtain carpet
eagle owl pigeon
wing feather tail
nest cage tent
skill ability habit behaviour experience
risk danger
leader minister king hero
lid nail lock
memory imagination dream
ash smoke dust
path entrance
proof receipt evidence example
toy instrument tool
sign flag
sword gun arrow
bandage button
joke surprise
heat fever
capital city world
crown queen kingdom
tear sweat
chest stomach throat
rubbish damage
attention balance advice
advice example promise
promise agreement
adversary traitor tyrant stranger
allegiance loyalty
accomplice traitor
betrayal treason
arrogance contempt hypocrisy
anguish grief sorrow misery despair mourning regret remorse shame
sorrow turmoil
disgrace shame insult
asset treasure wealth inheritance bargain
beggar orphan nomad
craftsman blacksmith apprentice
blizzard disaster shipwreck
chaos turmoil rebellion
burden obstacle dilemma threat
candidate volunteer
cemetery tomb
clue insight witness
compassion mercy
colleague accomplice volunteer
courage endurance patience
consequence outcome penalty verdict fate
conspiracy treason fraud ambush
curse plague disaster misery
plague epidemic
cure shelter refuge
dawn dusk
defeat triumph
delusion disguise prophecy suspicion
descendant offspring heir ancestor
destiny fate prophecy
dispute rebellion siege grudge
famine poverty scarcity misery
exile solitude slavery
flaw weakness
fortress refuge shelter
envy jealousy greed grudge
greed temptation
revenge vengeance grudge
gossip rumour
gratitude loyalty
harvest abundance
heritage inheritance
wealth treasure abundance
humility virtue
incentive temptation asset
insight wisdom conscience
wisdom virtue scholar
interpreter scholar
landlord merchant creditor
leisure solitude
martyr victim
victim prey hostage
mercy virtue
negligence weakness
pledge oath allegiance
peak triumph
sacrifice virtue mercy
courage virtue
patience virtue
regret remorse conscience
reputation virtue
suspicion prejudice
threat ambush
tyrant traitor
verdict penalty
wilderness exile
wound injury
ambiguity labyrinth
compromise bargain
courtyard threshold
nostalgia sorrow grief
misery poverty famine disaster
solitude leisure
harbour shelter refuge fortress
chaos rebellion dispute
tool instrument engine
building tower factory office
power ability
choice permission
journey holiday
fear danger
sign message
leader queen owner
law sentence
anger violence
goal success
reputation gossip
clue insight
apprentice volunteer
threat fraud
weakness flaw negligence
obstacle flaw
contempt grudge suspicion
outcome harvest
triumph virtue
hostage slavery siege
leisure peace
traitor adversary accomplice
science education exam
century age
nature environment climate
border wall fence edge corner
path stage
wood branch forest
river glacier
wall clock
roof courtyard
leaf blossom
ship shipwreck
king landlord
storm blizzard
science flag
debt religion
passport suitcase
century horn
solution compromise
ability endurance
appointment deadline
pot destiny
world scholar
blacksmith mourning
`,
  verb: `
sleep rest
listen hear
speak ask answer
write draw read study
draw pull
learn study teach know read
think know remember
run walk jump
climb fly jump
fall jump
sit stand stop
open start turn
close finish stop
pay push give
give send bring take
take bring buy catch carry win hear find
catch touch carry
wash clean
cut break
help carry
wait stop
love want need
win finish
lose forget
leave travel visit
arrive meet find see
hide leave
find see meet
choose take want
live work
start turn
throw kick push
answer ask
run work play
work play
fix build
break lose
agree accept allow admit
refuse forbid cancel prevent avoid
forbid prevent
believe trust suppose agree guess imagine expect doubt
hope wish expect miss
explain describe discuss mention translate
argue fight discuss complain shout
apologize regret forgive
forgive release
thank greet admire
invite offer ask
protect defend guard rescue support prevent cover
attack fight hit beat threaten hunt
escape return leave move
follow lead search
lead rule manage organize
search discover examine
discover invent create find notice recognize
create develop produce invent
improve develop change repair
increase spread develop
reduce remove
change replace become
compare measure weigh calculate examine
calculate weigh measure solve
borrow rent receive
lend rent offer provide
earn receive own
spend waste
save rescue collect provide
waste destroy
share divide spread
collect gather
gather join attend
divide share
mix shake pour
pour spread fill
boil fry bake burn prepare
melt boil burn
freeze stop
shine appear
blow spread whistle
bend kneel fold
tie fold hang
cover fill hide
lift hang carry
drop slip spread
hit beat knock scratch
bite chew eat scratch
swallow chew
whisper mention
stare notice
guess suppose expect imagine
prove solve
suggest offer
encourage support
admire respect enjoy
celebrate enjoy
belong own depend
own manage
repair solve prepare
destroy burn
plant dig bury
dig bury
hunt catch
float sink
cross enter move
cross follow
return repeat
delay cancel
succeed manage
succeed beat
practise repeat stretch
repeat continue
steal rob
punish beat
appear exist
attend enter appear
attend prepare
continue return
demand require
require mean
deliver provide receive
deliver publish
disturb worry
employ rent
exist belong
imagine suppose
include cover
knock hit
offer provide
organize prepare
paint print
paint cover
print publish
publish spread
provide prepare
recognize admit
release remove
remove sweep shave
rob attack
rule decide
slip bend
spread shine
suffer worry
support join
threaten warn
wake rest
sew tie
mention remember
mention pray
abandon renounce neglect flee
abolish banish eliminate dismiss
accuse blame condemn criticize
acquire obtain inherit attain
adapt overcome
adore cherish praise yearn
alleviate soothe comfort diminish
amaze delight entertain tempt
announce declare reveal confess
anticipate predict assume
applaud praise
approve yield
attain fulfil obtain overcome
banish expel dismiss exclude
banish deny
beg plead urge
beg cherish
betray deceive cheat
boast exaggerate
bother irritate offend torment harm
collapse decline deteriorate shatter
burst shatter
comfort soothe entertain
compel impose urge
conceal deceive
conquer invade seize overthrow
convince tempt urge
contaminate harm
criticize scold mock blame condemn
crush shatter demolish
decline diminish deteriorate fade wither shrink
deny renounce resist decline
deprive exclude
descend decline
despise detest mock resent
humiliate despise mock tease offend
devour absorb
disappear vanish fade
diminish vanish
dissolve melt disappear
distract confuse scatter
donate dedicate
drown suffocate perish
eliminate demolish crush
emerge appear bloom
endure tolerate persist resist sustain survive
enhance flourish
evacuate abandon
exceed overcome
exclude omit ignore
ignore neglect
omit neglect ignore
exhaust torment
expel dismiss
exploit deceive
faint fade
flee smuggle survive
flourish bloom
flourish glow
forge imitate pretend deceive
glow bloom
grasp seize
grasp absorb
harm offend torment
hesitate linger
hesitate wander
hinder interrupt restrain
impose insist
inhabit linger
insist persist
insist urge
invade seize plunder
lament mourn weep
mock tease
nourish sustain enhance
obey yield submit surrender
surrender yield
perish starve
persist insist
plunder seize exploit
pursue chase
quarrel compete
recover survive
recover restore
rejoice delight
resent despise
resist restrain
reveal confess
restore assemble
seize conquer
shiver tremble
sigh weep
strive pursue compete
stumble hesitate
submit donate
summon consult
surround seize
swear declare insist
wander linger
wither bloom perish
yearn cherish
sustain linger persist prevail
prevail overcome
undermine overthrow demolish
delight rejoice
emerge reveal
flee vanish
resign renounce
approve sustain
carve crush
attain grasp
tolerate yield
pretend exaggerate
rejoice boast
diminish alleviate shrink
hinder restrain interrupt undermine
resign surrender
obtain seize
imitate resemble
yearn adore
approach pursue
betray smuggle cheat
endure strive sustain persist linger
deny ignore
beg consult
confuse distract irritate bother
conquer overthrow overcome prevail
shatter scatter undermine
perish wither deteriorate collapse
condemn scold humiliate mock
attack threaten
compel urge impose
avoid escape
wish prefer
search hunt
prevent stop
fulfil attain
organize improve prepare
appear become exist
gather collect include
fight threaten attack
suffer cough
regret apologize
guard protect
notice stare
demand complain
demand offer
announce insist
expect hope
examine measure
increase become
share join
encourage admire
fall drop
open conquer
drive lead
fix repair
count promise
visit forge
stop depend
escape smuggle
divide swear
sink drown
delay postpone
cancel abolish
deliver smuggle
expect anticipate
ride assemble
`,
  adjective: `
big tall high wide long
small short
short near
fast early
hot dry
new fresh clean first young
old last
happy funny
sad sick tired
strong heavy
heavy loud
weak poor tired
clean fresh
clean white
cheap free
beautiful kind sweet
sweet kind
light soft bright
light easy
empty free
wet cold
quiet soft slow
clever sharp bright
brave strong
late last slow
dark black
bright white
young new small
high loud
round full
safe quiet
fresh cold
dry empty
honest true fair
polite friendly pleasant shy peaceful
rude stupid
proud selfish
jealous greedy selfish
selfish greedy
generous friendly
careful patient calm serious
careless lost
nervous afraid excited
surprised confused excited
lonely single independent
calm peaceful patient
serious responsible
strange unknown mysterious foreign rare
mysterious hidden complicated unknown
common popular typical usual public familiar
useful practical necessary
necessary important main
important special main powerful
special private favourite rare
simple silly
complicated confused
true certain natural
true complete
false guilty
equal similar
equal fair
similar familiar
different various
ancient historical
narrow tight thin
thick solid fat
flat smooth
smooth slippery bald
spicy boiling
boiling cooked warm
ripe cooked complete
rotten dead
delicious pleasant
frozen solid
warm sunny
cloudy foggy
awake active alive
alive active
bald bare
public popular common main central
daily usual typical
huge fat
enough complete
complete perfect
friendly pleasant cheerful social
ready cooked
certain satisfied
lucky successful
innocent honest
crowded popular
comfortable pleasant satisfied
wise clever
foolish stupid silly
wise fair
drunk confused asleep
excited cheerful active exciting
creative talented
imaginary false
international foreign official
official royal
independent single
lost missing hidden
scary terrible
powerful military
terrible stupid
perfect successful talented
satisfied cheerful
unknown hidden
various complicated
usual natural
human social
natural raw
absurd ridiculous trivial insane peculiar odd
abundant prosperous fertile immense
affluent prosperous precious
aloof casual
ambiguous vague obscure subtle
ambitious optimistic keen
anonymous obscure
anxious desperate suspicious skeptical
apparent obvious transparent
arrogant vain
authentic genuine legitimate
awkward embarrassed
barren harsh hollow
blunt dull
brief swift
brittle fragile delicate
cautious prudent timid
charming gorgeous magnificent elegant splendid
clumsy hasty reckless
coherent precise
compulsory mandatory inevitable essential
corrupt wicked notorious
cosy moist
cowardly timid
crucial essential urgent precise
cruel ruthless harsh vicious fierce violent severe wicked hostile
cunning wicked eloquent
decent modest sensible elegant
dense intense
desperate miserable pessimistic
desperate reckless
diligent keen ambitious
disgusting hideous
distant remote
drowsy dizzy numb weary
dull tedious monotonous gloomy pale
durable rigid
eager keen impatient
eccentric peculiar odd
elegant splendid modest
eloquent fluent
enormous immense vast mighty spacious infinite
eternal permanent infinite
exhausted weary
faithful sincere obedient reliable
fatal lethal toxic
fierce hostile vicious
flexible tender
genuine sincere
gloomy melancholy miserable
harsh severe rigid stiff
hasty reckless impatient
hollow vacant
humble modest
humid moist
idle vacant
inevitable permanent
insane reckless
intense severe violent fierce
legitimate valid sacred
magnificent splendid
mature sensible prudent sober
mighty intense
naive shallow superficial
obstinate reluctant rigid
obsolete redundant
obedient humble
permanent valid
precious sacred
precise thorough
profound intense
radical thorough
reluctant skeptical
resilient durable flexible
ridiculous naive
sensible wise
sensitive delicate
shallow superficial
sinister wicked suspicious
sober solemn
spacious vast
splendid charming
spontaneous casual
stiff numb
sterile barren
tender delicate
timid aloof
trivial superficial worthless
urgent swift
vacant barren
vulnerable fragile sensitive
worthless redundant
impatient hasty eager
humble modest timid obedient
hostile lethal vicious cruel
mighty enormous intense
radical profound thorough
barren vacant hollow
harsh rigid intense
precious magnificent
ambitious eager confident optimistic
frequent permanent eternal annual
sinister gloomy
vague mysterious
insane eccentric reckless
trivial ridiculous
genuine sincere legitimate
vulnerable captive
decent sober solemn
brittle blunt
sensible coherent mature diligent
hidden private unknown
foreign different strange
friendly social peaceful polite
lonely shy sad
official public main
imaginary impossible
natural true perfect
extra various
terrible scary rotten
raw frozen
military powerful
familiar common popular usual
modern exciting
surprised curious
responsible serious certain
independent lonely private
special certain
sunny warm cloudy foggy
active cheerful excited
small tiny
hot spicy
hot boiling
young tiny
sad melancholy
easy brittle
quiet calm
quiet tranquil
funny ridiculous
sharp blunt
sharp severe
calm tranquil
strange eccentric
useless ruthless
useless worthless
true false
false absurd
false blunt
false casual
false genuine
false harmless
false illegal
false invisible
false obscure
false odd
ancient tiny
ancient boiling
tight casual
ripe mature
warm cosy
tiny boiling
familiar odd
mysterious ambiguous
official casual
poisonous toxic
popular aloof
silly absurd
solid rigid
unknown anonymous
absurd blunt
absurd casual
absurd genuine
absurd harmless
absurd illegal
absurd invisible
absurd obscure
aloof distant
blunt casual
blunt genuine
blunt harmless
blunt illegal
blunt invisible
blunt obscure
blunt odd
blunt severe
casual genuine
casual harmless
casual illegal
casual invisible
casual obscure
casual odd
cosy ubiquitous
furious intense
furious steep
genuine harmless
genuine illegal
genuine invisible
genuine obscure
genuine odd
harmless illegal
harmless invisible
harmless obscure
harmless odd
illegal invisible
illegal obscure
illegal odd
infinite rigid
intense steep
invisible obscure
invisible odd
obscure odd
obsolete reliable
ruthless worthless
`,
  adverb: `
always usually often forever
never rarely seldom scarcely
often sometimes usually
soon now quickly
now today tonight
quickly immediately suddenly abruptly
again twice
outside upstairs
only alone
finally eventually
finally recently already
recently already
probably certainly truly
certainly exactly truly completely clearly
completely exactly truly quite
carefully quietly slowly safely
easily quickly
nearby everywhere abroad
very quite
secretly quietly alone
accidentally abruptly
barely scarcely
deliberately intentionally
furthermore hence nevertheless
meanwhile simultaneously
otherwise nevertheless
occasionally seldom
reluctantly scarcely barely
barely merely
gradually eventually
never again
outside abroad
tonight meanwhile
now simultaneously
instead furthermore
instead nevertheless
abruptly thoroughly
`,
};
