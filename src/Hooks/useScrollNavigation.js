import { useState, useRef, useEffect } from 'react';

export default function useScrollNavigation(dependencies = []) {
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);
    const scrollContainerRef = useRef(null);

    const checkScroll = () => {
        const el = scrollContainerRef.current;
        if (el) {
            const hasOverflow = el.scrollWidth > el.clientWidth;
            setCanScrollLeft(el.scrollLeft > 5);
            setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 5);
        }
    };

    useEffect(() => {
        const el = scrollContainerRef.current;
        checkScroll();

        el?.addEventListener('scroll', checkScroll);
        window.addEventListener('resize', checkScroll);

        return () => {
            el?.removeEventListener('scroll', checkScroll);
            window.removeEventListener('resize', checkScroll);
        };
    }, dependencies);

    const handleScroll = (direction) => {
        const el = scrollContainerRef.current;
        if (el) {
            const targetScrollLeft = direction === 'left' ? 0 : el.scrollWidth - el.clientWidth;
            el.scrollTo({ left: targetScrollLeft, behavior: 'smooth' });
        }
    };

    return { canScrollLeft, canScrollRight, scrollContainerRef, handleScroll };
}
