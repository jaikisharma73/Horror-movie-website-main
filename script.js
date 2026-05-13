const movieDatabase = {
    "thehome": {
        title: "The Home",
        image: "images/thehomelist.jpg",
        description: "During community service at a retirement home, Max uncovers a dark secret hidden on the forbidden fourth floor.",
        trailer: "M4R0t_G7AOA"
    },
    "thenun": {
        title: "The Nun",
        image: "images/thenun.jpg",
        description: "The terrifying origin story of the demonic Nun Valak from The Conjuring universe.",
        trailer: "pzD9zGcUNrw"
    },
    "holynight": {
        title: "Holy Night",
        image: "images/holynightlist.webp",
        description: "Demon hunters rise to protect Seoul from terrifying supernatural darkness.",
        trailer: "bC0mJC71ciA"
    },
    "annabelle": {
        title: "Annabelle",
        image: "images/annabellelist.jpg",
        description: "A possessed doll unleashes horrifying supernatural terror on a young couple.",
        trailer: "paFgQNPGlsg"
    },
    "munjya": {
        title: "Munjya",
        image: "images/mujyalist.webp",
        description: "A terrifying spirit follows Bittu everywhere after being awakened from the dead.",
        trailer: "4SntbYkR-j8"
    },
    "noise": {
        title: "Noise",
        image: "images/noise.jpg",
        description: "A hearing-impaired woman becomes haunted by terrifying supernatural sounds.",
        trailer: "BwYkXQ890c0"
    },
    "boo": {
        title: "Boo",
        image: "images/boolist.webp",
        description: "A Halloween party becomes deadly when fictional horrors become real.",
        trailer: "M4R0t_G7AOA"
    },
    "diesirae": {
        title: "Dies Irae",
        image: "images/dies.webp",
        description: "A wealthy man's life spirals into supernatural chaos and terror.",
        trailer: "k10ETZ41q5o"
    },
    "evildead": {
        title: "Evil Dead Rise",
        image: "images/evillist.jpg",
        description: "Flesh-possessing demons destroy a family reunion in terrifying fashion.",
        trailer: "smktaFz_AAM"
    },
    "finaldestination": {
        title: "Final Destination",
        image: "images/destilist.avif",
        description: "Survivors escape death once, but death itself comes hunting them.",
        trailer: "lQCEK5ieMoI"
    },
    "vina": {
        title: "VINA",
        image: "images/vina.jpg",
        description: "Bloody terror spreads through a train as passengers struggle to survive.",
        trailer: "M4R0t_G7AOA"
    },
    "it": {
        title: "IT",
        image: "images/it.jpg",
        description: "A terrifying clown preys upon children in the town of Derry.",
        trailer: "M4R0t_G7AOA"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const userName = localStorage.getItem("userName");
    
    if (userName) {
        // Update the "Login" link to show the profile name
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            if (link.getAttribute('href') === 'login.html') {
                link.textContent = `Profile (${userName})`;
                link.setAttribute('href', '#');
                link.style.pointerEvents = 'none'; // Make it non-clickable
            }
        });
        
        // Add a Logout button to the navbar
        const nav = document.querySelector('.navbar-nav');
        if (nav && !document.querySelector('.logout-btn')) {
            const logoutLi = document.createElement('li');
            logoutLi.className = 'nav-item';
            
            const logoutBtn = document.createElement('a');
            logoutBtn.className = 'nav-link logout-btn';
            logoutBtn.href = '#';
            logoutBtn.textContent = 'Logout';
            logoutBtn.style.color = '#ff4d4d';
            logoutBtn.onclick = (e) => {
                e.preventDefault();
                localStorage.removeItem('userName');
                window.location.href = 'index.html'; // Redirect to home on logout
            };
            
            logoutLi.appendChild(logoutBtn);
            nav.appendChild(logoutLi);
        }

        // If user is already logged in and tries to access login.html, redirect them to home
        if (window.location.pathname.endsWith('login.html')) {
            window.location.href = 'index.html';
        }

        // Update the "Get Started" button
        const startBtn = document.querySelector('.start-btn');
        if (startBtn && startBtn.getAttribute('href') === 'login.html') {
            startBtn.setAttribute('href', 'list.html');
            startBtn.textContent = 'Go to Movie List';
        }
    }
});
