const relationshipStartDate = "2025-12-30";

// Shows how many days you have been together.
const daysTogether = document.getElementById("daysTogether");

if (daysTogether) {
    const startDate = new Date(relationshipStartDate);
    const today = new Date();
    const difference = today - startDate;
    daysTogether.textContent = Math.floor(difference / (1000 * 60 * 60 * 24));
}

// Shows the selected "Open When" message.
const openWhenMessage = document.getElementById("openWhenMessage");
const openCards = document.querySelectorAll(".open-card");

openCards.forEach(function (card) {
    card.addEventListener("click", function () {
        openWhenMessage.textContent = card.dataset.message;
    });
});

// Opens the final letter and types it out.
const finalEnvelope = document.getElementById("finalEnvelope");
const loveLetter = document.getElementById("loveLetter");
const typedLetter = document.getElementById("typedLetter");
const answerButtons = document.getElementById("answerButtons");

const letterText = `My ragebaiter boyfriend,

Happy seven months to us :)

Thank you for all the laughter, memories and love you have given me.

I know you are stressed and upset about your module, but i hope you also give yourself the credit and effort you have put in.
I am genuienly so proud of you and the amount of work you have put in. 
I have a lot of faith in you that you will do well for presentation and pass the module.
Lastly, I hope you don't stress and overthink so much so you become moody and sad <3

I hope we can continue growing together and making many more memories. 

Suffer but at least we sufferiing together, especially next month


I love you, Xing Ying`;

let letterOpened = false;

if (finalEnvelope) {
    finalEnvelope.addEventListener("click", function () {
        if (letterOpened) return;

        letterOpened = true;
        finalEnvelope.classList.add("opening");

        // Wait for the envelope animation before showing the letter.
        setTimeout(function () {
            finalEnvelope.classList.add("d-none");
            loveLetter.classList.remove("d-none");
            loveLetter.classList.add("reveal-letter");
            typeLetter();
        }, 1150);
    });
}

function typeLetter() {
    let index = 0;

    const typing = setInterval(function () {
        typedLetter.textContent += letterText.charAt(index);
        index++;

        if (index >= letterText.length) {
            clearInterval(typing);
            answerButtons.classList.remove("d-none");
        }
    }, 25);
}

// Both choices show the same final reply.
const finalAnswer = document.getElementById("finalAnswer");
const loveAnswers = document.querySelectorAll(".love-answer");

loveAnswers.forEach(function (button) {
    button.addEventListener("click", function () {
        finalAnswer.textContent = "YAYYY";
    });
});
