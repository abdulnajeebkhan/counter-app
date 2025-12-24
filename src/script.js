// const h1 = document.querySelector('#h1');
// const minus = document.querySelector('#minus');
// const plus = document.querySelector('#plus');
// const reset = document.querySelector('#reset');
// const info = document.querySelector('#info');
// const infoModal = document.querySelector('#infoModal');
// const setting = document.querySelector('#setting');
// const yes = document.querySelector('#yes');
// const cancel = document.querySelector('#cancel');
// const settingClose = document.querySelector('#settingClose');
// const resetModal = document.querySelector('#resetModal');
// const resetClose = document.querySelector('#resetClose');
// const settingModal = document.querySelector('#settingModal');
// const setCount = document.querySelector('#setCount');
// const slide = document.querySelector('#slide');
// const Off = document.querySelector('#Off');
// const On = document.querySelector('#On');
// const limit = document.querySelector('#limit');
// const maxLimit = document.querySelector('#maxLimit');
// const maxCount = document.querySelector('#maxCount');
// const footer = document.querySelector('#footer');
// const parent = document.querySelector('#parent');
// const child = document.querySelector('#child');

// let count = 0;
// h1.textContent = count;
// minus.style.display = 'none';
// limit.value = 0;
// maxLimit.value = 0;
// let limitReached = 0;



// yes.addEventListener('click', function () {
//     count = 0;
//     h1.textContent = count;
//     minus.style.display = 'none';
//     resetModal.classList.add('hidden');
//     limit.value = 0;
// })
// cancel.addEventListener('click', function () {
//     resetModal.classList.add('hidden');
// })

// setting.addEventListener('click', function () {
//     settingModal.classList.remove('hidden');
// })

// settingClose.addEventListener('click', function () {
//     settingModal.classList.add('hidden');
// })

// // box.addEventListener('click', function () {
// //     box.classList.add('hidden');
// // })


// // Reset Modal Work

// reset.addEventListener('click', function () {
//     resetModal.classList.remove('hidden');
// })

// resetClose.addEventListener('click', function () {
//     resetModal.classList.add('hidden');
// })


// // info  work

// info.addEventListener('click', function () {
//     infoModal.classList.remove('hidden');
// })


// infoClose.addEventListener('click', function () {
//     infoModal.classList.add('hidden');
// })



// slide.addEventListener('click', function () {
//     setCount.classList.toggle('hidden');
//     On.classList.toggle('underline');
//     Off.classList.toggle('underline');
// })


// // limit work


// limit.addEventListener("change", () => {
//     count = Number(limit.value);
//     h1.textContent = count;
// });


// maxLimit.addEventListener("change", () => {
//     limitReached = Number(maxLimit.value);
//     maxCount.textContent = limitReached; 

//     if (limitReached >= 1) {
//         footer.classList.remove('hidden');
//     } else {
//         footer.classList.add('hidden');
//     }
// });


// // if (footer.classList.contains('hidden') === 'hidden') {
// //     plus.addEventListener('click',function () {        
// //     })
// // }

// maxCount.textContent = limitReached
// plus.addEventListener('click', function () {
//     h1.textContent = ++count;
//     limitReached--;
//     if (count > 0) {
//         minus.style.display = 'inline-block';
//     }
//     if (maxCount > 0) {
//         --maxCount;
//     }
// })
// minus.addEventListener('click', function () {
//     h1.textContent = --count;
//     if (count === 0) {
//         minus.style.display = 'none';
//     }
// })







const body = document.querySelector('body');
const h1 = document.querySelector('#h1');
const minus = document.querySelector('#minus');
const plus = document.querySelector('#plus');
const resetIcon = document.querySelector('#resetIcon');
const infoIcon = document.querySelector('#infoIcon');

const infoModal = document.querySelector('#infoModal');
const settingModal = document.querySelector('#settingModal');
const resetModal = document.querySelector('#resetModal');

const settingIcon = document.querySelector('#settingIcon');
const settingClose = document.querySelector('#settingClose');
const resetClose = document.querySelector('#resetClose');
const infoClose = document.querySelector('#infoClose');

const yes = document.querySelector('#yes');
const cancel = document.querySelector('#cancel');

const slide = document.querySelector('#slide');
const setCount = document.querySelector('#setCount');
const maxinp = document.querySelector('#maxinp');
const Off = document.querySelector('#Off');
const On = document.querySelector('#On');
const availablebox = document.querySelector("#AVAILABLE");
const availablecount = document.querySelector("#availablecount");
const availabletext = document.querySelector("#availabletext");
const maxtext = document.querySelector("#maxtext");

// const maxinp = document.querySelector('#maxinp');
const maxCountShow = document.querySelector('#maxCountShow');
const footer = document.querySelector('#footer');

const parent = document.querySelector('.parent');

let count = 0;
// let limitReached = 0;

h1.textContent = count;
minus.style.display = 'none';
setCount.value = 0;
maxinp.value = 0;
let Maximum_count = 0;



// ---------------- COUNTER ----------------

plus.addEventListener('click', function () {
    count++;
    h1.textContent = count;
    minus.style.display = 'inline-block';


     --Maximum_count;
    availablecount.textContent = Maximum_count;
    if (Maximum_count <= 0) {
        availablecount.textContent = Maximum_count;
        availabletext.textContent = "LIMIT REACHED";
    } else {
        availabletext.textContent = "AVAILABLE";
    }
});

minus.addEventListener('click', function () {
    count--;
    h1.textContent = count;
    if (count === 0) {
        minus.style.display = 'none';
    }

    availablecount.textContent = ++Maximum_count;
    if (Maximum_count > 0) {
        availabletext.textContent = "AVAILABLE";
    } else {
        availabletext.textContent = "LIMIT REACHED";
    }
});


// ---------------- LIMIT ----------------

setCount.addEventListener("change", function () {
    count = setCount.value;
    h1.textContent = count;
    minus.style.display = "block";

});


maxinp.addEventListener("change", function () {
    Maximum_count = maxinp.value;
    availablebox.classList.remove("hidden");
    availablecount.textContent = Maximum_count;

      if (Maximum_count > 0) {
        availabletext.textContent = "AVAILABLE";
    } else {
        availabletext.textContent = "LIMIT REACHED"
    }
    
});


// ---------------- SLIDE TOGGLE ----------------

slide.addEventListener('click', function () {
    maxtext.classList.toggle('hidden');
    availablebox.classList.toggle('hidden');
    On.classList.toggle('underline');
    Off.classList.toggle('underline');
});


// ---------------- RESET ----------------

resetIcon.addEventListener('click', function () {
    resetModal.classList.remove('hidden');
});

yes.addEventListener('click', function () {
    count = 0;
    h1.textContent = count;
    minus.style.display = 'none';
    slide.checked = false;
    setCount.value = 0;
    
    availablebox.classList.add('hidden');
    resetModal.classList.add('hidden');
    maxtext.classList.add('hidden');
    Maximumbox.classList.add("hidden");
    Maximum_count = 0;
});

cancel.addEventListener('click', function () {
    resetModal.classList.add('hidden');
});

resetClose.addEventListener('click', function () {
    resetModal.classList.add('hidden');
});


// ---------------- SETTINGS ----------------

settingIcon.addEventListener('click', function () {
    settingModal.classList.remove('hidden');
});

settingClose.addEventListener('click', function () {
    settingModal.classList.add('hidden');
});


// ---------------- INFO ----------------

infoIcon.addEventListener('click', function () {
    infoModal.classList.remove('hidden');
});

infoClose.addEventListener('click', function () {
    infoModal.classList.add('hidden');
});



parent.addEventListener("click", function (e) {
    const child = e.target.closest(".child");
    if (!child) return;

    const bgColor = getComputedStyle(child).backgroundColor;
    if (bgColor === "rgb(255, 255, 255)") {
        body.style.color = "black";
    }
    else if (bgColor === "rgb(0, 0, 0)") {
        body.style.color = 'white';
    }
    body.style.backgroundColor = bgColor;
    resetModal.style.backgroundColor = bgColor;
    settingModal.style.backgroundColor = bgColor;
    infoModal.style.backgroundColor = bgColor;
});


const whiteShadow = "shadow-[0_0_8px_6px_rgba(255,255,255,0.75)]";
const blackShadow = "shadow-[0_0_8px_6px_rgba(0,0,0,0.75)]";

parent.addEventListener("click", function (e) {
  const child = e.target.closest("[data-child]");
  if (!child) return;

  // 1️⃣ sab children se dono shadows hatao
  parent.querySelectorAll("[data-child]").forEach(el => {
    el.classList.remove(whiteShadow, blackShadow);
  });

  // 2️⃣ clicked child ka REAL background color nikaalo
  const bgColor = getComputedStyle(child).backgroundColor;

  // 3️⃣ decision
  if (bgColor === "rgb(255, 255, 255)") {
    child.classList.add(blackShadow);
  } else {
    child.classList.add(whiteShadow);
  }
});





