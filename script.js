document.addEventListener("DOMContentLoaded", () => {
    const traducoes = {
        pt: {
            titulo_pagina: "Samuel | Portfólio",
            nome: "Samuel",
            bem_vindo: "Bem-vindo ao meu portfólio",
            frase_principal: '"Sempre além do meu potencial"',
            frase_digitando: "Tenho 12 anos e este é o começo da minha jornada como programador.",
            sobre_titulo: "👋 Sobre mim",
            sobre_texto: "Tenho 12 anos e estou começando no mundo da programação. Meu objetivo é aprender cada vez mais e evoluir ano após ano.",
            redes_titulo: "🌐 Minhas redes",
            em_breve: "Em breve!",
            futuro_titulo: "🎯 Meu futuro",
            futuro_texto: "Quero trabalhar com tecnologia e programação.<br><br>Meu sonho é criar projetos que ajudem pessoas.<br><br>Estou começando agora, mas evoluindo um pouco a cada ano 🚀",
            referencias_titulo: "🏢 Empresas que me inspiram",
            rodape: "© 2026 - Meu Portfólio"
        },
        en: {
            titulo_pagina: "Samuel | Portfolio",
            nome: "Samuel",
            bem_vindo: "Welcome to my portfolio",
            frase_principal: '"Always beyond my potential"',
            frase_digitando: "I am 12 years old and this is the beginning of my journey as a developer.",
            sobre_titulo: "👋 About me",
            sobre_texto: "I am 12 years old and starting in the world of programming. My goal is to keep learning and evolving year after year.",
            redes_titulo: "🌐 My social networks",
            em_breve: "Coming soon!",
            futuro_titulo: "🎯 My future",
            futuro_texto: "I want to work with technology and programming.<br><br>My dream is to create projects that help people.<br><br>I am just starting, but improving every year 🚀",
            referencias_titulo: "🏢 Companies that inspire me",
            rodape: "© 2026 - My Portfolio"
        },
        es: {
            titulo_pagina: "Samuel | Portafolio",
            nome: "Samuel",
            bem_vindo: "Bienvenido a mi portafolio",
            frase_principal: '"Siempre más allá de mi potencial"',
            frase_digitando: "Tengo 12 años y este es el comienzo de mi viaje como programador.",
            sobre_titulo: "👋 Sobre mí",
            sobre_texto: "Tengo 12 años y estoy comenzando en el mundo de la programación. Mi objetivo es aprender cada vez más y mejorar año tras año.",
            redes_titulo: "🌐 Mis redes",
            em_breve: "¡Próximamente!",
            futuro_titulo: "🎯 Mi futuro",
            futuro_texto: "Quiero trabajar con tecnología y programación.<br><br>Mi sueño es crear proyectos que ayuden a las personas.<br><br>Estoy empezando ahora, pero mejorando cada año 🚀",
            referencias_titulo: "🏢 Empresas que me inspiran",
            rodape: "© 2026 - Mi Portafolio"
        },
        fr: {
            titulo_pagina: "Samuel | Portfolio",
            nome: "Samuel",
            bem_vindo: "Bienvenue sur mon portfolio",
            frase_principal: '"Toujours au-delà de mon potentiel"',
            frase_digitando: "J'ai 12 ans et c'est le début de mon parcours en programmation.",
            sobre_titulo: "👋 À propos de moi",
            sobre_texto: "J'ai 12 ans et je commence dans le monde de la programmation. Mon objectif est d'apprendre toujours plus et d'évoluer chaque année.",
            redes_titulo: "🌐 Mes réseaux",
            em_breve: "Bientôt !",
            futuro_titulo: "🎯 Mon futur",
            futuro_texto: "Je veux travailler dans la technologie et la programmation.<br><br>Mon rêve est de créer des projets qui aident les gens.<br><br>Je commence seulement, mais je m'améliore chaque année 🚀",
            referencias_titulo: "🏢 Entreprises qui m'inspirent",
            rodape: "© 2026 - Mon Portfolio"
        }
    };

    function mudarIdioma(lang) {
        const elementos = document.querySelectorAll("[data-i18n]");
        elementos.forEach(el => {
            const chave = el.getAttribute("data-i18n");
            if (traducoes[lang] && traducoes[lang][chave] !== undefined) {
                el.innerHTML = traducoes[lang][chave];
            }
        });

        document.title = traducoes[lang].titulo_pagina;
        
        // Efeito de digitação apenas na index
        const textoParaDigitar = traducoes[lang].frase_digitando;
        digitarTexto(textoParaDigitar);
    }

    let intervaloSaved;
    function digitarTexto(texto) {
        const elemento = document.getElementById("frase-digitando");
        if(!elemento) return; 
        elemento.innerHTML = ""; 
        clearInterval(intervaloSaved); 
        let i = 0;
        intervaloSaved = setInterval(() => {
            if (i < texto.length) {
                elemento.innerHTML += texto.charAt(i);
                i++;
            } else {
                clearInterval(intervaloSaved);
            }
        }, 50); 
    }

    const botoes = document.querySelectorAll(".idiomas-topo button");
    const langs = ["pt", "en", "es", "fr"]; 

    botoes.forEach((btn, index) => {
        btn.onclick = () => mudarIdioma(langs[index]);
    });

    mudarIdioma("pt");
});