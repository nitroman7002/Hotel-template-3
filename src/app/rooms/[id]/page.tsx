import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RoomDetailMain from "@/components/RoomDetailMain";

// Next.js 14/15 дээр params нь Promise байдаг тул async ашиглана
export default async function RoomDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params;
    const id = resolvedParams.id;

    return (
        <div className="min-h-screen bg-white">
            <Header />
            <main className="pt-20">
                {/* ID-г консол дээр хэвлэж юу ирж байгааг шалгаж болно: console.log(id) */}
                <RoomDetailMain id={id} />
            </main>
            <Footer />
        </div>
    );
}