import React, { useState, useEffect, useRef } from 'react';
import { ClipboardList, Sparkles, Check, SendHorizonal, TrendingUp } from 'lucide-react';


const EvaluacionTecnicaJustificacion = () => {
    const initialData = {
        justification: {
            id: 'justification',
            cardId: 'justification-card',
            title: 'Justificación',
            icon: ClipboardList,
            content: "La modernización del sistema de autenticación es crucial para mitigar las vulnerabilidades de seguridad actuales, que exponen a la organización a riesgos de acceso no autorizado. Además, la arquitectura existente dificulta la integración con nuevos servicios y aplicaciones, ralentizando la innovación. Este proyecto reemplazará el sistema obsoleto por una solución basada en OAuth 2.0, mejorando la seguridad y la escalabilidad."
        },
        benefitsAndAdvantages: {
            id: 'benefits_container',
            cardId: 'benefits-card',
            title: 'Beneficios y Ventajas',
            icon: TrendingUp, // UPDATED: Icon changed for clarity
            specificBenefits: {
                title: 'Beneficios Específicos',
                items: [
                    { id: 'benefit-1', text: "Reducción del 80% en incidentes de seguridad relacionados con credenciales." },
                    { id: 'benefit-2', text: "Disminución del tiempo de integración con nuevas aplicaciones de semanas a días." },
                    { id: 'benefit-3', text: "Habilitación de Single Sign-On (SSO) para todas las plataformas internas." }
                ]
            },
            competitiveAdvantages: {
                title: 'Ventajas Competitivas',
                items: [
                    { id: 'advantage-1', text: "Mejora la confianza del cliente al ofrecer un entorno más seguro." },
                    { id: 'advantage-2', text: "Acelera el time-to-market para nuevas funcionalidades que dependen de la autenticación." }
                ]
            }
        },
    };

    const [selectedContext, setSelectedContext] = useState(null);
    const [chatHistory, setChatHistory] = useState([]);
    const [userInput, setUserInput] = useState("");
    const [isLoadingAI, setIsLoadingAI] = useState(false);
    const [understandingStatus, setUnderstandingStatus] = useState({
        justification: 'none',
        'benefit-1': 'none',
        'benefit-2': 'none',
        'benefit-3': 'none',
        'advantage-1': 'none',
        'advantage-2': 'none',
    });

    const chatEndRef = useRef(null);
    const textareaRef = useRef(null);
    const cardRefs = useRef({});

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const scrollToBottomChat = () => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [userInput]);

    useEffect(scrollToBottomChat, [chatHistory]);

    const handleSelectContext = (context, cardId) => {
        setSelectedContext(context);
        setChatHistory([
            {
                sender: 'ai',
                text: `¡Excelente! Analicemos el punto sobre <strong>${context.title}</strong>. ¿Qué aspecto te genera más dudas o te gustaría explorar en detalle?`
            }
        ]);

        const node = cardRefs.current[cardId];
        if (node) {
            node.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!userInput.trim() || isLoadingAI) return;

        const newUserMessage = { sender: 'user', text: userInput };
        setChatHistory(prev => [...prev, newUserMessage]);
        setUserInput("");
        setIsLoadingAI(true);

        setTimeout(() => {
            const aiResponse = {
                sender: 'ai',
                text: `Tu pregunta sobre "${userInput}" es muy relevante. En el contexto de la <strong>${selectedContext.title}</strong>, ¿has considerado cómo impacta esto en los costos operativos a largo plazo?`
            };
            setChatHistory(prev => [...prev, aiResponse]);
            setIsLoadingAI(false);

            if (selectedContext?.id) {
                setUnderstandingStatus(prevStatus => {
                    const currentLevel = prevStatus[selectedContext.id];
                    let nextLevel = 'medium';
                    if (currentLevel === 'medium') nextLevel = 'good';
                    if (currentLevel === 'good') nextLevel = 'good';
                    return { ...prevStatus, [selectedContext.id]: nextLevel };
                });
            }
        }, 1500);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage(e);
        }
    };

    const SelectableContent = ({ item, cardId, children, status }) => {
        const isSelected = selectedContext?.id === item.id;
        return (
            <div>
                <div
                    onClick={() => handleSelectContext(item, cardId)}
                    className={`p-4 rounded-lg cursor-pointer transition-colors duration-200 ${isSelected ? 'ring-2 ring-steam-accent bg-steam-accent/10' : 'bg-steam-blue-light hover:bg-steam-blue-light/80'}`}
                >
                    {children}
                </div>
                {status && <UnderstandingIndicator status={status} />}
            </div>
        );
    };

    const UnderstandingIndicator = ({ status }) => {
        const dotStyle = "h-2 w-2 rounded-full";
        const colors = {
            none: ['bg-steam-text-muted/30', 'bg-steam-text-muted/30', 'bg-steam-text-muted/30'],
            low: ['bg-red-500', 'bg-steam-text-muted/30', 'bg-steam-text-muted/30'],
            medium: ['bg-yellow-500', 'bg-yellow-500', 'bg-steam-text-muted/30'],
            good: ['bg-steam-green', 'bg-steam-green', 'bg-steam-green'],
        };
        const currentColors = colors[status] || colors['none'];

        return (
            <div className="flex justify-end items-center gap-1.5 pt-2 pr-2">
                {currentColors.map((color, index) => (
                    <div key={index} className={`${dotStyle} ${color}`}></div>
                ))}
            </div>
        );
    };

    const ContenPanel = () => {
        return (
            <div className="md:w-1/2">
                {/* sticky para que el panel quede anclado mientras scrollea su propio contenido */}
                <div className="sticky top-8">
                    {/* Altura controlada + scroll independiente SIEMPRE visible */}
                    <div
                        className="max-h-[72vh] lg:max-h-[calc(100vh-10rem)] overflow-y-scroll pr-2 scroll-smooth scrollbar"
                    >
                        <section
                            ref={(el) => (cardRefs.current[initialData.justification.cardId] = el)}
                            className="bg-steam-blue shadow-sm border border-steam-blue-light rounded-lg border-l-4 border-l-steam-accent p-6 scroll-mt-8"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <initialData.justification.icon className="h-6 w-6 text-steam-text" />
                                <h2 className="text-lg font-bold text-steam-text">
                                    {initialData.justification.title}
                                </h2>
                            </div>
                            <SelectableContent
                                item={{
                                    id: initialData.justification.id,
                                    title: initialData.justification.title,
                                }}
                                cardId={initialData.justification.cardId}
                                status={understandingStatus.justification}
                            >
                                <p className="text-sm text-steam-text-muted leading-relaxed">
                                    {initialData.justification.content}
                                </p>
                            </SelectableContent>
                        </section>

                        <section
                            ref={(el) =>
                                (cardRefs.current[initialData.benefitsAndAdvantages.cardId] = el)
                            }
                            className="bg-steam-blue shadow-sm border border-steam-blue-light rounded-lg border-l-4 border-l-steam-accent p-6 scroll-mt-8 mt-6"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <initialData.benefitsAndAdvantages.icon className="h-6 w-6 text-steam-text" />
                                <h2 className="text-lg font-bold text-steam-text">
                                    {initialData.benefitsAndAdvantages.title}
                                </h2>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <h3 className="text-md font-semibold text-steam-text mb-2">
                                        {initialData.benefitsAndAdvantages.specificBenefits.title}
                                    </h3>
                                    <ul className="space-y-2">
                                        {initialData.benefitsAndAdvantages.specificBenefits.items.map(
                                            (item) => (
                                                <li key={item.id}>
                                                    <SelectableContent
                                                        item={{
                                                            id: item.id,
                                                            title: `Beneficio: ${item.text.substring(0, 30)}...`,
                                                        }}
                                                        cardId={initialData.benefitsAndAdvantages.cardId}
                                                        status={understandingStatus[item.id]}
                                                    >
                                                        <div className="flex items-start gap-3">
                                                            <Check className="h-4 w-4 text-steam-accent mt-0.5 shrink-0" />
                                                            <span className="text-sm text-steam-text-muted">
                                                                {item.text}
                                                            </span>
                                                        </div>
                                                    </SelectableContent>
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-md font-semibold text-steam-text mb-2">
                                        {initialData.benefitsAndAdvantages.competitiveAdvantages.title}
                                    </h3>
                                    <ul className="space-y-2">
                                        {initialData.benefitsAndAdvantages.competitiveAdvantages.items.map(
                                            (item) => (
                                                <li key={item.id}>
                                                    <SelectableContent
                                                        item={{
                                                            id: item.id,
                                                            title: `Ventaja: ${item.text.substring(0, 30)}...`,
                                                        }}
                                                        cardId={initialData.benefitsAndAdvantages.cardId}
                                                        status={understandingStatus[item.id]}
                                                    >
                                                        <div className="flex items-start gap-3">
                                                            <Check className="h-4 w-4 text-steam-accent mt-0.5 shrink-0" />
                                                            <span className="text-sm text-steam-text-muted">
                                                                {item.text}
                                                            </span>
                                                        </div>
                                                    </SelectableContent>
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        );

    }

    const Chat = () => {
        return (<div className="md:w-1/2">
            <div className="bg-steam-blue rounded-xl shadow-2xl border border-steam-blue-light sticky top-8 flex flex-col">
                <div className="p-4 border-b border-steam-blue-light flex items-center gap-3 shrink-0">
                    <Sparkles className="h-6 w-6 text-steam-accent" />
                    <h2 className="text-lg font-bold text-steam-text">Evaluación Interactiva</h2>
                </div>
                <div className="grow h-[60vh] overflow-y-scroll scrollbar p-4 space-y-4">
                    {!selectedContext ? (
                        <div className="text-center text-sm text-steam-text-muted h-full flex items-center justify-center">
                            <p>Selecciona un bloque de contenido a la izquierda para analizarlo.</p>
                        </div>
                    ) : (
                        chatHistory.map((msg, index) => (
                            <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-xs md:max-w-sm rounded-lg px-3 py-2 text-sm ${msg.sender === 'user' ? 'bg-steam-blue-light text-steam-text' : 'bg-steam-accent/20 text-steam-text'}`}>
                                    <p dangerouslySetInnerHTML={{ __html: msg.text }}></p>
                                </div>
                            </div>
                        ))
                    )}
                    {isLoadingAI && (
                        <div className="flex justify-start">
                            <div className="bg-steam-accent/20 rounded-lg px-3 py-2 text-sm inline-flex items-center gap-2">
                                <span className="animate-pulse">.</span><span className="animate-pulse delay-150">.</span><span className="animate-pulse delay-300">.</span>
                            </div>
                        </div>
                    )}
                    <div ref={chatEndRef} />
                </div>
                <div className="p-6 border-t border-steam-blue-light shrink-0">
                    <form onSubmit={handleSendMessage} className="flex items-end gap-3">
                        <textarea
                            ref={textareaRef}
                            rows="1"
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder={selectedContext ? "Escribe tu pregunta..." : "Selecciona un contexto"}
                            disabled={!selectedContext || isLoadingAI}
                            className="block w-full rounded-md border border-steam-blue-light bg-steam-blue-dark shadow-sm text-sm text-steam-text placeholder-steam-text-muted focus:border-steam-accent focus:ring-1 focus:ring-steam-accent focus:outline-none disabled:bg-steam-blue-light/50 disabled:cursor-not-allowed resize-none overflow-hidden min-h-[60px] p-3"
                        />
                        <button
                            type="submit"
                            disabled={!selectedContext || isLoadingAI}
                            className="bg-steam-accent text-white hover:bg-steam-accent-dark rounded-lg p-3 text-sm font-semibold disabled:bg-steam-text-muted/30 disabled:cursor-not-allowed shrink-0"
                        >
                            <SendHorizonal className="h-5 w-5" />
                        </button>
                    </form>
                </div>
            </div>
        </div>)
    }


    return (
        <div className="h-full p-4 sm:p-6 lg:p-8 font-sans bg-steam-blue-dark">
            <div className="flex flex-col md:flex-row gap-8 mx-auto">
                <ContenPanel />

                <Chat />
            </div>
        </div>
    );
};

export default EvaluacionTecnicaJustificacion;
