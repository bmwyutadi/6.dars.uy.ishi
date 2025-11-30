function yosh() {
    let ism = prompt(`Iltimos ismingizni kiriting:)`)
    let yil = prompt(`${ism} iltimos tug'ilgan yilingizni kiriting`)
    let hozirgiYil = new Date().getFullYear()
    let yosh = hozirgiYil - yil
    if (yosh < 18) {
        alert(`Kechirasiz ${ism}, Siz saytga kira olmaysiz. Sizning yoshingiz ${yosh} da.`)
    }
    else {
        alert(`Xush kelibsiz ${ism}! Sizning yoshingiz ${yosh} da. Va saytga kirishingiz mumkin.`)
    }
}
function password() {
    let p = `admin123`
    let yozuv = prompt(`Iltimos parolingizni kiriting`)
    if (yozuv == p) {
        alert(`parolingiz to'g'ri, saytga xush kelibsiz!`)
    } else {
        alert(`Kechirasiz, parolingiz noto'g'ri!`)
    }
}
function uchburchak() {
    let a = Number(prompt(`Iltimos uchburchakning birinchi tomonini kiriting`))
    let b = Number(prompt(`Iltimos uchburchakning ikkinchi tomonini kiriting`))
    let c = Number(prompt(`Iltimos uchburchakning uchinchi tomonini kiriting`))
    let peremetr = a + b + c
    alert(`Uchburchakning peremetri: ${peremetr}`)
}
function telnomer() {
    let tel = prompt(`Iltimos telefon nomeringizni kiriting`)
    if (tel.length == 9) {
        alert(`Telefon nomeringiz qabul qilindi`)
    } else {
        alert(`Telefon nomeringiz noto'g'ri kiritildi`)
    }
}
function soz() {
    let str = prompt(`Iltimos biror matn kiriting. Men esa matnda shu so'z bor yo'qligini tekshirib beraman.`)
    let soz = prompt(`Iltimos qaysi so'zni tekshirmoqchisiz?`)
    if (str.includes(soz)) {
        alert(`Siz kiritgan matnda '${soz}' so'zi bor.`)
    } else {
        alert(`Siz kiritgan matnda '${soz}' so'zi yo'q.`)
    }
}
function kattaHarf() {
    let matn = prompt(`Iltimos biror matn kiriting`)
    let katta = matn.toUpperCase()
    alert(`Siz kiritgan matnning katta harflar bilan yozilishi: ${katta}`)
}
function chegirma() {
    let summa = Number(prompt(`Iltimos xarid summasini kiriting`))
    if (summa > 100000) {
        let chegirma = summa * 0.15 
        let tolov = summa - chegirma
        alert(`Sizga 15% chegirma taqdim etiladi. Yakuniy to'lov summasi: ${tolov}`)
    } else {
        alert(`Sizga chegirma taqdim etilmaydi. Yakuniy to'lov summasi: ${summa}`)
    }
}
function tozalash(params) {
    let malumot = confirm(`Hamma malumotlar o'chiriladi. Davom etasizmi?`)
    if (malumot == true) {
        alert(`Hamma malumotlar o'chirildi`)
    } else {
        alert(`Amal bekor qilindi`)
    }
}
function harorat() {
    let xona = prompt(`Iltimos xona haroratni kiriting`)
    if (xona < 20) {
        alert(`Xona harorati past, isitishni yoqing`)
    } else if (xona > 20) {
        alert(`Xona harorati yuqori, konditsionerni yoqing`)
    } else {
        alert(`Xona harorati normal`)
    }
}
function login() {
    let user = prompt(`Iltimos login kiriting`)
    if (user.length < 6) {
        alert(`Login 5 ta belgidan kam`)
    } else {
        alert(`Login qabul qilindi`)    
    }
}   