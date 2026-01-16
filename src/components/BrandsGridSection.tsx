import Image from 'next/image';

const brands = [
    { title: 'Hotels & Resorts', image: '/grid1.jpg' },
    { title: 'Living – Villas & Residences', image: '/grid2.jpg' },
    { title: 'Restaurants, Clubs & Bars', image: '/grid3.jpg' },
    { title: 'Puregray – Spas & Wellness', image: '/grid4.jpg' },
];

const BrandsGridSection = () => {
    return (
        <section className="mx-auto max-w-7xl px-6 py-24">
            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2">
                {brands.map((item) => (
                    <div key={item.title} className="text-center">
                        <div className="relative mx-auto h-72 w-full max-w-md overflow-hidden mb-6">
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-700 hover:scale-105"
                            />
                        </div>
                        <h3 className="font-serif text-lg md:text-xl text-gray-900">
                            {item.title}
                        </h3>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default BrandsGridSection;
