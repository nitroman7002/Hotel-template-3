import Image from "next/image";

const projects = [
    {
        title: "The Gray, Kings Polo",
        image: "/Coming1.jpg",
    },
    {
        title: "The Gray, Abuja Hotel and Residences",
        image: "/Coming2.jpg",
    },
    {
        title: "The Gray Laguna, the med",
        image: "/Coming3.jpg",
    },
];

export default function ComingUpSection() {
    return (
        <section className="bg-teal-800 py-24 text-white">
            <div className="mx-auto max-w-7xl px-6">
                {/* Title */}
                <h2 className="mb-16 text-center font-serif text-4xl">
                    Coming Up
                </h2>

                {/* Cards */}
                <div className="grid gap-10 md:grid-cols-3">
                    {projects.map((item, index) => (
                        <div key={index} className="text-center">
                            <div className="relative h-[420px] w-full overflow-hidden">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <p className="mt-4 text-sm font-light">
                                {item.title}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Button */}
                <div className="mt-16 flex justify-center">
                    <button className="rounded-full bg-gray-900 px-8 py-2 text-xs tracking-widest hover:bg-gray-700 transition">
                        MORE
                    </button>
                </div>
            </div>
        </section>
    );
}
