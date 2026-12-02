const lessons = [
["المجال والاستثناءات","البند 1",[
"المحتوى المائي بالكتلة هو كتلة الماء في المسام مقسومة على كتلة الحبيبات الجافة × 100. ينطبق الاختبار على التربة والصخور والمواد المماثلة. المحتوى المائي الحجمي خارج المجال.",
"الجبس قد يفقد ماء التبلور، والتربة العضوية الليفية قد تتحلل عند حرارة الاختبار. قد يناسبهما التجفيف عند 60 °C أو في مجفف بدرجة حرارة الغرفة، مع توثيق الظروف والانتباه إلى اختلاف النتيجة عن القياس القياسي. للخث إجراء بديل في D2974.",
"في الرواسب المالحة تبقى الأملاح التي كانت ذائبة ضمن الكتلة الجافة المقاسة. يلزم التعامل مع أثرها أو تعريف المحتوى المائي على نحو مقيّد. راجع D4542 للرواسب البحرية. المواد الدخيلة مثل الأسمنت قد تستلزم معالجة خاصة.",
"التربة الملوثة تحتاج احتياطات كافية قبل التسخين بسبب احتمال التفاعل أو انطلاق الغازات. وطرق D4643 وD4944 وD4959 بدائل أسرع عند ملاءمتها."],
"احفظ الفكرة: النقص في الكتلة يمثّل الماء عندما تظل المواد الصلبة مستقرة."],
["الطريقتان A وB","البنود 1.7 و1.9 و1.10 و3.2.1",[
"A هي الافتراضية إذا لم تحدد الجهة الطالبة طريقة، وهي المرجع عند النزاع. تسجّل النتيجة لأقرب 1%، ويكون الفقد الإضافي بعد استمرار التجفيف أقل من 1% عند ثبات الكتلة.",
"B تسجّل النتيجة لأقرب 0.1%، ويكون الفقد الإضافي أقل من 0.1% عند ثبات الكتلة. يختلف الحد الأدنى للكتلة مع الطريقة وأكبر مقاس ظاهر.",
"الوحدات القياسية SI، مع السماح بالمقاسات البديلة للمناخل الواردة في الجدول. اتبع D6026 في الأرقام المعنوية والتقريب ما لم يرد حكم خاص. عند الحاجة لأربعة أرقام معنوية في معامل التحويل 1 + w، أبلغ عن w لأقرب 0.1% وحوّلها إلى كسر عشري قبل استخدامها.",
"في حسابات التحويل بين قيم رطبة وجافة (مثل الكثافة)، تُحدّد كتلة عينة حتى 200 غ بميزان يقرأ إلى 0.01 غ."],
"اربط في الذاكرة: A مع 1%، وB مع 0.1%، وشرط ثبات الكتلة يستخدم «أقل من»."],
["الفكرة والأجهزة","البنود 2 إلى 6",[
"D653 مرجع المصطلحات. مبدأ الاختبار: زن العينة رطبة، جففها إلى كتلة ثابتة، وزنها جافة. يستخدم المحتوى المائي لتفسير سلوك التربة والعلاقات الطورية، ومع حدي السيولة واللدونة وفق D4318 لحساب دليل السيولة.",
"فرن مهوّى بتحكم حراري وبيان لحرارة التشغيل، ويفضّل الحمل القسري. الحرارة القياسية 110 ± 5 °C. تحقّق في الأرباع الأربعة والمركز إذا تجاوزت السعة 30 قدمًا³، وفي المركز للأفران الأصغر. اتبع D3740 وأعد التحقق بعد الإصلاح أو التشغيل غير الموثوق.",
"وفق D4753: حتى 200 غ من العينة دون الوعاء، استخدم GP1 بقراءة 0.01 غ. فوق 200 غ، GP2 بقراءة 0.1 غ، ويمكن استخدام GP1 ضمن سعته. راعِ متطلبات الأرقام المعنوية.",
"وعاء مقاوم للتآكل وثابت الكتلة ومُعرّف برقم فريد، مع غطاء مطابق عند استخدامه. حتى 200 غ يلزم غطاء محكم ما لم يُستخدم مجفف. فوق 200 غ يمكن استخدام وعاء بلا غطاء مع مراعاة امتصاص الرطوبة. جهّز ملقطًا أو قفازات حرارية وأدوات الخلط والتقسيم والتشذيب.",
"المجفف الاختياري يقلل امتصاص الرطوبة أثناء التبريد، وقد يحتوي على هلام السيليكا أو كبريتات الكالسيوم اللامائية. كفاءة العاملين وملاءمة المعدات تؤثران في جودة النتيجة."],
"الغطاء يحفظ ماء العينة قبل الوزن الأول ويحمي العينة الجافة من هواء المختبر بعد الفرن."],
["الحفظ وكتلة العينة","البندان 7 و8",[
"احفظ العينات محكمة الإغلاق في أوعية غير قابلة للتآكل، بين 3 و30 °C بعيدًا عن الشمس. قلّل التكثف في أوعية العينات المقلقلة، واختبر في أقرب وقت عملي، خصوصًا مع الأكياس أو الأوعية القابلة للتآكل. راجع D4220 للتربة وD5079 للصخور.",
"حد الكتلة في الاختبار المصاحب يسري إذا كان محددًا فيه. وإلا ارجع إلى الجدول 1 والبند 1.10.2. يربط الجدول أكبر مقاس ظاهر وطريقة A أو B بحد كتلة العينة الرطبة ومتطلبات قراءة الميزان.",
"إذا اقتضت الحالة عينة دون الحد الأدنى، سجّل ذلك. إذا كانت العينة أقل من 200 غ وفيها حبة حصى كبيرة نسبيًا، يمكن استبعادها مع وصف المستبعد وتسجيله.",
"إذا كانت العينة كلها صخرًا سليمًا أو ركامًا بحجم الحصى، فالحد 500 غ. يجوز النزول إلى 200 غ إذا كان رقمان معنويان كافيين. يجوز تكسير أجزاء ممثلة بحسب الوعاء والميزان والكتلة."],
"الترجمة المرفقة تحيل إلى الجدول 1. راجع جدول الإصدار الأصلي لاختيار الكتلة حسب مقاس الحبيبات."],
["اختيار جزء ممثل","البند 9",[
"المطلوب تمثيل الحالة المائية للعينة كلها. للعينة المقلقلة: اخلط جيدًا وخذ بضع مغارف مناسبة إذا أمكن الخلط بلا فقد رطوبة أو انفصال حبيبي.",
"إذا تعذر الخلط الجيد أو الأخذ بالمغرفة، كوّن كومة واخلط قدر الإمكان وخذ خمسة أجزاء عشوائية على الأقل ثم ادمجها. إذا تعذرت الكومة، ادمج أكبر عدد عملي من الأجزاء العشوائية الممثلة.",
"للعينة السليمة: شذّب السطح لكشف الطبقات والشذوذ وإزالة الجزء الذي تغيّرت رطوبته. عند الشك في التطبق اقطعها إلى نصفين. للمادة غير المتطبقة، خذ كامل الجزء أو نصفه أو شريحة ممثلة أو شذّب السطح المكشوف بما يحقق الكتلة المطلوبة.",
"للمادة المتطبقة اختر عينة متوسطة أو عينات منفصلة أو كليهما حسب هدف المشروع، وسجّل ما تمثله العينات. قد يلزم اختبار العينة كلها إذا انتقلت الرطوبة داخل تربة غير متماسكة."],
"عينتان بالكتلة نفسها قد تعطيان نتائج مختلفة إذا كانت إحداهما مأخوذة من سطح جفّ أثناء التخزين."],
["من الوزن إلى التجفيف","البند 10",[
"سجّل رقم الوعاء وكتلته وهو نظيف وجاف مع الغطاء إن استُخدم. اختر عينة ممثلة، ثم زنها رطبة مع الوعاء والغطاء إن استُخدم.",
"انزع الغطاء قبل دخول الفرن. جفف عند 110 ± 5 °C إلى كتلة ثابتة. نشر العينة الكبيرة على صينية وتفتيت الكتل يساعدان على التجفيف.",
"التجفيف طوال الليل، حوالي 12–16 ساعة، يكفي غالبًا. عند الشك، تحقّق بعد مدة تجفيف إضافية لا تقل عن ساعتين، وطبّق حد الفقد الخاص بالطريقة. الرمل قد يجف في نحو 4 ساعات بفرن حمل قسري. التفاف ورقة الاختبار على عينة كبيرة يشير إلى حاجة لمزيد من التجفيف.",
"أزل العينات الجافة قبل إضافة عينات رطبة إلى نفس الفرن، إلا عند التجفيف الممتد مثل طوال الليل. بعد التجفيف أعد الغطاء أو برّد في المجفف. دع الوعاء يبرد حتى يصبح حمله مريحًا ولا تتأثر القراءة بالحرارة، ثم زن بنفس نوع وسعة الميزان، ومع الغطاء إن برّدت العينة به. عند خطر امتصاص الرطوبة، استعمل غطاء محكمًا حتى بعد التبريد في المجفف.",
"يجوز استخدام أي صحيفة بيانات تشمل المعلومات اللازمة. يشير النص إلى نموذج في الملحق X1، وهو غير معروض في الترجمة المرفقة."],
"رتّبها في ذهنك: وعاء فارغ، وعاء مع رطب، تجفيف، تبريد، وعاء مع جاف."],
["القانون ومثال محلول","البند 11",[
"كتلة الماء Mw = كتلة الوعاء مع الرطب Mcms ناقص كتلة الوعاء مع الجاف Mcds.",
"كتلة الحبيبات الجافة Ms = كتلة الوعاء مع الجاف Mcds ناقص كتلة الوعاء Mc.",
"النسبة w = (Mw ÷ Ms) × 100. مثال: الوعاء 25.00 غ، ومع الرطب 100.23 غ، ومع الجاف 85.00 غ. الماء 15.23 غ والجاف 60.00 غ، والنسبة قبل التقريب ≈ 25.3833%. النتيجة A تساوي 25%، وB تساوي 25.4%.",
"في تحويل الكثافة الكلية إلى الجافة، اقسم الكثافة الكلية على (1 + w) حيث w كسر عشري. مثلًا 25% تصبح 0.25."],
"المقام دائمًا كتلة الجاف الصافية. الوعاء يُلغى من فرق الوزن الرطب والجاف، لكنه يُطرح عند حساب كتلة الحبيبات."],
["التقرير والدقة والتحيز","البنود 12 إلى 14",[
"سجّل رقم المشروع واسمه والعميل إن وجد، منفّذ الاختبار وتاريخه، ومعرّفات العينة مثل الجسة والعينة والاختبار والوعاء.",
"أبلغ عن النتيجة لأقرب 1% في A أو 0.1% في B، إلا إذا حدد الاختبار المصاحب طريقة الإبلاغ. دوّن العينة دون الحد الأدنى، والتطبق أو تعدد المواد، وحرارة التجفيف غير القياسية، ومقاس وكمية أي جزء مستبعد.",
"عند عرض النتائج في جداول أو أشكال، علّم القيم التي لم تستوفِ متطلبات مثل الميزان أو الكتلة أو الحرارة أو التي استُبعد منها جزء.",
"لا يقدم البند 13 بيانات لدقة التكرار وإعادة الإنتاج بسبب صعوبة فصل أثر تفاوت العينات عن أثر المختبر. ولا يمكن تحديد التحيز لغياب قيمة مرجعية مقبولة.",
"الكلمات المفتاحية تشمل الركام والقوام والخصائص الدالة والمختبر وتحليل الرطوبة والتربة والمحتوى المائي."],
"لو غيّرت شرطًا يؤثر في قراءة النتيجة، دوّن التغيير بجوار النتيجة."]
];
const questions = [
[0,"ما مقام نسبة المحتوى المائي؟","كتلة الحبيبات الجافة","كتلة العينة الرطبة","كتلة الوعاء مع الجاف","اطرح كتلة الوعاء من وزن الوعاء مع العينة الجافة."],
[0,"ليه الجبس يحتاج انتباه عند 110 °C؟","قد يفقد ماء التبلور","يتحول ماء المسام إلى أملاح","الفرن لا يستطيع تجفيفه","فقد ماء التبلور يدخل في فرق الوزن المقاس."],
[0,"أين تذهب الأملاح الذائبة بعد التجفيف؟","تبقى ضمن الكتلة الجافة المقاسة","تغادر كلها مع بخار الماء","تضاف إلى كتلة الوعاء المسجلة قبل الاختبار","تبخر الماء يترك الأملاح مترسبة."],
[1,"لو الجهة الطالبة لم تحدد الطريقة، تختار إيه؟","A","B","أي طريقة بلا فرق","A افتراضية وهي المرجع عند النزاع."],
[1,"في B، هل فقد إضافي يساوي 0.1% يحقق التعريف؟","لا، يجب أن يقل عن 0.1%","نعم، المساواة تكفي","نعم، إذا كان أقل من 1%","التعريف يستخدم حدًا صارمًا: أقل من 0.1%."],
[2,"لعينة كتلتها 200 غ بدون الوعاء، ما قراءة الميزان؟","0.01 غ","0.1 غ","1 غ","الحد يشمل 200 غ، لذا يستخدم GP1."],
[2,"فرن سعته أكبر من 30 قدمًا³. أين تتحقق من حرارته؟","الأرباع الأربعة والمركز","المركز فقط","عند الباب فقط","خمس نقاط للتحقق من توزيع الحرارة."],
[3,"لو اختبار مصاحب حدد كتلة العينة، تتبع إيه؟","متطلب الكتلة في الاختبار المصاحب","أصغر قيمة ممكنة","200 غ دائمًا","البند 8.1 يعطي الأولوية لمتطلب الاختبار المصاحب إذا نص عليه."],
[3,"كيف تحفظ العينة قبل الاختبار؟","محكمة الإغلاق، بين 3 و30 °C وبعيدة عن الشمس","مفتوحة في درجة حرارة الغرفة","في الشمس لمنع التكثف","الحفظ يقلّل تغير رطوبة العينة قبل القياس."],
[4,"إذا تعذر الخلط الجيد وأمكن تكوين كومة، كم جزءًا تأخذ على الأقل؟","خمسة أجزاء موزعة عشوائيًا","ثلاثة أجزاء","جزء واحد من القمة","ادمج الأجزاء لتكوين عينة واحدة ممثلة."],
[4,"لو اكتشفت طبقات في العينة السليمة، تعمل إيه؟","تختار عينة متوسطة أو عينات منفصلة أو كليهما حسب الهدف","تخلطها دائمًا بلا توثيق","تختبر الطبقة العليا فقط","سجّل موقع العينات وما تمثله بحسب هدف المشروع."],
[5,"ماذا تفعل بغطاء الوعاء قبل التجفيف؟","تنزعه","تتركه محكمًا","تزنه مرة ثانية بعد التسخين فقط","يفتح الوعاء أثناء التجفيف ويعاد الغطاء بعده إذا استُخدم."],
[5,"شكّيت في ثبات الكتلة بعد التجفيف. ما أقل فترة تجفيف إضافية للتحقق؟","ساعتان","نصف ساعة","12 ساعة","أعد التحقق بعد ساعتين على الأقل وطبّق حد الفقد للطريقة."],
[6,"الوعاء 25 غ، مع الرطب 100.23 غ، ومع الجاف 85 غ. ما نتيجة B؟","25.4%","25%","17.9%","15.23 ÷ 60 × 100 ≈ 25.3833%، ولأقرب 0.1% تصبح 25.4%."],
[6,"إذا كان المحتوى المائي 25%، ما معامل 1 + w لتحويل الكثافة؟","1.25","26","0.25","حوّل النسبة أولًا إلى كسر عشري: 25 ÷ 100 = 0.25."],
[7,"أي تغيير يجب توثيقه عند الإبلاغ؟","حرارة تجفيف تختلف عن 110 ± 5 °C","لون شاشة الميزان","اسم مُصنّع الوعاء","وثّق الحرارة غير القياسية والكتلة الناقصة والمادة المستبعدة والتطبق بحسب الحالة."],
[7,"لماذا لا يمكن تحديد التحيز وفق البند 13؟","لا توجد قيمة مرجعية مقبولة","لأن B أدق في التقريب","لأن كل العينات متجانسة","يتطلب تقييم التحيز مقارنة النتيجة بقيمة مرجعية مقبولة."]
];
const $ = id => document.getElementById(id);
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}
const completed = new Set(read("d2216-lessons", []));
let active = lessons.findIndex((_, index) => !completed.has(index));
if (active < 0) active = 0;
function renderLesson() {
  $("progress").value = completed.size;
  $("progressLabel").textContent = `${completed.size} من ${lessons.length} دروس مكتملة`;
  $("lessonNav").innerHTML = lessons.map(([title], index) => `<button data-lesson="${index}" aria-current="${active === index}">${title}${completed.has(index) ? ' <span aria-label="مكتمل">✓</span>' : ""}</button>`).join("");
  const [title, refs, points, memory] = lessons[active];
  $("lesson").innerHTML = `<div class="eyebrow">${refs}</div><h3 tabindex="-1">${title}</h3><ul>${points.map(point => `<li>${point}</li>`).join("")}</ul><p class="callout">${memory}</p><div class="actions"><button class="btn primary" id="done">${completed.has(active) ? "الدرس مكتمل" : active === lessons.length - 1 ? "أكملت الدرس" : "أكملت الدرس · التالي"}</button>${completed.has(active) && active < lessons.length - 1 ? '<button id="forward" class="btn soft">الدرس التالي</button>' : ""}</div>`;
  $("done").disabled = completed.has(active);
  $("done").onclick = () => {
    completed.add(active);
    save("d2216-lessons", [...completed]);
    if (active < lessons.length - 1) active++;
    renderLesson();
    $("lesson").querySelector("h3").focus();
  };
  if ($("forward")) $("forward").onclick = () => {
    active++;
    renderLesson();
    $("lesson").querySelector("h3").focus();
  };
}
$("lessonNav").addEventListener("click", event => {
  const button = event.target.closest("[data-lesson]");
  if (!button) return;
  active = Number(button.dataset.lesson);
  renderLesson();
  $("lesson").querySelector("h3").focus();
});
renderLesson();
function mass(value) {
  const normalized = value.trim().replace(/[٠-٩۰-۹]/g, digit => String((digit.charCodeAt(0) & 15))).replace(/[٫,،]/g, ".");
  return /^\d+(\.\d+)?$/.test(normalized) ? Number(normalized) : NaN;
}
function calculate() {
  const data = new FormData($("calc"));
  const [container, wet, dry] = ["c", "wet", "dry"].map(key => mass(data.get(key)));
  const method = data.get("method");
  if (![container, wet, dry].every(Number.isFinite) || wet < dry || dry <= container) {
    $("result").innerHTML = '<p class="error">أدخل أوزانًا صالحة. كتلة الوعاء مع الرطب يجب أن تساوي أو تتجاوز كتلته مع الجاف، وكتلته مع الجاف يجب أن تتجاوز كتلة الوعاء الفارغ.</p>';
    return;
  }
  const water = wet - dry;
  const solids = dry - container;
  const percentage = water / solids * 100;
  if (!Number.isFinite(percentage)) {
    $("result").textContent = "النتيجة خارج نطاق الحساب. راجع الأوزان المدخلة.";
    return;
  }
  const fmt = new Intl.NumberFormat("en", {maximumSignificantDigits: 9});
  // Round exact decimal input at the requested place, including ties to even per D6026.
  const values = ["c", "wet", "dry"].map(key => data.get(key).trim().replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) & 15)).replace(/[٫,،]/g, ".").split("."));
  const places = Math.max(...values.map(parts => parts[1]?.length ?? 0));
  const [c, w, d] = values.map(([whole, fraction = ""]) => BigInt(whole + fraction.padEnd(places, "0")));
  const numerator = (w - d) * (method === "A" ? 100n : 1000n);
  const denominator = d - c;
  const units = numerator / denominator;
  const remainder = numerator % denominator * 2n;
  const rounded = String(units + (remainder > denominator || (remainder === denominator && units % 2n === 1n) ? 1n : 0n)).padStart(2, "0");
  const report = method === "A" ? String(BigInt(rounded)) : rounded.slice(0, -1) + "." + rounded.slice(-1);
  $("result").innerHTML = `<strong><bdi>${report}%</bdi></strong><div>كتلة الماء <bdi>${fmt.format(water)} g</bdi> · كتلة الجاف <bdi>${fmt.format(solids)} g</bdi></div><div>قبل تقريب التقرير <bdi>≈ ${fmt.format(percentage)}%</bdi></div><div>الطريقة <bdi>${method}</bdi></div>`;
}
$("calc").addEventListener("submit", event => { event.preventDefault(); calculate(); });
$("calc").elements.method.addEventListener("change", calculate);
const labParams = new URLSearchParams(location.search);
if (["c", "wet", "dry"].every(key => labParams.has(key))) {
  for (const key of ["c", "wet", "dry"]) $("calc").elements[key].value = labParams.get(key);
  $("calc").elements.method.value = "B";
}
calculate();
let card = 0;
function renderCard() {
  const [, prompt, answer,,,,] = questions[card];
  $("cardCount").textContent = `بطاقة ${card + 1} من ${questions.length}`;
  $("cardPrompt").textContent = prompt;
  $("cardAnswer").textContent = answer;
  $("cardAnswer").hidden = true;
  $("flip").textContent = "اكشف الإجابة";
  $("flip").setAttribute("aria-expanded", "false");
}
$("previous").onclick = () => { card = (card - 1 + questions.length) % questions.length; renderCard(); };
$("next").onclick = () => { card = (card + 1) % questions.length; renderCard(); };
$("flip").onclick = () => {
  const answer = $("cardAnswer");
  answer.hidden = !answer.hidden;
  $("flip").textContent = answer.hidden ? "اكشف الإجابة" : "اخفِ الإجابة";
  $("flip").setAttribute("aria-expanded", String(!answer.hidden));
};
renderCard();
function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}
let best = read("d2216-best", 0);
let queue, position, score, missed;
function bestLabel() { $("best").textContent = `أفضل نتيجة في الاختبار الكامل: ${best} / ${questions.length}`; }
bestLabel();
$("quizBody").innerHTML = `<h3>جاهز تتأكد من فهمك؟</h3><p>${questions.length} سؤالًا بتصحيح فوري. بعد النتيجة تقدر تعيد الأسئلة اللي أخطأت فيها.</p><button class="btn primary" id="start">ابدأ الاختبار</button>`;
$("start").onclick = () => start(questions);
function start(items) {
  queue = shuffle(items);
  position = score = 0;
  missed = [];
  renderQuestion();
}
function renderQuestion() {
  const [lessonIndex, prompt, correct, wrongA, wrongB, explanation] = queue[position];
  const options = shuffle([correct, wrongA, wrongB]);
  $("quizBody").innerHTML = `<div class="eyebrow">السؤال ${position + 1} من ${queue.length}</div><h3 tabindex="-1">${prompt}</h3><div>${options.map((option, index) => `<button class="choice" data-choice="${index}">${option}</button>`).join("")}</div><div id="feedback" aria-live="polite"></div>`;
  $("quizBody").querySelector("h3").focus();
  const buttons = $("quizBody").querySelectorAll(".choice");
  buttons.forEach((button, index) => {
    button.onclick = () => {
      const right = options[index] === correct;
      if (right) score++;
      else missed.push(queue[position]);
      buttons.forEach((choice, optionIndex) => {
        choice.disabled = true;
        if (options[optionIndex] === correct) choice.classList.add("correct");
        else if (optionIndex === index) choice.classList.add("wrong");
      });
      $("feedback").innerHTML = `<p class="callout"><strong>${right ? "إجابة صحيحة." : "الإجابة الصحيحة: " + correct + "."}</strong> ${explanation} <a href="#learn" id="reviewLesson">راجع الدرس</a></p><button class="btn primary" id="nextQuestion">${position + 1 === queue.length ? "اعرض النتيجة" : "السؤال التالي"}</button>`;
      $("reviewLesson").onclick = () => { active = lessonIndex; renderLesson(); };
      $("nextQuestion").onclick = () => { position++; if (position < queue.length) renderQuestion(); else finish(); };
      $("nextQuestion").focus();
    };
  });
}
function finish() {
  if (queue.length === questions.length && score > best) {
    best = score;
    save("d2216-best", best);
    bestLabel();
  }
  $("quizBody").innerHTML = `<div class="eyebrow">نتيجة المحاولة</div><h3 tabindex="-1">${score} من ${queue.length} · ${Math.round(score / queue.length * 100)}%</h3><p>${missed.length ? "راجع الأسئلة اللي أخطأت فيها، وبعدين جرّب الاختبار الكامل من جديد." : "جاوبت صح على كل أسئلة المحاولة."}</p>${missed.length ? "<ul>" + missed.map(([, prompt, answer]) => `<li><strong>${prompt}</strong> ${answer}</li>`).join("") + "</ul>" : ""}<div class="actions"><button class="btn primary" id="restart">أعد الاختبار الكامل</button>${missed.length ? '<button class="btn soft" id="retry">تدرّب على الأخطاء</button>' : ""}</div>`;
  $("quizBody").querySelector("h3").focus();
  $("restart").onclick = () => start(questions);
  if ($("retry")) $("retry").onclick = () => start(missed);
}
