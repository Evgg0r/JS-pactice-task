let name = "Женя";
let age = 20;
let subscription = "basic";
let lastLogin = 23;

function validateAge() {
   return !isNaN(age) && 0 < age && age <= 100;
}

let validateName = function() {
    return typeof name === "string"  && name.trim() !== "" && name.length > 1;
}

let validateSubscription = () => {
    let validSub = subscription.trim();

    switch (validSub) {
        case "free":
        case "basic":
        case "premium":
            return true;
        default:
            return false;
    }
}

let getTimeOfDay = () => {
    if (lastLogin >= 5 && lastLogin <= 11) return "утро";
    if (lastLogin >= 12 && lastLogin <= 17) return "день";
    if (lastLogin >= 18 && lastLogin <= 21) return "вечер";

    return lastLogin >= 22 || lastLogin <= 4 ? "ночь" : false;
}

let getAccessLevel = () => {
    let userSubscription = subscription ?? false;

    if (userSubscription === "premium") return "Полный доступ";
    if (userSubscription === "basic") return "Ограниченный доступ";
    if (userSubscription === "free") return "Доступ только к бесплатному контенту";

    return false;
}

function displayUserInfo () {
    if (!validateAge() || !validateName() || !validateSubscription() || !getTimeOfDay() || !getAccessLevel()) {
        console.log('ПРОВЕРЬ ДАННЫЕ')
        return
}

    let bonus = age % 10;
    bonus += 5;

    console.log(`Привет, ${name}! Вам ${age} лет. Сейчас ${lastLogin}. Уровень доступа: ${subscription}`,);
    console.log(`Ваш бонус - ${bonus}`);

    if (age < 18) {
        console.log("Вы несовершеннолетний пользователь!")
    }

    if (lastLogin >= 22 || lastLogin <=5) {
        console.log("Позднее время входа")
    }
}

displayUserInfo()