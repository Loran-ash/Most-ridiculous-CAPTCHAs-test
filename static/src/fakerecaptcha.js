
var socketio = io("http://127.0.0.1:5000");
var counter = 0
// const socket = io("http://127.0.0.1:5000");

// Function triggered when client clicks [Verify]
function verifyCaptcha() {
    closeVerifyWindow();
    showVerifyWindow();
    socketio.emit("boxchecked");
    console.log("socket connected")
}

socketio.on("redirect", (data) => {
    window.location.href = data.url;
    });

socketio.on("failed", (data) => {
    window.location.href = data.url;
    });


let checkboxWindow = document.getElementById("fkrc-checkbox-window");
let checkboxBtn = document.getElementById("fkrc-checkbox");
let checkboxBtnSpinner = document.getElementById("fkrc-spinner");
let verifyWindow = document.getElementById("fkrc-verifywin-window");
let verifyWindowArrow = document.getElementById("fkrc-verifywin-window-arrow");
let verifyBtn = document.getElementById("fkrc-verifywin-verify-button");

document.querySelectorAll('.grid-item').forEach(button => {
    button.addEventListener('click', () => {
        button.classList.toggle('selected');
    });
});

function unselect_button(){
    for (let i=1; i<= 16; i++){
        const btn = document.getElementById(`g${i}`);
        btn.classList.remove('selected');
        btn.style.backgroundImage = "url('/static/images/PXL_20250927_121626888.jpg')";
    }
}

function addCaptchaListeners() {
    if (checkboxBtn && verifyBtn) {
        document.addEventListener("click", function (event) {
            if (!event.path.includes(verifyWindow) && isVerifyWindowVisible()) {
                closeVerifyWindow();
            }
        });
        verifyBtn.addEventListener("click", function (event) {
            event.preventDefault();
            verifyBtn.disabled = true;
            if (counter != 1 && document.getElementById('g5').classList.contains('selected') && 
            document.getElementById('g6').classList.contains('selected') && 
            document.getElementById('g7').classList.contains('selected') && 
            document.getElementById('g8').classList.contains('selected') && 
            document.getElementById('g9').classList.contains('selected') &&
            document.getElementById('g10').classList.contains('selected') &&
            document.getElementById('g11').classList.contains('selected') &&
            document.getElementById('g12').classList.contains('selected') &&
            document.getElementById('g14').classList.contains('selected') &&
            document.getElementById('g15').classList.contains('selected') &&
            document.getElementById('g16').classList.contains('selected')
            ){
                verifyCaptcha();
                unselect_button();
                counter += 1;
            }else if(counter >= 1 && !document.getElementById('g1').classList.contains('selected') && 
            !document.getElementById('g2').classList.contains('selected') && 
            !document.getElementById('g3').classList.contains('selected') && 
            !document.getElementById('g4').classList.contains('selected') && 
            !document.getElementById('g5').classList.contains('selected') &&
            !document.getElementById('g6').classList.contains('selected') &&
            !document.getElementById('g7').classList.contains('selected') &&
            !document.getElementById('g8').classList.contains('selected') &&
            !document.getElementById('g9').classList.contains('selected') &&
            !document.getElementById('g10').classList.contains('selected') &&
            !document.getElementById('g11').classList.contains('selected') &&
            !document.getElementById('g12').classList.contains('selected') &&
            !document.getElementById('g13').classList.contains('selected') &&
            !document.getElementById('g14').classList.contains('selected') &&
            !document.getElementById('g15').classList.contains('selected') &&
            !document.getElementById('g16').classList.contains('selected')) {
                verifyCaptcha();
                unselect_button();
                counter += 1;
            }
            else {
                alert("YOU ARE A ROBOT")
                closeVerifyWindow();
                hideCaptchaCheckbox();
                socketio.emit("failed");
                counter = 0;
            }
            // verifyCaptcha();
        });
        checkboxBtn.addEventListener("click", function (event) {
            event.preventDefault();
            checkboxBtn.disabled = true;
            runClickedCheckboxEffects();
        });
    }
}
addCaptchaListeners();

function runClickedCheckboxEffects() {
    hideCaptchaCheckbox();
    setTimeout(function(){
        showCaptchaLoading();
    },500)
    setTimeout(function(){
        showVerifyWindow();
    },900)
}

function showCaptchaCheckbox() {
    checkboxBtn.style.width = "100%";
    checkboxBtn.style.height = "100%";
    checkboxBtn.style.borderRadius = "2px";
    checkboxBtn.style.margin = "21px 0 0 12px";
    checkboxBtn.style.opacity = "1";
}

function hideCaptchaCheckbox() {
    checkboxBtn.style.width = "4px";
    checkboxBtn.style.height = "4px";
    checkboxBtn.style.borderRadius = "50%";
    checkboxBtn.style.marginLeft = "25px";
    checkboxBtn.style.marginTop = "33px";
    checkboxBtn.style.opacity = "0";
}

function showCaptchaLoading() {
    checkboxBtnSpinner.style.visibility = "visible";
    checkboxBtnSpinner.style.opacity = "1";
}

function hideCaptchaLoading() {
    checkboxBtnSpinner.style.visibility = "hidden";
    checkboxBtnSpinner.style.opacity = "0";
}

function showVerifyWindow() {
    verifyWindow.style.display = "block";
    verifyWindow.style.visibility = "visible";
    verifyWindow.style.opacity = "1";
    verifyWindow.style.top = checkboxWindow.offsetTop - Math.floor(Math.random() * 500) + "px";
    verifyWindow.style.left =  checkboxWindow.offsetLeft + Math.floor(Math.random() * 800) + "px";

   if (verifyWindow.offsetTop < 5) {
       verifyWindow.style.top = "5px";
   }

   if (verifyWindow.offsetLeft + verifyWindow.offsetWidth > window.innerWidth-10 ) {
       verifyWindow.style.left =  checkboxWindow.offsetLeft - 8  + "px";
   } else {
       verifyWindowArrow.style.top = checkboxWindow.offsetTop + 24 + "px";
       verifyWindowArrow.style.left = checkboxWindow.offsetLeft + 45 + "px";
       verifyWindowArrow.style.visibility = "visible";
       verifyWindowArrow.style.opacity = "1";
   }
}

function closeVerifyWindow() {
    verifyWindow.style.display = "none";
    verifyWindow.style.visibility = "hidden";
    verifyWindow.style.opacity = "0";

    verifyWindowArrow.style.visibility = "hidden";
    verifyWindowArrow.style.opacity = "0";

    showCaptchaCheckbox();
    hideCaptchaLoading();
    checkboxBtn.disabled = false;
    verifyBtn.disabled = false;
}

function isVerifyWindowVisible() {
    return verifyWindow.style.display !== "none" && verifyWindow.style.display !== "";
}

