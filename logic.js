// تابع‌های حسابی (بدون کار با صفحه: فقط عدد می‌گیرند و عدد برمی‌گردانند)

// مقدار خرید را به لیتر تبدیل می‌کند
// unit: 'ton' یا 'bilar' یا 'liter'
// qty: مقداری که کاربر نوشته
// density: ثقلت دسته (کیلوگرم در هر لیتر)
// bilarCapacity: یک بیلر چند لیتر است
function toLiters(unit, qty, density, bilarCapacity) {
    switch (unit) {
        case 'liter':
            return qty                       // همان لیتر است

        case 'bilar':
            return qty * bilarCapacity       // تعداد بیلر × ظرفیت هر بیلر

        case 'ton':
            return qty * 1000 / density      // تن را کیلوگرم کن، بر ثقلت تقسیم کن

        default:
            return 0                         // واحد ناشناخته
    }
}

// قیمت هر لیتر را حساب می‌کند
// totalPrice: قیمت کل خرید (افغانی)
// liters: معادل لیتر
function costPerLiter(totalPrice, liters) {
    // اگر لیتر صفر یا منفی است، تقسیم نکن (جلوگیری از Infinity)
    if (liters <= 0) {
        return 0
    }

    return totalPrice / liters
}

// موجودی یک دسته (به لیتر): جمع لیتر خریدهای باطل‌نشده
// categoryId: شناسه دسته
// purchases: آرایه همه خریدها
function stockOf(categoryId, purchases, sales = []) {
    let bought = purchases.filter(function (p) {
        return p.categoryId === categoryId && !p.voided
    }).reduce(function (sum, p) {
        return sum + p.liters
    }, 0)

    let sold = sales.filter(function (s) {
        return s.categoryId === categoryId && !s.voided
    }).reduce(function (sum, s) {
        return sum + s.liters
    }, 0)

    return bought - sold
}

// مبلغ کل یک فروش (افغانی)
// liters: مقدار فروش به لیتر
// price: قیمت هر لیتر
function saleTotal(liters, price) {
    return liters * price
}

// قیمت روز یک دسته: آخرین قیمتی که تا آن تاریخ ثبت شده
// prices: آرایه همه قیمت‌ها
// categoryId: شناسه دسته
// date: تاریخ به شکل '2026-11-21'
// اگر قیمتی نبود، null برمی‌گرداند
function currentPrice(prices, categoryId, date) {
    // قیمت‌های همین دسته که تاریخشان از امروز جلوتر نیست
    let valid = prices.filter(function (p) {
        return p.categoryId === categoryId && p.date <= date
    })

    // اگر هیچ قیمتی نیست
    if (valid.length === 0) {
        return null
    }

    // تازه‌ترین بالا: اول تاریخ، اگر برابر بود شناسه
    valid.sort(function (a, b) {
        return b.date.localeCompare(a.date) || b.id - a.id
    })

    return valid[0].price
}