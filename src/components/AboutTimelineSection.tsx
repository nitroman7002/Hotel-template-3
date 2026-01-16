"use client";

import { useRef, useEffect } from "react";

export const timeline = [
    {
        year: "1997",
        title: "ONE ALDWYCH, LONDON",
        desc: "Creation, concept design, development and opening by Campbell Gray as a Leading Hotel of the World, to great acclaim",
    },
    {
        year: "2001",
        title: "CARLISLE BAY, ANTIGUA",
        desc: "Creation, concept design and opening by Campbell Gray as a Leading Hotel of the World",
    },
    {
        year: "2008",
        title: "DUKES HOTEL, LONDON",
        desc: "Renovation by Campbell Gray Hotels and reopening as a Leading Hotel of the World",
    },
    {
        year: "2009",
        title: "LE GRAY, BEIRUT",
        desc: "Creation, concept design and opening by Campbell Gray Hotels",
    },
    {
        year: "2015",
        title: "CAMPBELL GRAY HOTELS",
        desc: "Acquisition of Campbell Gray Hotels by the Audeh Group",
    },
    {
        year: "2017",
        title: "THE PHOENICIA, MALTA",
        desc: "Concept redesign and reopening after full renovation",
    },
    {
        year: "2018",
        title: "THE MACHRIE, ISLAY",
        desc: "Concept redesign and reopening after full links and hotel renovation",
    },
    {
        year: "2018",
        title: "CAMPBELL GRAY LIVING, AMMAN",
        desc: "Opening of Campbell Gray Living, Amman; Campbell Gray Hotels' first mixed used commercial development.",
    },
    {
        year: "2019",
        title: "THE MACHRIE, ISLAY",
        desc: "Concept redesign and reopening after full links and hotel renovation",
    },
];

export default function TimelineSection() {
    const scrollRef = useRef<HTMLDivElement>(null);

    // drag refs
    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollStart = useRef(0);

    /* -----------------------------
       Mouse drag
    ----------------------------- */
    const onMouseDown = (e: React.MouseEvent) => {
        if (!scrollRef.current) return;
        isDragging.current = true;
        startX.current = e.clientX;
        scrollStart.current = scrollRef.current.scrollLeft;
    };

    const stopDrag = () => {
        isDragging.current = false;
    };

    const onMouseMove = (e: React.MouseEvent) => {
        if (!isDragging.current || !scrollRef.current) return;
        e.preventDefault();
        const walk = (e.clientX - startX.current) * 1.4;
        scrollRef.current.scrollLeft = scrollStart.current - walk;
    };

    /* -----------------------------
       Wheel → horizontal
    ----------------------------- */
    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        const onWheel = (e: WheelEvent) => {
            e.preventDefault();
            el.scrollLeft += e.deltaY * 0.9;
        };

        el.addEventListener("wheel", onWheel, { passive: false });
        return () => el.removeEventListener("wheel", onWheel);
    }, []);

    /* -----------------------------
       Arrow scroll
    ----------------------------- */
    const scroll = (dir: "left" | "right") => {
        if (!scrollRef.current) return;
        scrollRef.current.scrollBy({
            left: dir === "left" ? -420 : 420,
            behavior: "smooth",
        });
    };

    return (
        <section className="relative bg-white h-[90vh] overflow-hidden">
            {/* Title */}
            <h2 className="absolute top-20 left-1/2 -translate-x-1/2 text-[42px] font-light tracking-wide">
                The Journey So Far
            </h2>

            {/* Arrows */}
            <button
                onClick={() => scroll("left")}
                className="absolute left-10 top-1/2 z-20 w-11 h-11 rounded-full border border-gray-300 bg-white flex items-center justify-center text-lg hover:bg-gray-50 transition"
            >
                ←
            </button>
            <button
                onClick={() => scroll("right")}
                className="absolute right-10 top-1/2 z-20 w-11 h-11 rounded-full border border-gray-300 bg-white flex items-center justify-center text-lg hover:bg-gray-50 transition"
            >
                →
            </button>

            {/* Scroll container */}
            <div
                ref={scrollRef}
                className="absolute inset-0 top-44 overflow-x-auto overflow-y-hidden cursor-grab active:cursor-grabbing"
                onMouseDown={onMouseDown}
                onMouseUp={stopDrag}
                onMouseLeave={stopDrag}
                onMouseMove={onMouseMove}
            >
                <div className="relative min-w-[1900px] h-full px-40">
                    {/* Center line */}
                    <div className="absolute top-1/2 left-0 w-full h-px bg-gray-200" />

                    <div className="relative flex justify-between items-center h-full">
                        {timeline.map((item, i) => (
                            <div key={i} className="relative w-72 h-full flex justify-center">

                                {/* TOP CARD */}
                                {i % 2 === 0 && (
                                    <div className="absolute top-[10%] w-72 text-center">
                                        <div className="bg-white border border-gray-200 px-6 py-5">
                                            <h3 className="text-[13px] tracking-[0.2em] text-teal-700 mb-3 uppercase">
                                                {item.title}
                                            </h3>
                                            <p className="text-xs text-gray-600 leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>
                                        <div className="mx-auto mt-7 h-16 w-px bg-gray-300" />
                                    </div>
                                )}

                                {/* DOT + YEAR */}
                                <div className="absolute top-1/2 -translate-y-1/2 text-center z-10">
                                    <div className="w-11 h-11 rounded-full border-2 border-teal-700 bg-white flex items-center justify-center mx-auto">
                                        <span className="text-xs font-semibold text-teal-700">
                                            CG
                                        </span>
                                    </div>
                                    <p className="mt-4 text-sm text-gray-500">
                                        {item.year}
                                    </p>
                                </div>

                                {/* BOTTOM CARD */}
                                {i % 2 !== 0 && (
                                    <div className="absolute bottom-[10%] w-72 text-center">
                                        <div className="mx-auto mb-7 h-16 w-px bg-gray-300" />
                                        <div className="bg-white border border-gray-200 px-6 py-5">
                                            <h3 className="text-[13px] tracking-[0.2em] text-teal-700 mb-3 uppercase">
                                                {item.title}
                                            </h3>
                                            <p className="text-xs text-gray-600 leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                )}

                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
