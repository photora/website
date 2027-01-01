import { useEffect } from 'react';

useEffect(() => {
  // Attendre que tout soit chargé
  const timer = setTimeout(() => {
    document.body.style.backgroundColor = "#000";
    
    // Cacher TOUT le contenu original
    const allElements = document.querySelectorAll('body > *');
    allElements.forEach((el) => {
      if (!el.classList.contains('bobby-deface')) {
        el.style.display = 'none';
      }
    });

    // Créer l'overlay
    const overlay = document.createElement('div');
    overlay.className = 'bobby-deface';
    overlay.innerHTML = '<div style="font-size:80px;color:red;font-weight:bold;text-shadow:2px 2px 0 #000;text-align:center;z-index:999999;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%)">DEFACED BY BOBBY</div>';
    
    // Forcer l'ajout au DOM
    document.body.appendChild(overlay);
    
    // S'assurer qu'il reste au-dessus
    overlay.style.zIndex = "2147483647";
  }, 2000); // Attend 2 secondes pour être sûr que le site a fini de charger

  return () => clearTimeout(timer);
}, []);
