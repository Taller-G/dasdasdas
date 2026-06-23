import React, { useEffect, useState } from 'react';
import './ClickCounterButton.css';

const ClickCounterButton = () => {
    const [count, setCount] = useState(() => {
        // Obtener el contador del localStorage, o 0 si no existe
        const savedCount = localStorage.getItem('clickCount');
        return savedCount ? parseInt(savedCount, 10) : 0;
    });

    useEffect(() => {
        // Guardar el contador en localStorage cada vez que cambia
        localStorage.setItem('clickCount', count);
    }, [count]);

    const handleClick = () => {
        const newCount = count + 1;
        setCount(newCount);
        if (newCount % 10 === 0) {
            // Activar la animación de confeti
            triggerConfetti();
        }
    };

    const triggerConfetti = () => {
        // Lógica para la animación de confeti
        const confettiContainer = document.createElement('div');
        confettiContainer.className = 'confetti';
        document.body.appendChild(confettiContainer);
        setTimeout(() => {
            document.body.removeChild(confettiContainer);
        }, 3000);
    };

    return (
        <button className='click-counter-button' onClick={handleClick}>
            Clics: {count}
        </button>
    );
};

export default ClickCounterButton;