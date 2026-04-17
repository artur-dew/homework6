// 1-masala

const p1 = new Promise((resolve) => {
    setTimeout(() => resolve("1-Promise tez (3s)"), 3000);
});

const p2 = new Promise((resolve) => {
    setTimeout(() => resolve("2-Promise o‘rtacha (1s)"), 1000);
});

const p3 = new Promise((resolve) => {
    setTimeout(() => resolve("3-Promise sekin (2s)"), 2000);
});

Promise.race([p1, p2, p3]).then((result) => {
    console.log("🏁 G‘olib Promise:", result);
});



// 2-masala


class Animal {
    constructor(name) {
        if (this.constructor === Animal) {
            throw new Error("Animal abstract class dan object yaratib bo‘lmaydi");
        }
        this.name = name;
    }

    speak() {
        throw new Error("speak() method override qilinishi shart");
    }
}


class Dog extends Animal {
    speak() {
        return `${this.name} vov-vov deydi`;
    }
}

class Cat extends Animal {
    speak() {
        return `${this.name} miyov deydi`;
    }
}

class Cow extends Animal {
    speak() {
        return `${this.name} mooo deydi`;
    }
}


const dog = new Dog("Rex");
const cat = new Cat("Mushuk");
const cow = new Cow("Sigir");

console.log("\n🐾 Animals:");
console.log(dog.speak());
console.log(cat.speak());
console.log(cow.speak());



// 3-masala


class MathUtils {
    static add(a, b) {
        return a + b;
    }

    static multiply(a, b) {
        return a * b;
    }

    static max(a, b) {
        return a > b ? a : b;
    }
}

console.log("\n🔢 Static Methods:");
console.log("Add:", MathUtils.add(5, 3));
console.log("Multiply:", MathUtils.multiply(5, 3));
console.log("Max:", MathUtils.max(5, 3));



// 4-masala


class User {
    #password;

    constructor(username, password) {
        this.username = username;
        this.#password = password;
    }

    setPassword(newPass) {
        if (newPass.length < 6) {
            console.log("❌ Parol juda qisqa!");
            return;
        }
        this.#password = newPass;
        console.log("✅ Parol yangilandi");
    }

    checkPassword(pass) {
        return this.#password === pass;
    }
}

const user = new User("Mubinabonu", "123456");

console.log("\n🔐 Encapsulation:");
console.log("Password tekshirish:", user.checkPassword("123456"));
user.setPassword("123"); // xato
user.setPassword("newPassword123"); // to‘g‘ri
console.log("Yangi password tekshirish:", user.checkPassword("newPassword123"));

console.log("\n🚀 Hammasi muvaffaqiyatli ishladi!");