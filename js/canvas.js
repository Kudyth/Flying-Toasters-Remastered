
//-- Made By Kudyth --//

var canvas = document.querySelector('canvas')
   ;
canvas.width = window.innerWidth;
 canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    c.imageSmoothingEnabled = false;
});

var toastiness = {
    Raw: false,
    Light: false,
    Golden: true,
    Over: false,
    Burnt: false
}; 


var toneKeys = ["Raw", "Light", "Golden", "Over", "Burnt"];

function getEnabledTones() {
    var enabled = [];
    for (var i = 0; i < toneKeys.length; i++) {
        var keyName = toneKeys[i];
        if (toastiness[keyName] === true) {
            enabled.push(i);
        }
    }
    if (enabled.length === 0) {
        return; 
    }
    return enabled;
}




var ToastPopSheets = []

var ToastPopTones = [
    "Sprites/ToastPops/rawToastPop.png",
    "Sprites/ToastPops/lightlyToastPop.png",
    "Sprites/ToastPops/goldenToastPop.png",
    "Sprites/ToastPops/overlyToastPop.png",
    "Sprites/ToastPops/burntToastPop.png"
];


var winSettings = document.getElementById("winSettings");
var winToggleBtn = document.getElementById("winToggleBtn");
var winCloseBtn = document.getElementById("winCloseBtn");


winToggleBtn.addEventListener("click", () => {
    winSettings.style.display = (winSettings.style.display === "none") ? "block" : "none";
});

winCloseBtn.addEventListener("click", () => {
    winSettings.style.display = "none";
});

window.addEventListener("mousedown", (Event) => {
    if (Event.target.tagName !== "CANVAS") return;
});

var toastSlider = document.getElementById("toastSlider");
var toastLabel = document.getElementById("toastLabel");
var customTonesBox = document.getElementById("customTonesBox");
var toneNames = ["0 (Raw)", "1 (Light)", "2 (Golden)", "3 (Dark)", "4 (Burnt)", "5 (Custom)"];
var toneChecks = document.querySelectorAll(".tone-check");


function syncCustomCheckboxes() {
    toneChecks.forEach((box) => {
        var idx = Number(box.value);     
        var keyName = toneKeys[idx];      
        toastiness[keyName] = box.checked;
    });
}


toneChecks.forEach((box) => {
    box.addEventListener("change", syncCustomCheckboxes);
});


toastSlider.addEventListener("input", () => {
    var val = Number(toastSlider.value);
    toastLabel.textContent = toneNames[val];

    if (val === 5) {
        customTonesBox.style.display = "block";
        syncCustomCheckboxes();
    } else {
        customTonesBox.style.display = "none";
        for (var i = 0; i < toneKeys.length; i++) {
            toastiness[toneKeys[i]] = false;
        }
        toastiness[toneKeys[val]] = true;
    }
});



toastSlider.addEventListener("input", () => {
    var val = Number(toastSlider.value);
    toastLabel.textContent = toneNames[val];

    if (val === 5) {
        customTonesBox.style.display = "block";
    } else {
        customTonesBox.style.display = "none";
        toastiness[val] = true;
    }
});

// 3. Spawn Delay Slider
var rateSlider = document.getElementById("rateSlider");
var rateLabel = document.getElementById("rateLabel");

rateSlider.addEventListener("input", () => {
    rateLabel.textContent = rateSlider.value;

});



var JamToastTones = new Image();
var SpinSheet = new Image();
var sheet = new Image();
var ToastTones = new Image();
ToastTones.src = "Sprites/ToastTones.png";
sheet.src = "Sprites/toaster.png";
JamToastTones.src = "Sprites/ToastTonesJam.png";
SpinSheet.src = "Sprites/SpinToaster.png"

for (var is = 0; is < ToastPopTones.length; is++) {
    var pop = new Image();
    pop.src = ToastPopTones[is];
    ToastPopSheets.push(pop);

}

var frameWidth = 64;   
var frameHeight = 59; 
var toastWidth = 51;
var toastHeight = 39; 
var totalFrames = 5;   


 var c = canvas.getContext('2d');


var speed = 1.5 + Math.random() * 1.5;

const mouse = {
    x: null,
    y: null
};

const MouseClick = {
    x: null,
    y: null
};

var Clicked = false;
var ToastSpawn = null;
var Toasters = [];
var Toast = [];

window.addEventListener('mousemove', (Event) => {
    mouse.x = Event.clientX;
    mouse.y = Event.clientY;
});

window.addEventListener('mousedown', (Event) => {
    var toastr = Math.random() >= 0.35;
    if (toastr) {
    spawnToaster(Event.clientX, Event.clientY);
    } else {
        spawnToast(Event.clientX, Event.clientY)
    };
});

var chkPop = document.getElementById("chkPop");
var chkSpin = document.getElementById("chkSpin");
var chkJam = document.getElementById("chkJam");

function spawnToast(spawnX, spawnY) {
    var enabled = getEnabledTones();
    var pickedTon = enabled[Math.floor(Math.random() * enabled.length)]
    var scale = 0.75 + Math.random() * 0.75;
    var speed = 1.5 + Math.random() * 1.5;
    Toast.push({
        x: spawnX,
        y: spawnY,
        scale: scale,
        tx: -speed,
        ty: speed,
        delay: Math.round(35 / speed),
        tone: pickedTon,
        Toasts: (chkJam.checked && Math.random() < 0.10) ? JamToastTones : ToastTones
    });
};

function spawnToaster(spawnX, spawnY) {

    var enabled = getEnabledTones();
    var pickedTon = enabled[Math.floor(Math.random() * enabled.length)]

    var scale = 0.50 + Math.random() * 0.75;
    var speed = 1.5 + Math.random() * 1.5;
    var roll = Math.random();
    var chosentoaster;
    
if (roll < 0.10 && chkPop.checked) {
    chosentoaster = ToastPopSheets[pickedTon];
} else if (roll < 0.20 && chkSpin.checked) {
    chosentoaster = SpinSheet;
} else {
    chosentoaster = sheet;
}
    
    Toasters.push({
        x: spawnX,
        y: spawnY,
        scale: scale,
        tx: -speed,
        ty: speed,
        frame: Math.floor(Math.random() * totalFrames),
        timer: 0,
        delay: Math.round(35 / speed),
        Spriter: chosentoaster
         
    });
};



window.addEventListener('mouseup', (Event) => {

    Clicked = false;
})

var spawnDelay = 500;
var spawnTimer = setInterval(autoSpawn, spawnDelay);

function autoSpawn() {
    var toasti = Math.random() >= 0.35;
    var spawnOnTop = Math.random() < 0.5;
    if (toasti) {
        if (spawnOnTop) {
            spawnToaster(Math.random() * innerWidth, -halfH);
        } else {
            spawnToaster(innerWidth + halfW, Math.random() * innerHeight);
        }
    } else {
        if (spawnOnTop) {
            spawnToast(Math.random() * innerWidth, -thalfH);
        } else {
            spawnToast(innerWidth + thalfW, Math.random() * innerHeight);
        }
    }
}

rateSlider.addEventListener("input", () => {
    spawnDelay = Number(rateSlider.value);
    rateLabel.textContent = spawnDelay;
    clearInterval(spawnTimer);
    spawnTimer = setInterval(autoSpawn, spawnDelay);
});


var tx = -speed;
var ty = speed;
var halfW = frameWidth / 2;
var halfH = frameHeight / 2;
var thalfH = toastHeight / 2;
var thalfW = toastWidth / 2;

function animate() {
    requestAnimationFrame(animate);
    c.imageSmoothingEnabled = false
    c.clearRect(0, 0, innerWidth, innerHeight);
    


if (Clicked = true) {
        for (var i = Toast.length - 1; i >= 0; i--) {
            var ts = Toast[i]
            var scaledToastW = toastWidth * ts.scale;
            var scaledToastH = toastHeight * ts.scale;
            ts.x += ts.tx;
            ts.y += ts.ty;

            c.drawImage(ts.Toasts, ts.tone * toastWidth, 0, toastWidth, toastHeight, ts.x - scaledToastW, ts.y - scaledToastH, scaledToastW, scaledToastH)
            
            if (ts.x + thalfW < 0 || ts.y - thalfH > innerHeight) {
                Toast.splice(i, 1);
            };
        };

    
    for (var ni = Toasters.length - 1; ni >= 0; ni--) {
        var t = Toasters[ni]
        var scaledW = frameWidth * t.scale;
    var scaledH = frameHeight * t.scale;
            t.timer++;
    if (t.timer >= t.delay) {
        t.timer = 0;
        t.frame = (t.frame + 1) % totalFrames;
    }
        t.x += t.tx;
    t.y += t.ty;
    MouseClick.x += tx;
    MouseClick.y += ty;
    c.drawImage(t.Spriter, t.frame * frameWidth,
    0, 
    frameWidth, 
    frameHeight, 
    t.x - scaledW / 2, 
    t.y - scaledH / 2, 
    scaledW,
    scaledH 
    );
    if (t.x + halfW < 0 || t.y - halfH > innerHeight) {
    Toasters.splice(ni, 1);
    };
    
    };
};


    if (showCaptions && musicStarted && !isMuted) {
        var currentLine = "";
        for (var li = 0; li < lyrics.length; li++) {
            if (bgMusic.currentTime >= lyrics[li].time) {
                currentLine = lyrics[li].text;
            }
        }

        if (currentLine !== "") {
            c.font = "normal 10px 'Chicago', Tahoma, monospace";
            c.textAlign = "center";


            c.fillStyle = "black";
            c.fillText(currentLine, innerWidth / 2 + 2, innerHeight - 38);
            c.fillText(currentLine, innerWidth / 2 - 2, innerHeight - 40);


            c.fillStyle = "#2d2d2d";
            c.fillText(currentLine, innerWidth / 2, innerHeight - 40);
        }
    }


};
animate();


var bgMusic = new Audio("Music/Song.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.5;

 
var lyrics = [
    { time: 8.5,  text: "Flying out of the sun" },
    { time: 12.0,  text: "The smell of toast is in the air." },
    { time: 16.5,  text: "When there's a job to be done" },
    { time: 21.0, text: "The Flying toasters will be there!" },
    { time: 25.5, text: "And it's flap! Flap! Flap! Now help is on the way" },
    { time: 30.0, text: "This victory song they sing." },
    { time: 33.5, text: "We pop up to save the day," },
    { time: 38.0, text: "Oh might -ty Toast -er Wings!" },
    { time: 42.5, text: "In the bright -est day or Af -ter Dark" },
    { time: 47.0, text: " When times of trou -ble are at hand," },
    { time: 51.5, text: "The Fly -ing Toast -ers set a spark!" },
    { time: 55.0, text: "And hope is blaz -ing 'cross the land!" },
    { time: 59.5, text: "And it's flap! Flap! Flap!" },
    { time: 61.0, text: "Sal -va -tion from a -bove"},
    { time: 63.5, text: "A pre -cious gift they bring:"},
    { time: 67.0, text: "Gleam -ing An -gels of Love"},
    { time: 71.5, text: "On Might -ty Toast -er Wings!"},
    { time: 78.0, text: " "}
];

var showCaptions = true;


var isMuted = false;
var musicStarted = false;
var muteBtn = document.getElementById("muteBtn");


function tryStartMusic() {
    if (!musicStarted && !isMuted) {
        bgMusic.play().then(() => {
            musicStarted = true;
        }).catch(() => {
        });
    }
}

window.addEventListener("mousedown", tryStartMusic);
window.addEventListener("keydown", tryStartMusic);


muteBtn.addEventListener("click", () => {
    isMuted = !isMuted;
    bgMusic.muted = isMuted;

    if (isMuted) {
        muteBtn.textContent = " Muted";
    } else {
        muteBtn.textContent = " Unmuted";
        tryStartMusic();
    }
});

//-- Made By Kudyth --//