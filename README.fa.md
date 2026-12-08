<div dir="rtl" align="right">

<p dir="rtl" align="right"><a href="README.md"><span dir="ltr">English</span></a> | <a href="README.fa.md">فارسی</a></p>

<h1 dir="ltr" align="center">NexAmnezia</h1>

<p dir="rtl" align="right">
یک ابزار رایگان و متن‌باز تحت وب برای ساخت کانفیگ‌های
<span dir="ltr">WireGuard</span>
و
<span dir="ltr">AmneziaWG</span>.
</p>

<p dir="rtl" align="right">
NexAmnezia از دو حالت اتصال مستقل پشتیبانی می‌کند:
</p>

<ul dir="rtl" align="right">
<li>
<strong>حالت <span dir="ltr">WARP Mode</span>:</strong>
ثبت دستگاه در سرویس Cloudflare WARP از طریق یک
<span dir="ltr">Cloudflare Worker</span>
شخصی که خودتان راه‌اندازی و مدیریت می‌کنید.
</li>
<li>
<strong>حالت <span dir="ltr">Custom Server Mode</span>:</strong>
ساخت کانفیگ WireGuard یا AmneziaWG برای سرور شخصی، بدون نیاز به Cloudflare Worker.
</li>
</ul>

<h2 dir="rtl" align="right">قابلیت‌ها</h2>

<ul dir="rtl" align="right">
<li>پشتیبانی از دو حالت اتصال مستقل.</li>
<li>پشتیبانی از نسخه‌های 1.5 و 2.0 پروتکل AmneziaWG.</li>
<li>تولید خودکار کلیدهای کلاینت.</li>
<li>امکان واردکردن کلید خصوصی موجود و استخراج کلید عمومی متناظر.</li>
<li>امکان نمایش و مخفی‌کردن کلید خصوصی.</li>
<li>تولید محلی QR Code برای کل کانفیگ.</li>
<li>تولید QR Code بدون نیاز به اینترنت و بدون ارسال اطلاعات کانفیگ به سرویس‌های شخص ثالث.</li>
<li>تنظیم آدرس سرور، پورت، MTU، آدرس کلاینت و DNS.</li>
<li>امکان تنظیم آدرس اختصاصی API مربوط به WARP.</li>
<li>ذخیره آدرس WARP API در مرورگر.</li>
<li>پشتیبانی از آدرس‌های IPv4 و IPv6.</li>
<li>پشتیبانی از پارامترهای AmneziaWG شامل <span dir="ltr">Jc, Jmin, Jmax, S1-S4, H1-H4, I1-I5</span>.</li>
<li>برای استفاده از خود NexAmnezia نیازی به اشتراک یا حساب کاربری اختصاصی نیست.</li>
</ul>

<h2 dir="rtl" align="right">حالت‌های اتصال</h2>

<h3 dir="rtl" align="right">۱. حالت <span dir="ltr">WARP Mode</span></h3>

<p dir="rtl" align="right">
در این حالت، اطلاعات موردنیاز Cloudflare WARP از طریق یک Cloudflare Worker دریافت می‌شود که خودتان آن را مستقر و مدیریت می‌کنید.
</p>

<p dir="rtl" align="right">مراحل استفاده:</p>

<ol dir="rtl" align="right">
<li>Worker اختصاصی NexAmnezia را Deploy کنید.</li>
<li>آدرس Worker را کپی کنید.</li>
<li>آدرس را در قسمت <span dir="ltr">WARP API Endpoint</span> وارد کنید.</li>
<li>کانفیگ خود را تولید کنید.</li>
</ol>

<p dir="rtl" align="right">
می‌توانید آدرس اصلی Worker یا آدرسی را که به
<span dir="ltr">/warp</span>
ختم می‌شود وارد کنید.
</p>

<p dir="rtl" align="right">
Worker توسط NexAmnezia میزبانی نمی‌شود. هر کاربر مسئول راه‌اندازی و نگهداری Worker خودش است.
</p>

<h3 dir="rtl" align="right">۲. حالت <span dir="ltr">Custom Server Mode</span></h3>

<p dir="rtl" align="right">
این حالت برای ساخت کانفیگ سرور WireGuard یا AmneziaWG شخصی شما طراحی شده است.
</p>

<p dir="rtl" align="right">در این حالت به موارد زیر نیازی ندارید:</p>

<ul dir="rtl" align="right">
<li>Cloudflare Worker</li>
<li>آدرس WARP API</li>
<li>حساب Cloudflare</li>
</ul>

<p dir="rtl" align="right">
کافی است آدرس سرور، پورت، کلید عمومی سرور و آدرس کلاینت را وارد کنید.
</p>

<p dir="rtl" align="right">
جفت‌کلید کلاینت به‌صورت خودکار تولید می‌شود یا می‌توانید کلید خصوصی موجود خود را وارد کنید.
</p>
<h2 dir="rtl" align="right">مدیریت کلیدهای کلاینت</h2>

<p dir="rtl" align="right">
NexAmnezia با استفاده از کتابخانه TweetNaCl که به‌صورت محلی در پروژه قرار گرفته است، کلیدهای کلاینت را در مرورگر تولید می‌کند.
</p>

<ul dir="rtl" align="right">
<li>جفت‌کلید جدید به‌صورت خودکار تولید می‌شود.</li>
<li>در هر زمان می‌توانید جفت‌کلید جدیدی تولید کنید.</li>
<li>امکان واردکردن کلید خصوصی موجود وجود دارد.</li>
<li>کلید عمومی متناظر به‌صورت محلی از روی کلید خصوصی استخراج می‌شود.</li>
<li>کلید خصوصی به‌صورت پیش‌فرض مخفی است و امکان نمایش یا مخفی‌کردن آن وجود دارد.</li>
</ul>

<p dir="rtl" align="right">
<strong>نکته مهم:</strong>
کلید خصوصی خود را محرمانه نگه دارید. آن را در اختیار سرویس‌های غیرقابل اعتماد قرار ندهید و در تصاویر کانفیگ، گزارش‌ها یا مخازن عمومی منتشر نکنید.
</p>

<p dir="rtl" align="right">
در حالت WARP، فقط کلید عمومی کلاینت برای ثبت دستگاه به Worker انتخاب‌شده ارسال می‌شود. کلید خصوصی کلاینت به Worker ارسال نمی‌شود.
</p>

<p dir="rtl" align="right">
حالت Custom Server برای تولید کانفیگ به ارتباط با Worker مربوط به NexAmnezia نیاز ندارد.
</p>

<h2 dir="rtl" align="right">اجرای NexAmnezia</h2>

<p dir="rtl" align="right">
NexAmnezia یک برنامه تحت وب ایستا (Static Web Application) است.
</p>

<ol dir="rtl" align="right">
<li>مخزن پروژه را دانلود یا Clone کنید.</li>
<li>فایل <code dir="ltr">index.html</code> را با یک مرورگر وب به‌روز باز کنید.</li>
<li>حالت اتصال موردنظر را انتخاب کنید.</li>
<li>تنظیمات موردنیاز را وارد کنید.</li>
<li>کانفیگ را تولید و ذخیره کنید.</li>
</ol>

<p dir="rtl" align="right">
برای استفاده از حالت Custom Server به هیچ Backend محلی نیاز نیست.
</p>

<p dir="rtl" align="right">
حالت WARP به یک Worker جداگانه نیاز دارد که باید توسط خودتان Deploy شود.
</p>

<h2 dir="rtl" align="right">راه‌اندازی Cloudflare Worker شخصی</h2>

<p dir="rtl" align="right">
کد منبع Worker در پوشه
<code dir="ltr">worker/</code>
قرار دارد. برای استفاده از حالت WARP باید Worker اختصاصی خودتان را Deploy کنید.
</p>

<h3 dir="rtl" align="right">پیش‌نیازها</h3>

<ul dir="rtl" align="right">
<li>یک حساب Cloudflare</li>
<li>نصب Node.js و npm</li>
<li>مجوز استقرار Worker در حساب Cloudflare</li>
</ul>

<h3 dir="rtl" align="right">۱. ورود به پوشه Worker</h3>

<pre dir="ltr" align="left"><code>cd worker</code></pre>

<h3 dir="rtl" align="right">۲. نصب وابستگی‌ها</h3>

<pre dir="ltr" align="left"><code>npm install</code></pre>

<h3 dir="rtl" align="right">۳. تنظیم محدودیت درخواست‌ها (Rate Limiting)</h3>

<p dir="rtl" align="right">
فایل
<code dir="ltr">wrangler.jsonc</code>
را باز کنید و بخش
<code dir="ltr">ratelimits</code>
را پیدا کنید.
</p>

<p dir="rtl" align="right">
مقدار نمونه
<code dir="ltr">namespace_id</code>
را با یک عدد صحیح مثبت که در حساب Cloudflare شما یکتا باشد جایگزین کنید. این مقدار باید به‌صورت رشته متنی وارد شود.
</p>

<p dir="rtl" align="right">تنظیمات پیش‌فرض به این صورت است:</p>

<ul dir="rtl" align="right">
<li>حداکثر ۵ درخواست ثبت WARP</li>
<li>بازه زمانی ۶۰ ثانیه</li>
<li>معیار محدودسازی: آدرس IP درخواست‌کننده</li>
</ul>

<p dir="rtl" align="right">
بازه‌های زمانی قابل پشتیبانی در Cloudflare برابر ۱۰ یا ۶۰ ثانیه هستند.
</p>

<p dir="rtl" align="right">
<strong>نکته مهم:</strong>
محدودیت درخواست‌های Cloudflare تقریبی است و یک محدودیت سراسری و قطعی محسوب نمی‌شود. شمارنده‌ها در موقعیت‌های جغرافیایی مختلف Cloudflare جداگانه مدیریت می‌شوند و ممکن است تعداد درخواست‌ها از مقدار تنظیم‌شده بیشتر شود. همچنین کاربرانی که از یک IP عمومی مشترک استفاده می‌کنند ممکن است محدودیت مشترکی داشته باشند.
</p>

<h3 dir="rtl" align="right">۴. اجرای آزمون‌ها</h3>

<p dir="rtl" align="right">
دستور زیر را در پوشه <code dir="ltr">worker</code> اجرا کنید تا آزمون‌های خودکار پروژه اجرا شوند.
</p>

<pre dir="ltr" align="left"><code>npm test</code></pre>

<p dir="rtl" align="right">
این آزمون‌ها از پاسخ‌های شبیه‌سازی‌شده استفاده می‌کنند و هیچ ثبت‌نام واقعی در Cloudflare انجام نمی‌دهند.
</p>

<h3 dir="rtl" align="right">۵. بررسی تنظیمات پیش از انتشار</h3>

<pre dir="ltr" align="left"><code>npm run dry-run</code></pre>

<h3 dir="rtl" align="right">۶. انتشار Worker</h3>

<pre dir="ltr" align="left"><code>npm run deploy</code></pre>

<p dir="rtl" align="right">
پس از انتشار موفق، Cloudflare آدرس Worker شما را نمایش می‌دهد.
</p>

<p dir="rtl" align="right">
این آدرس را در قسمت
<code dir="ltr">WARP API Endpoint</code>
در برنامه NexAmnezia وارد کنید.
</p>

<p dir="rtl" align="right">
برنامه هم آدرس اصلی Worker و هم آدرسی را که به
<code dir="ltr">/warp</code>
ختم می‌شود می‌پذیرد.
</p>

<p dir="rtl" align="right">
برای اطلاعات بیشتر به
<a href="https://developers.cloudflare.com/workers/">مستندات رسمی Cloudflare Workers</a>
و
<a href="https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/">مستندات Rate Limiting</a>
مراجعه کنید.
</p>

<h2 dir="rtl" align="right">مسیرهای API مربوط به Worker</h2>

<p dir="rtl" align="right">
Worker سه مسیر اصلی برای ارتباط با برنامه ارائه می‌دهد:
</p>

<ul dir="rtl" align="right">
<li><code dir="ltr">GET /</code> — بررسی وضعیت و سلامت Worker.</li>
<li><code dir="ltr">POST /test</code> — اعتبارسنجی کلید عمومی بدون ارسال درخواست به API مربوط به WARP.</li>
<li><code dir="ltr">POST /warp</code> — ثبت دستگاه و دریافت اطلاعات موردنیاز برای ساخت کانفیگ WARP.</li>
</ul>

<p dir="rtl" align="right">
Worker کلیدهای عمومی دریافتی را اعتبارسنجی می‌کند و برای درخواست‌های ثبت WARP محدودیت تعداد درخواست اعمال می‌کند.
</p>

<p dir="rtl" align="right">
فقط فیلدهای موردنیاز NexAmnezia به مرورگر برگردانده می‌شوند. توکن‌های ثبت‌نام و اطلاعات حساب کاربری در پاسخ Worker به مرورگر ارسال نمی‌شوند.
</p>

<p dir="rtl" align="right">
مسیر <code dir="ltr">/test</code> صرفاً برای بررسی ارتباط و اعتبار کلید عمومی است؛ این مسیر دستگاهی را ثبت نمی‌کند و با API اصلی WARP ارتباط برقرار نمی‌کند.
</p>

<h2 dir="rtl" align="right">حریم خصوصی و امنیت</h2>

<ul dir="rtl" align="right">
<li>کلیدهای خصوصی کلاینت در مرورگر تولید و مدیریت می‌شوند.</li>
<li>QR Code کانفیگ به‌صورت محلی تولید می‌شود و کل کانفیگ، از جمله کلید خصوصی کلاینت، را در بر دارد؛ بنابراین باید مانند اطلاعات محرمانه از آن محافظت کنید.</li>
<li>کلید خصوصی به Worker مربوط به NexAmnezia ارسال نمی‌شود.</li>
<li>در حالت WARP، کلید عمومی کلاینت برای ثبت دستگاه به Worker انتخاب‌شده ارسال می‌شود.</li>
<li>Worker با API اصلی WARP ارتباط برقرار می‌کند.</li>
<li>توکن‌های ثبت‌نام و اطلاعات حساب کاربری به مرورگر برگردانده نمی‌شوند.</li>
<li>هر کاربر Worker اختصاصی خود را Deploy و مدیریت می‌کند.</li>
</ul>

<p dir="rtl" align="right">
Worker دارای محدودیت پایه برای تعداد درخواست‌ها است. این قابلیت تضمینی در برابر سوءاستفاده یا حملات منع سرویس (DoS) نیست. از آنجا که Worker مستقرشده یک نشانی عمومی دارد، مالک آن باید میزان استفاده و فعالیت حساب Cloudflare خود را بررسی کند.
</p>

<p dir="rtl" align="right">
از Endpointها یا کانفیگ‌های سرور فقط در صورتی استفاده کنید که مجوز استفاده از آن‌ها را داشته باشید.
</p>

<h2 dir="rtl" align="right">Endpointهای پیش‌فرض</h2>

<p dir="rtl" align="right">
NexAmnezia برای سهولت استفاده، تعدادی Endpoint پیش‌فرض ارائه می‌دهد.
</p>

<p dir="rtl" align="right">
این Endpointها ممکن است توسط اشخاص یا مجموعه‌های ثالث مدیریت شوند. NexAmnezia مالک یا اداره‌کننده آن‌ها نیست و دسترس‌پذیری، عملکرد یا مناسب‌بودن آن‌ها را تأیید یا تضمین نمی‌کند.
</p>

<p dir="rtl" align="right">
کاربران باید پیش از استفاده، مجازبودن دسترسی به Endpoint انتخاب‌شده را بررسی کنند. همچنین می‌توانند آدرس سرور اختصاصی خود را وارد کنند.
</p>

<h2 dir="rtl" align="right">اجزای جانبی و کتابخانه‌های شخص ثالث</h2>

<p dir="rtl" align="right">
NexAmnezia برای تولید محلی کلیدهای کلاینت، کتابخانه TweetNaCl را همراه پروژه ارائه می‌کند.
</p>

<ul dir="rtl" align="right">
<li>کتابخانه: <a href="https://github.com/dchest/tweetnacl-js"><span dir="ltr">TweetNaCl.js</span></a></li>
<li>نسخه: <span dir="ltr">1.0.3</span></li>
<li>مجوز: <span dir="ltr">Unlicense</span></li>
<li>متن مجوز: <code dir="ltr">vendor/TWEETNACL-LICENSE.txt</code></li>
</ul>

<p dir="rtl" align="right">
همچنین NexAmnezia کتابخانه QRCode.js را برای تولید محلی QR Code کانفیگ در مرورگر همراه پروژه ارائه می‌کند.
</p>

<ul dir="rtl" align="right">
<li>کتابخانه: <a href="https://github.com/davidshimjs/qrcodejs"><span dir="ltr">QRCode.js</span></a></li>
<li>نسخه: <span dir="ltr">1.0.0</span></li>
<li>مجوز: <span dir="ltr">MIT</span></li>
<li>متن مجوز: <code dir="ltr">vendor/QRCODEJS-LICENSE.txt</code></li>
</ul>

<p dir="rtl" align="right">
هر کتابخانه شخص ثالث تحت مجوز مستقل خودش ارائه می‌شود. مجوز MIT موجود در ریشه مخزن فقط شامل کدهای اصلی پروژه NexAmnezia است.
</p>

<h2 dir="rtl" align="right">مجوز استفاده</h2>

<p dir="rtl" align="right">
پروژه NexAmnezia تحت مجوز MIT منتشر شده است. برای مشاهده متن کامل مجوز، فایل
<a href="LICENSE"><code dir="ltr">LICENSE</code></a>
را مطالعه کنید.
</p>

<h2 dir="rtl" align="right">سلب مسئولیت</h2>

<p dir="rtl" align="right">
NexAmnezia یک پروژه مستقل و متن‌باز است و هیچ‌گونه وابستگی رسمی، همکاری، تأیید یا ارتباط سازمانی با Cloudflare یا Amnezia ندارد.
</p>

<p dir="rtl" align="right">
سرویس Cloudflare WARP توسط Cloudflare ارائه می‌شود. WireGuard و AmneziaWG نیز فناوری‌های مستقلی هستند.
</p>

<p dir="rtl" align="right">
از این نرم‌افزار و Endpointهای شبکه با رعایت قوانین مربوطه و شرایط استفاده سرویس‌ها استفاده کنید.
</p>

</div>
