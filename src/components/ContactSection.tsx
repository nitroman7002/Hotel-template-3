export default function ContactSection() {
    return (
        <section className="bg-white py-24">
            <div className="mx-auto max-w-7xl px-6 flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
                <h2 className="font-serif text-4xl text-gray-900 text-center md:text-left">
                    Contact
                </h2>

                <div className="flex w-full max-w-md gap-3">
                    <input
                        type="email"
                        placeholder="Email"
                        className="h-12 flex-1 rounded-full bg-gray-800 px-6 text-sm text-white outline-none"
                    />
                    <button className="h-12 rounded-full bg-teal-700 px-6 text-xs tracking-widest text-white">
                        GO
                    </button>
                </div>
            </div>
        </section>
    );
}
