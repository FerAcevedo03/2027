
const MODO_PRUEBA = false;

const FECHA_OBJETIVO = new Date("2027-01-01T00:00:00-05:00").getTime();

const elHoras = document.getElementById("horas");
const elMinutos = document.getElementById("minutos");
const elSegundos = document.getElementById("segundos");
const btnAbrir = document.getElementById("btn-abrir");
const vistaContador = document.getElementById("vista-contador");
const vistaCarta = document.getElementById("vista-carta");
const btnFuegos = document.getElementById("btn-fuegos");
const btnMusic = document.getElementById("btn-music");
const eqBars = document.getElementById("eq-bars");
const audioLocal = document.getElementById("audio-local");
const btnKaraokeInicio = document.getElementById("btn-karaoke-inicio");
const btnKaraokeToggle = document.getElementById("btn-karaoke-toggle");
const karaokeTiempo = document.getElementById("karaoke-tiempo");
const karaokeLista = document.getElementById("karaoke-lista");


const LETRA_SINCRONIZADA = [
    { t: 0, jp: "♪ (Introducción — more than words) ♪", es: "Escucha con calma… esta canción es para ti ✨" },
    { t: 16, jp: "Kare ga itta kotoba nando mo omoikaeshite / Umaku henji dekita ka? Guru guru guru suru", es: "Repasando una y otra vez las palabras que se dijeron, preguntándome si respondí bien… mi mente da vueltas sin parar." },
    { t: 31, jp: "Itsu kara ka seikai wo erabu no ga raku ni natte / Honne iu mujaki na peesu tekitou ni gomakashiteiru", es: "¿Desde cuándo se volvió más fácil elegir solo la respuesta correcta y ocultar lo que realmente siento?" },
    { t: 45, jp: "Datte dou datte ii tte warattemo / Mada jibun no koto wo aishitain da tte mogaiteirun deshou?", es: "Aunque rías diciendo que no importa, en el fondo sigues luchando porque quieres amarte a ti misma, ¿verdad?" },
    { t: 59, jp: "Kitto machigai darake no sutoorii / Oboresou na yoru mo hitori janai kara", es: "Aunque nuestra historia esté llena de tropiezos, incluso en las noches en que sientas que no puedes más, nunca estás sola." },
    { t: 73, jp: "Just be by your side / And give you more than words", es: "Solo quiero estar a tu lado y darte mucho más que palabras." },
    { t: 88, jp: "Give you more than words...", es: "Darte más que palabras…" },
    { t: 100, jp: "Kakikake no meeru furidashi ni modoshite / Kime kirenai jibun ni guru guru guru suru", es: "Borrando un mensaje a medio escribir, volviendo a empezar sin poder decidirme…" },
    { t: 114, jp: "Wakaranai koto ga oo sugiru sekai ja / Kashikoi furi wo shitemo kizutsuitari suru", es: "En un mundo con tantas cosas que no entendemos, incluso fingiendo ser fuertes terminamos lastimándonos." },
    { t: 128, jp: "Itsu kara ka shippai wo sakeru no ni muki ni natte / Hontou ni hoshii mono akiramete…", es: "Por evitar equivocarnos a toda costa, a veces casi nos rendimos con lo que más deseamos… pero aún es muy pronto para rendirse." },
    { t: 145, jp: "Datte dou shiyou mo nai toki demo / Mada jibun no koto wo shinjitain da tte kizuiteirun deshou?", es: "Porque incluso cuando no sabes qué hacer, te das cuenta de que sigues queriendo creer en ti misma, ¿verdad?" },
    { t: 159, jp: "Kitto onaji you na itami wo / Tadotteku yoru ga kimi ni mo aru nara", es: "Si tú también pasas por noches cargando el mismo dolor y cansancio…" },
    { t: 173, jp: "Just be by your side / And give you more than words", es: "Solo déjame estar a tu lado y darte mucho más que palabras." },
    { t: 196, jp: "Kono saki wa nani hitotsu yuzurenai / Zenryoku de (I get it now, I get it now)", es: "De aquí en adelante no pienso rendirme en nada, voy a darlo todo con el corazón." },
    { t: 210, jp: "Donna kurayami datte terasu raito / Anata ga iru koto", es: "La luz que ilumina cualquier oscuridad es el simple hecho de que tú estés aquí." },
    { t: 224, jp: "Koronde doro darake mo shikatanai / Yamerannai…", es: "No importa si caemos en el camino, no vamos a detenernos." },
    { t: 238, jp: "Kitto machigai darake no sutoorii / Oboresou na yoru mo hitori janai kara", es: "Aunque el camino tenga tropiezos, en ninguna noche volverás a estar sola." },
    { t: 252, jp: "Just be by your side / And give you more than words", es: "Siempre voy a estar a tu lado, demostrándotelo con más que palabras ❤️" }
];

function renderizarLetra() {
    karaokeLista.innerHTML = "";
    LETRA_SINCRONIZADA.forEach((linea, index) => {
        const div = document.createElement("div");
        div.className = "karaoke-linea";
        div.dataset.index = index;
        div.innerHTML = `
      <span class="karaoke-jp">${linea.jp}</span>
      <span class="karaoke-es">${linea.es}</span>
    `;
        div.addEventListener("click", () => {
            audioLocal.currentTime = linea.t;
            reproducirMusica(false);
        });
        karaokeLista.appendChild(div);
    });
}

let musicaSonando = false;
let indiceActivoActual = -1;

audioLocal.loop = true;
audioLocal.volume = 0.75;

function actualizarEstadoVisualMusica(sonando) {
    musicaSonando = sonando;
    btnMusic.classList.remove("d-none");
    btnMusic.textContent = sonando ? "🔊" : "🔇";
    eqBars.classList.toggle("sonando", sonando);
}

function reproducirMusica(desdeInicio = false) {
    if (desdeInicio) {
        audioLocal.currentTime = 0;
        indiceActivoActual = -1;
    }
    audioLocal.play()
        .then(() => actualizarEstadoVisualMusica(true))
        .catch((err) => console.error("Error al reproducir musica.mp3:", err));
}

function pausarMusica() {
    audioLocal.pause();
    actualizarEstadoVisualMusica(false);
}

function formatearTiempo(seg) {
    const m = Math.floor(seg / 60);
    const s = Math.floor(seg % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

audioLocal.addEventListener("timeupdate", () => {
    const t = audioLocal.currentTime || 0;
    karaokeTiempo.textContent = formatearTiempo(t);

    let nuevoIndice = 0;
    for (let i = 0; i < LETRA_SINCRONIZADA.length; i++) {
        if (t >= LETRA_SINCRONIZADA[i].t) {
            nuevoIndice = i;
        } else {
            break;
        }
    }

    if (nuevoIndice !== indiceActivoActual) {
        indiceActivoActual = nuevoIndice;
        const items = karaokeLista.querySelectorAll(".karaoke-linea");
        items.forEach((el, idx) => {
            el.classList.toggle("activa", idx === nuevoIndice);
        });

        const activo = items[nuevoIndice];
        if (activo) {
            activo.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }
});


function habilitarBoton() {
    elHoras.textContent = "00";
    elMinutos.textContent = "00";
    elSegundos.textContent = "00";
    btnAbrir.disabled = false;
    btnAbrir.textContent = "✨ Abrir mi carta de Año Nuevo";
}

function actualizarContador() {
    if (MODO_PRUEBA) {
        habilitarBoton();
        return;
    }

    const diferencia = FECHA_OBJETIVO - Date.now();
    if (diferencia <= 0) {
        habilitarBoton();
        clearInterval(intervaloContador);
        return;
    }

    const horas = Math.floor(diferencia / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    elHoras.textContent = String(horas).padStart(2, "0");
    elMinutos.textContent = String(minutos).padStart(2, "0");
    elSegundos.textContent = String(segundos).padStart(2, "0");
}

function lanzarFuegos() {
    const colores = ["#f0d084", "#ffffff", "#f43f5e", "#38bdf8"];
    confetti({ particleCount: 90, spread: 80, origin: { y: 0.65 }, colors: colores });

    setTimeout(() => {
        confetti({ particleCount: 55, angle: 60, spread: 55, origin: { x: 0, y: 0.7 }, colors: colores });
        confetti({ particleCount: 55, angle: 120, spread: 55, origin: { x: 1, y: 0.7 }, colors: colores });
    }, 300);
}

/* =========================================================
   4. EVENTOS
   ========================================================= */
btnAbrir.addEventListener("click", () => {
    vistaContador.classList.add("d-none");
    vistaCarta.classList.remove("d-none");
    window.scrollTo({ top: 0, behavior: "smooth" });
    lanzarFuegos();
    reproducirMusica(false);
});

btnFuegos.addEventListener("click", lanzarFuegos);

btnMusic.addEventListener("click", () => {
    if (musicaSonando) pausarMusica();
    else reproducirMusica(false);
});

btnKaraokeInicio.addEventListener("click", () => reproducirMusica(true));

btnKaraokeToggle.addEventListener("click", () => {
    if (musicaSonando) pausarMusica();
    else reproducirMusica(false);
});

/* =========================================================
   5. CIELO ESTRELLADO ANIMADO + ESTRELLAS FUGACES
   ========================================================= */
function iniciarEstrellas() {
    const canvas = document.getElementById("cielo-estrellas");
    const ctx = canvas.getContext("2d");
    let w, h, estrellas = [], fugaces = [];

    function ajustarTamano() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
        estrellas = Array.from({ length: 95 }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 1.5 + 0.3,
            a: Math.random(),
            da: (Math.random() * 0.015 + 0.004) * (Math.random() < 0.5 ? 1 : -1)
        }));
    }

    function crearFugaz() {
        fugaces.push({
            x: Math.random() * w * 0.8,
            y: Math.random() * h * 0.4,
            vx: 7 + Math.random() * 4,
            vy: 3 + Math.random() * 2,
            vida: 1
        });
    }

    function dibujar() {
        ctx.clearRect(0, 0, w, h);

        estrellas.forEach((e) => {
            e.a += e.da;
            if (e.a <= 0.15 || e.a >= 1) e.da *= -1;
            ctx.beginPath();
            ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(245, 224, 166, ${e.a})`;
            ctx.fill();
        });

        if (Math.random() < 0.007) crearFugaz();

        fugaces = fugaces.filter((f) => f.vida > 0);
        fugaces.forEach((f) => {
            ctx.beginPath();
            ctx.moveTo(f.x, f.y);
            ctx.lineTo(f.x - f.vx * 6, f.y - f.vy * 6);
            ctx.strokeStyle = `rgba(240, 208, 132, ${f.vida})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();
            f.x += f.vx;
            f.y += f.vy;
            f.vida -= 0.02;
        });

        requestAnimationFrame(dibujar);
    }

    ajustarTamano();
    window.addEventListener("resize", ajustarTamano);
    dibujar();
}

renderizarLetra();
iniciarEstrellas();
const intervaloContador = setInterval(actualizarContador, 1000);
actualizarContador();