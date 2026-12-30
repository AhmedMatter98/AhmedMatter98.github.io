/* ==========================================================================
   Matter Retail — Practical Microsoft Excel Diploma Data
   Easy-to-edit curriculum, interactive chart datasets, and 5-question quiz
   (Strictly NO pricing details included)
   ========================================================================== */

window.DIPLOMA_DATA = {
    whatsappNumber: "201228607239",
    whatsappMsgAr: "أهلاً م/ أحمد، محتاج استفسر عن مواعيد وتفاصيل الحجز في دبلومة Microsoft Excel العملي (Matter Retail).",
    whatsappMsgEn: "Hello Eng. Ahmed, I would like to inquire about upcoming schedules and enrollment details for the Practical Microsoft Excel Diploma (Matter Retail).",

    chartViews: {
        all2026: {
            labelAr: "كل عام 2026",
            labelEn: "Full Year 2026",
            kpis: {
                rev: "4.82M",
                margin: "34.6%",
                profit: "1.67M",
                orders: "1,420"
            },
            bars: [
                { labelAr: "يناير", labelEn: "Jan", val: 62, amt: "320K" },
                { labelAr: "مارس", labelEn: "Mar", val: 70, amt: "375K" },
                { labelAr: "مايو", labelEn: "May", val: 76, amt: "410K" },
                { labelAr: "يوليو", labelEn: "Jul", val: 82, amt: "445K" },
                { labelAr: "سبتمبر", labelEn: "Sep", val: 88, amt: "490K" },
                { labelAr: "نوفمبر", labelEn: "Nov", val: 95, amt: "540K" },
                { labelAr: "ديسمبر", labelEn: "Dec", val: 100, amt: "595K" }
            ]
        },
        h1: {
            labelAr: "النصف الأول H1",
            labelEn: "H1 (Jan–Jun)",
            kpis: {
                rev: "2.18M",
                margin: "32.1%",
                profit: "700K",
                orders: "645"
            },
            bars: [
                { labelAr: "يناير", labelEn: "Jan", val: 58, amt: "320K" },
                { labelAr: "فبراير", labelEn: "Feb", val: 64, amt: "345K" },
                { labelAr: "مارس", labelEn: "Mar", val: 70, amt: "375K" },
                { labelAr: "أبريل", labelEn: "Apr", val: 68, amt: "360K" },
                { labelAr: "مايو", labelEn: "May", val: 76, amt: "410K" },
                { labelAr: "يونيو", labelEn: "Jun", val: 72, amt: "370K" }
            ]
        },
        h2: {
            labelAr: "النصف الثاني H2",
            labelEn: "H2 (Jul–Dec)",
            kpis: {
                rev: "2.64M",
                margin: "36.8%",
                profit: "970K",
                orders: "775"
            },
            bars: [
                { labelAr: "يوليو", labelEn: "Jul", val: 78, amt: "445K" },
                { labelAr: "أغسطس", labelEn: "Aug", val: 81, amt: "465K" },
                { labelAr: "سبتمبر", labelEn: "Sep", val: 85, amt: "490K" },
                { labelAr: "أكتوبر", labelEn: "Oct", val: 89, amt: "515K" },
                { labelAr: "نوفمبر", labelEn: "Nov", val: 94, amt: "540K" },
                { labelAr: "ديسمبر", labelEn: "Dec", val: 100, amt: "595K" }
            ]
        },
        jan2027: {
            labelAr: "تحديث يناير 2027",
            labelEn: "Jan 2027 Refresh",
            kpis: {
                rev: "5.48M",
                margin: "35.9%",
                profit: "1.97M",
                orders: "1,615"
            },
            bars: [
                { labelAr: "أغسطس", labelEn: "Aug", val: 74, amt: "465K" },
                { labelAr: "سبتمبر", labelEn: "Sep", val: 78, amt: "490K" },
                { labelAr: "أكتوبر", labelEn: "Oct", val: 82, amt: "515K" },
                { labelAr: "نوفمبر", labelEn: "Nov", val: 86, amt: "540K" },
                { labelAr: "ديسمبر", labelEn: "Dec", val: 92, amt: "595K" },
                { labelAr: "يناير 27 ✨", labelEn: "Jan 27 ✨", val: 100, amt: "660K" }
            ]
        }
    },

    lectures: [
        {
            num: 1,
            phase: "foundation",
            titleAr: "التأسيس وحساب الفواتير",
            titleEn: "Foundations & Invoice Calculations",
            problemAr: "حساب فواتير المبيعات والضريبة 14% وتكلفة التشغيل بدون أخطاء سحب.",
            problemEn: "Calculating sales invoices, 14% VAT, and operating costs accurately without drag-formula errors.",
            evolutionAr: [
                "تهيئة سجل 120 فاتورة مبيعات وتنسيق العملة والتاريخ.",
                "حساب صافي المبيعات والضريبة ونسب المصروفات الشهرية."
            ],
            evolutionEn: [
                "Setting up a 120-sales-invoice ledger with clean currency and date formatting.",
                "Calculating Net Sales, VAT, and monthly operating expense ratios."
            ],
            functions: [
                "SUM", "AVERAGE", "COUNT", "COUNTA", "COUNTBLANK",
                "MIN", "MAX", "LARGE", "SMALL", "ROUND / UP / DOWN",
                "Relative / Absolute / Mixed ($B$5)"
            ],
            tricksAr: [
                "Flash Fill (Ctrl+E) + Freeze Panes",
                "مفتاح F4 للتثبيت السريع + Alt+= للجمع الفوري"
            ],
            tricksEn: [
                "Flash Fill (Ctrl+E) + Freeze Panes",
                "F4 key for fast cell locking + Alt+= for instant AutoSum"
            ]
        },
        {
            num: 2,
            phase: "foundation",
            titleAr: "تنظيف النصوص والتواريخ",
            titleEn: "Text Cleaning & Date Intelligence",
            problemAr: "تنظيف بيانات الموظفين والعملاء وتفكيك الرقم القومي والـ IBAN ومواعيد التسليم.",
            problemEn: "Cleaning employee/customer records, parsing National ID & IBAN strings, and calculating delivery dates.",
            evolutionAr: [
                "تنظيف أسماء الموظفين والعملاء وإزالة العملاء المكررين.",
                "استخراج تاريخ الميلاد والنوع من الرقم القومي وبيانات أخرى."
            ],
            evolutionEn: [
                "Standardizing messy employee and customer names and removing duplicate clients.",
                "Extracting birth date, gender, and metadata directly from National IDs."
            ],
            functions: [
                "TRIM", "CLEAN", "PROPER", "UPPER", "LOWER", "LEN",
                "LEFT", "RIGHT", "MID", "FIND", "SEARCH", "TEXTJOIN", "SUBSTITUTE",
                "DATE", "EDATE", "EOMONTH", "DATEDIF", "WORKDAY.INTL", "NETWORKDAYS.INTL"
            ],
            tricksAr: [
                "Remove Duplicates + Paste Values (Ctrl+Alt+V)",
                "حساب مواعيد التسليم باستثناء الإجازات المصرية"
            ],
            tricksEn: [
                "Remove Duplicates + Paste Values (Ctrl+Alt+V)",
                "Computing exact delivery dates excluding Egyptian holidays"
            ]
        },
        {
            num: 3,
            phase: "structure",
            titleAr: "الجداول وحماية البيانات",
            titleEn: "Structured Tables & Data Protection",
            problemAr: "منع أخطاء إدخال الفروع والخصومات ومنع تكرار رقم الفاتورة.",
            problemEn: "Preventing branch/discount entry mistakes and blocking duplicate invoice numbers at entry.",
            evolutionAr: [
                "تحويل الجداول إلى Excel Tables مهيكلة.",
                "تفعيل قوائم منسدلة للفروع وقواعد منع التكرار."
            ],
            evolutionEn: [
                "Converting raw ranges into dynamic structured Excel Tables.",
                "Enabling branch dropdown lists and custom duplicate-blocking rules."
            ],
            functions: [
                "Excel Tables (Structured References)",
                "Name Manager (Named Ranges)",
                "Data Validation (List / Whole Number / Custom COUNTIF)"
            ],
            tricksAr: [
                "الجدول الذكي (Ctrl+T) + إدارة الأسماء (Ctrl+F3)",
                "رسائل الخطأ المخصصة (Error Alert) ومنع كمية أقل من 1"
            ],
            tricksEn: [
                "Smart Table shortcut (Ctrl+T) + Name Manager (Ctrl+F3)",
                "Custom Error Alerts & blocking quantities less than 1"
            ]
        },
        {
            num: 4,
            phase: "structure",
            titleAr: "المنطق والتنبيهات البصرية",
            titleEn: "Business Logic & Visual Alerts",
            problemAr: "تصنيف الصفقات، بونص الموظفين، وحد الطلب وقرار الاستيراد تلقائياً.",
            problemEn: "Automating deal tiers, employee bonuses, reorder points, and import decisions visually.",
            evolutionAr: [
                "تطبيق سياسة حد الطلب والاستيراد في المخزون.",
                "حساب البونص والتقييم وتنبيهات تجاوز الموازنة."
            ],
            evolutionEn: [
                "Implementing inventory reorder-point and import trigger rules.",
                "Calculating compound employee bonuses, ratings, and budget-overrun alerts."
            ],
            functions: [
                "IF", "Nested IF", "IFS", "AND", "OR",
                "IFERROR", "IFNA", "ISNUMBER", "ISTEXT", "ISBLANK", "ISFORMULA"
            ],
            tricksAr: [
                "Formula Auditing (Trace Precedents / Evaluate)",
                "التنسيق الشرطي (Conditional Formatting) لقاعدة البونص المركبة وحالة المخزون والاستيراد"
            ],
            tricksEn: [
                "Formula Auditing (Trace Precedents / Evaluate Formula)",
                "Conditional Formatting for compound bonus tiers, stock status & import alerts"
            ]
        },
        {
            num: 5,
            phase: "financial",
            titleAr: "الربط والبحث الديناميكي",
            titleEn: "Dynamic Lookups & Relational Linking",
            problemAr: "ربط الأسعار والتكاليف وشرائح الخصم ومصفوفة الشحن وبناء شاشة استعلام.",
            problemEn: "Linking prices, COGS, discount tiers, and a 2D shipping matrix plus building an instant invoice lookup card.",
            evolutionAr: [
                "ربط المبيعات بالمنتجات والمخزون وشرائح الخصم والشحن.",
                "حساب COGS ومجمل الربح + بطاقة استعلام فواتير فورية."
            ],
            evolutionEn: [
                "Connecting sales transactions to products, inventory, discount brackets, and shipping rates.",
                "Computing COGS, Gross Profit, and building an interactive invoice query screen."
            ],
            functions: [
                "VLOOKUP (Exact & Approximate)",
                "XLOOKUP (Any Direction + Fallback)",
                "INDEX + MATCH (Two-Way & Multi-Criteria)"
            ],
            tricksAr: [
                "استخدام التقريب (Approximate Match) لشرائح الخصم",
                "البحث المرن بـ XLOOKUP بأي اتجاه مع رسالة بديلة + مصفوفة الشحن الثنائية بـ INDEX+MATCH"
            ],
            tricksEn: [
                "Approximate matching for tiered discount brackets",
                "Bi-directional XLOOKUP with fallback message + 2D shipping matrix via INDEX+MATCH"
            ]
        },
        {
            num: 6,
            phase: "financial",
            titleAr: "التقارير والمطابقات المالية (P&L)",
            titleEn: "Financial Reports, Reconciliations & Monthly P&L",
            problemAr: "إعداد مصفوفة الفروع، مطابقة التحصيلات، وقائمة الدخل الشهرية P&L.",
            problemEn: "Building a governorates × categories matrix, payment reconciliation, and a full monthly P&L statement.",
            evolutionAr: [
                "مصفوفة إيرادات المحافظات × الفئات + مطابقة الفواتير المسددة.",
                "قائمة الدخل الشهرية P&L كاملة لعام 2026."
            ],
            evolutionEn: [
                "Governorates × Categories revenue matrix + Paid vs. Unpaid invoice reconciliation.",
                "Complete automated Monthly Income Statement (P&L) for 2026."
            ],
            functions: [
                "SUMIF/S", "COUNTIF/S", "AVERAGEIF/S", "MAXIFS", "MINIFS",
                "SUMPRODUCT (Weighted Avg Price)",
                "SUM vs SUBTOTAL vs AGGREGATE"
            ],
            tricksAr: [
                "سر التثبيت المختلط (F4) لملء مصفوفة كاملة بمعادلة واحدة",
                "مطابقة المدفوعات بـ COUNTIF (Paid vs Unpaid) + أداة Subtotal + Advanced Filter واختبار التطابق المالي"
            ],
            tricksEn: [
                "Mixed reference trick (F4) to populate an entire 2D matrix with one formula",
                "Paid vs. Unpaid matching with COUNTIF + Subtotal tool + Advanced Filter & financial reconciliation check"
            ]
        },
        {
            num: 7,
            phase: "dashboard",
            titleAr: "الجداول المحورية (Pivot Tables)",
            titleEn: "Pivot Tables & Growth Analytics",
            problemAr: "تحليل النمو الشهري وأعلى المنتجات والعملاء وتحديث الجداول ببيانات يناير 2027.",
            problemEn: "Analyzing MoM growth, top products/customers, and refreshing all analytics with Jan 2027 sales in one click.",
            evolutionAr: [
                "بناء جداول محورية متصلة بـ Slicers & Timeline.",
                "إلحاق دفعة مبيعات يناير 2027 وتحديث التحليلات بضغطة زر."
            ],
            evolutionEn: [
                "Building interactive Pivot Tables wired to Slicers & Timelines.",
                "Appending the January 2027 sales batch and updating all views with Refresh All."
            ],
            functions: [
                "Pivot Tables (Tabular Form)",
                "Pivot Calculated Field (Gross_Margin_%)",
                "Show Values As (% of Total | MoM % | YTD Running Total)"
            ],
            tricksAr: [
                "إيقاف Autofit + تجميع التواريخ + فلتر Top 5",
                "ربط الفلاتر عبر Report Connections + Refresh All"
            ],
            tricksEn: [
                "Disabling Autofit + Date Grouping + Top 5 Filters",
                "Cross-filtering via Report Connections + Refresh All"
            ]
        },
        {
            num: 8,
            phase: "dashboard",
            titleAr: "الداشبورد والطباعة والتسليم + Power Query",
            titleEn: "Executive Dashboard, Delivery & Power Query Lab",
            problemAr: "تلخيص أداء الشركة في شاشة تنفيذية تفاعلية محمية + نبذة عملية عن Power Query.",
            problemEn: "Summarizing company performance in a protected executive dashboard + hands-on Power Query lab.",
            evolutionAr: [
                "تجميع 6 بطاقات KPIs ديناميكية + رسوم تفاعلية + اختبار التحديث.",
                "مختبر تطبيقي: دمج ملفات فروع خام منفصلة بـ Power Query."
            ],
            evolutionEn: [
                "Assembling 6 dynamic KPI cards linked to KPI_Engine_08 + interactive charts + live refresh test.",
                "Hands-on Lab: Combining separate raw branch Excel files automatically via Power Query."
            ],
            functions: [
                "6 Dynamic KPI Cards (KPI_Engine_08)",
                "Interactive Charts (Line, Bar, Donut, Combo)",
                "Power Query (Get Data from Folder + Clean + Merge)"
            ],
            tricksAr: [
                "إخفاء Gridlines + محاذاة احترافية بـ Alt+Drag + حماية وتصدير PDF",
                "مختبر Power Query لدمج ملفات الفروع الخام والتحديث بـ Refresh All"
            ],
            tricksEn: [
                "Hiding Gridlines + pixel-perfect Alt+Drag alignment + Sheet Protection & PDF export",
                "Power Query Folder Merge lab with one-click Refresh All"
            ]
        }
    ],

    quiz: [
        {
            qAr: "1. تريد ملء مصفوفة إيرادات (المحافظات في العمود A × الفئات في الصف 3) بمعادلة واحدة تُسحب أفقياً ورأسياً بدون أخطاء. ما التثبيت الصحيح؟",
            qEn: "1. You want to fill a 2D revenue matrix (Governorates in Column A × Categories in Row 3) using a single draggable formula. Which referencing is correct?",
            options: [
                { ar: "تثبيت مختلط: $A4 للمحافظة و B$3 للفئة", en: "Mixed referencing: $A4 for Governorate and B$3 for Category", correct: true },
                { ar: "تثبيت مطلق كامل: $A$4 و $B$3", en: "Full absolute referencing: $A$4 and $B$3", correct: false },
                { ar: "مراجع نسبية فقط: A4 و B3", en: "Relative referencing only: A4 and B3", correct: false }
            ],
            explainAr: "صحيح! التثبيت المختلط ($A4 و B$3) هو السر الذي يمكّنك من بناء مصفوفة تقارير كاملة في ثوانٍ (المحاضرة 1 و 6).",
            explainEn: "Spot on! Mixed referencing ($A4 and B$3) lets you populate an entire reporting matrix with one formula (Lectures 1 & 6)."
        },
        {
            qAr: "2. أي دالة تحسب موعد التسليم المتوقع بعد 5 أيام عمل مع استبعاد عطلة الجمعة والسبت والإجازات الرسمية المصرية؟",
            qEn: "2. Which Excel function calculates an expected delivery date after 5 business days excluding Fri/Sat weekends and Egyptian holidays?",
            options: [
                { ar: "EDATE", en: "EDATE", correct: false },
                { ar: "WORKDAY.INTL", en: "WORKDAY.INTL", correct: true },
                { ar: "DATEDIF", en: "DATEDIF", correct: false }
            ],
            explainAr: "ممتاز! دالة WORKDAY.INTL تتيح تحديد عطلة نهاية الأسبوع العربية (الجمعة والسبت = كود 7) مع جدول الإجازات الرسمية (المحاضرة 2).",
            explainEn: "Correct! WORKDAY.INTL supports custom weekends (Fri/Sat = code 7) alongside an official holidays list (Lecture 2)."
        },
        {
            qAr: "3. كيف تمنع المستخدم من إدخال رقم فاتورة مكرر داخل عمود أرقام الفواتير أثناء الإدخال مباشرة؟",
            qEn: "3. How do you block a user from typing a duplicate invoice number inside the Invoice ID column in real time?",
            options: [
                { ar: "استخدام Data Validation (Custom) مع قاعدة COUNTIF = 1", en: "Using Custom Data Validation with a COUNTIF = 1 rule", correct: true },
                { ar: "استخدام Remove Duplicates بعد انتهاء الشهر", en: "Running Remove Duplicates at the end of the month", correct: false },
                { ar: "تلوين العمود بالتنسيق الشرطي فقط", en: "Highlighting duplicates with Conditional Formatting only", correct: false }
            ],
            explainAr: "رائع! التنسيق الشرطي ينبّه فقط، بينما Data Validation مع COUNTIF ورسالة Error Alert تمنع الخطأ قبل حدوثه (المحاضرة 3).",
            explainEn: "Great! Conditional formatting only alerts, whereas Custom Data Validation with COUNTIF + Error Alert prevents the mistake at entry (Lecture 3)."
        },
        {
            qAr: "4. عند حساب متوسط سعر البيع الحقيقي لمنتجات بكميات مختلفة (المتوسط المرجح)، ما الحل الأدق بدون أعمدة مساعدة؟",
            qEn: "4. When calculating the true Weighted Average Price across varying quantities without helper columns, what is the cleanest formula?",
            options: [
                { ar: "AVERAGE للأسعار مباشرة", en: "Simple AVERAGE of unit prices", correct: false },
                { ar: "SUMPRODUCT(السعر, الكمية) / SUM(الكمية)", en: "SUMPRODUCT(Price, Qty) / SUM(Qty)", correct: true },
                { ar: "MEDIAN للأسعار", en: "MEDIAN of prices", correct: false }
            ],
            explainAr: "دقيق جداً! SUMPRODUCT تحسب القيمة الإجمالية المرجحة وتقسمها على إجمالي الكميات بدقة مالية عالية (المحاضرة 6).",
            explainEn: "Exactly! SUMPRODUCT computes the weighted total value divided by total quantity cleanly (Lecture 6)."
        },
        {
            qAr: "5. لديك 6 ملفات Excel خام لفروع الشركة وتحتاج لدمجها وتنظيفها شهرياً وتحديث الداشبورد بضغطة زر. ما الأداة الأنسب؟",
            qEn: "5. You receive 6 raw branch Excel files monthly and need to clean, combine, and refresh your dashboard in one click. What is the right tool?",
            options: [
                { ar: "النسخ واللصق اليدوي في شيت التجميع", en: "Manual Copy & Paste into a master sheet", correct: false },
                { ar: "Power Query (Get Data from Folder) + Refresh All", en: "Power Query (Get Data from Folder) + Refresh All", correct: true },
                { ar: "معادلة VLOOKUP بين الـ 6 ملفات", en: "Linking all 6 files with VLOOKUP", correct: false }
            ],
            explainAr: "أحسنت! هذا بالضبط ما نطبقه في المختبر العملي بالمحاضرة 8 لربط ملفات الفروع تلقائياً وتحديث التقرير بضغطة واحدة.",
            explainEn: "Spot on! That is the exact hands-on Power Query lab covered in Lecture 8 for one-click Refresh All."
        }
    ]
};
