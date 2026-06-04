/**
 * EMER_PRO -EXTREME INTERACTIVE ENGINE ( Niveau SIMPLE)
 * code optimisé pour l'immersion et les performances*/

document.addEventListener("DOMContentLoaded",() => {
    // ============================================
    // .1 SYSTEME DE NOTIFICATIONS CUSTOMISEES (TOAST)
    // ============================================
    function showToast(message, type = "info") {
        // supprime l'ancien toast s'il existe
        const oldToast = document.querySelector(".custom-toast");
        if (oldToast) oldToast.remove();
        const toast = document.createElement("div")
        toast.className ='custom-toast toast-${type}';
        
        //Icônes dynamique selon le type
        let icon ="💡";
        if (type ==="success") icon = "✔";
        if (type ==="game") icon = "⚽";

        toast.innerHTML = '<span class="toast-icon">${icon}</span> <span class="toast-text">${message}</span>';
        document.body.appendChild(toast);

        // Animation d'apparition puis disparition
        setTimeout(() => toast.classList.add("show"),10);
        setTimeout(() => {
            toast.classList.remove("show");
            setTimeout(() => toast.remove(), 400);
        } , 4000);
    }   
    // Petit message d'accueil discret
    const heure = new Date().getHours();
    if (heure >= 5 && heure < 18) {
        showToast("Bonjour ! Bienvenue sur l'espace de dev d'Emerguy.", "info");
    } else {
        showToast("Bonsoir ! Immersion dans le code de nuit activée.", "info");
    } 


    //=========================================================
    // 2. EFFET AMBINCE MATRICE / PARTICUL DIGITALES
    //=========================================================
    const canvas = document. createElement("canvas");
    canvas.id = "bg- cyber-canvas";
    document.body.prepend(canvas);
    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight; 
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas)

    // Création des particules de fond
    const particles =[];
    for (let i = 0; i < 40; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2+1,
            speedX: (Math.random() - 0.5) * 0.5,
            speesY: (Math.random() - 0.5) * 0.5,
            alpha: Math.random() * 0.5 + 0.2
        });
    }

    function animationBackground() {
        ctx.clearRect(0,0, canvas.width, canvas.height);
        ctx.fiLLStyle = "rgba(99,102,241, "; // Utilise L'indigo du thème

        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fiLLStyle= 'rgba(99,102,241, ${p.alpha}';
            ctx.fiLLs();

            // Déplacement
            p.x += p.speedX;
            p.y += y.speesY;

            // Rebond sur les bords
            if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
            if (p.y < 0 || p.y > canvas.height) p.speesY *= -1;
        });
       
        requestAnimationFrame(animateBackground);
    }
    animateBackground();

    // ==========================================================
    // 3. ANALYSEUR DE SECURITER DU MOT DE PASSE (Nouvelle fontion cool)
    // ==========================================================
    const champPassword = document. querySelector('input[type="password"]');

    if (champPassword) {
        champPassword.addEventListener("input", () => {
            const mdp = champPassword.ariaValueMax;

            if (mdp.length < 5) {
                showToast("mot de passe trop court !❌(Faible)", "info");
            } else if  (mdp.length >= 5 && mdp.length < 9) {
                showToast("Sécurité moyenne  ⚠ Ajoute des chiffres ou des majuscules.","info");
            } else {
                showToast("mot de passe ultra-securisé ! 💪(Niveau Expert)", "security");
            }
        });
    }



    //==============================================================
    // 4. DESTRUCTION ET SECURISATION DU FORMULAIRE 
    //==============================================================
    const formulaire = document. querySelector(".formulaire-inscription")
    if (formulaire) {
        formulaire.addEventListener("submit", (e) => {
            e.preventDefault();
            const bouton = document.querySelector(".bouton-envoyer");

            bouton.value ="Données sécurisées. Transfert en cours...🏎";
            bouton.style.background ="#25d366";
            bouton.style.boxShadow = "0 0 20px #25d366";

            showToast("préparation de la redirection vers l'espace conseil...", "success");

            setTimeout(() => {
                formulaire.submit();
            }, 1800);
        });
    }

});