const dailyAzkar = [
    "سبحان الله وبحمده سبحان الله العظيم",
    "لا إله إلا الله وحده لا شريك له",
    "أستغفر الله وأتوب إليه",
    "سبحان الله والحمد لله ولا إله إلا الله والله أكبر",
    "اللهم صل وسلم على نبينا محمد"
];

// تاريخ اليوم
const today = new Date();

document.getElementById("today-date").textContent =
    today.toLocaleDateString("ar-EG", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

// ذكر اليوم يتغير كل يوم
const dayNumber = Math.floor(
    Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000
);

const dailyZekr = dailyAzkar[dayNumber % dailyAzkar.length];

document.getElementById("daily-zekr").textContent = dailyZekr;

// نسخ النص
async function copyText(text, button) {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
        } else {
            const textarea = document.createElement("textarea");
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            textarea.remove();
        }

        const oldText = button.textContent;
        button.textContent = "تم النسخ";
        setTimeout(() => {
            button.textContent = oldText;
        }, 1500);
    } catch (error) {
        alert("تعذر النسخ، حاول مرة أخرى");
    }
}

document.getElementById("copy-daily").addEventListener("click", function () {
    copyText(dailyZekr, this);
});

// مكتبة الأذكار
const azkar = {
    morning: {
        title: "أذكار الصباح",
        items: [
            {
                text: "أصبحنا وأصبح الملك لله والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
                count: 1
            },
            {
                text: "اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور.",
                count: 1
            },
            {
                text: "رضيت بالله رباً، وبالإسلام ديناً، وبمحمد صلى الله عليه وسلم نبياً.",
                count: 3
            },
            {
                text: "سبحان الله وبحمده.",
                count: 100
            },
            {
                text: "أستغفر الله وأتوب إليه.",
                count: 100
            }
        ]
    },

    evening: {
        title: "أذكار المساء",
        items: [
            {
                text: "أمسينا وأمسى الملك لله والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
                count: 1
            },
            {
                text: "اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير.",
                count: 1
            },
            {
                text: "رضيت بالله رباً، وبالإسلام ديناً، وبمحمد صلى الله عليه وسلم نبياً.",
                count: 3
            },
            {
                text: "سبحان الله وبحمده.",
                count: 100
            },
            {
                text: "أستغفر الله وأتوب إليه.",
                count: 100
            }
        ]
    },

    sleep: {
        title: "أذكار النوم",
        items: [
            {
                text: "باسمك اللهم أموت وأحيا.",
                count: 1
            },
            {
                text: "اللهم قني عذابك يوم تبعث عبادك.",
                count: 3
            },
            {
                text: "سبحان الله.",
                count: 33
            },
            {
                text: "الحمد لله.",
                count: 33
            },
            {
                text: "الله أكبر.",
                count: 34
            }
        ]
    },

    general: {
        title: "أذكار متنوعة",
        items: [
            {
                text: "سبحان الله وبحمده، سبحان الله العظيم.",
                count: 1
            },
            {
                text: "لا حول ولا قوة إلا بالله.",
                count: 1
            },
            {
                text: "لا إله إلا أنت سبحانك إني كنت من الظالمين.",
                count: 1
            },
            {
                text: "اللهم اغفر لي وارحمني واهدني وعافني وارزقني.",
                count: 1
            },
            {
                text: "اللهم صل وسلم على نبينا محمد.",
                count: 1
            }
        ]
    }
};

// عرض الأذكار
function showAzkar(category) {
    const selected = azkar[category];

    document.getElementById("azkar-title").textContent =
        selected.title;

    const list = document.getElementById("azkar-list");
    list.innerHTML = "";

    selected.items.forEach((zekr) => {
        let currentCount = 0;

        const card = document.createElement("div");
        card.className = "azkar-item";

        const text = document.createElement("p");
        text.textContent = zekr.text;

        const counter = document.createElement("p");
        counter.textContent =
            `التكرار: 0 / ${zekr.count}`;

        const countButton = document.createElement("button");
        countButton.textContent = "تسبيح";

        countButton.addEventListener("click", () => {
            if (currentCount < zekr.count) {
                currentCount++;
                counter.textContent =
                    `التكرار: ${currentCount} / ${zekr.count}`;

                if (currentCount === zekr.count) {
                    countButton.textContent = "اكتمل";
                    countButton.disabled = true;
                }
            }
        });

        const copyButton = document.createElement("button");
        copyButton.textContent = "نسخ الذكر";
        copyButton.style.marginRight = "10px";

        copyButton.addEventListener("click", () => {
            copyText(zekr.text, copyButton);
        });

        card.appendChild(text);
        card.appendChild(counter);
        card.appendChild(countButton);
        card.appendChild(copyButton);

        list.appendChild(card);
    });

    document.getElementById("azkar-section").scrollIntoView({
        behavior: "smooth"
    });
}