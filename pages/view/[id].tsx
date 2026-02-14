import { useRouter } from 'next/router';
import Head from 'next/head';

export default function Viewer() {
    const router = useRouter();
    const { id } = router.query;

    if (!router.isReady) {
        return <div className="flex h-screen items-center justify-center bg-black text-white">Loading...</div>;
    }

    if (!id) {
        return <div className="flex h-screen items-center justify-center bg-black text-white">Invalid Reel ID</div>;
    }

    return (
        <div className="flex flex-col h-screen bg-black text-white font-sans overflow-hidden">
            <Head>
                <title>No Insta - Private Viewer</title>
                <meta name="description" content="Watch Instagram Reels privately" />
                <link rel="icon" href="/favicon.png" />
            </Head>

            <header className="flex items-center justify-between p-4 border-b border-gray-800">
                <div className="flex items-center space-x-2">
                    <img src="/favicon.png" alt="Logo" className="w-8 h-8 rounded-full" />
                    <h1 className="text-xl font-bold bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">No Insta Needed</h1>
                </div>
                <a href="/" className="text-sm text-gray-400 hover:text-white transition-colors">Get Extension</a>
            </header>

            <main className="flex-1 flex items-center justify-center p-4">
                <div className="max-w-[400px] w-full h-[700px] bg-gray-900 rounded-3xl overflow-hidden shadow-2xl relative border border-gray-800/50">
                    {/* Instagram Embed */}
                    <iframe
                        src={`https://www.instagram.com/reel/${id}/embed`}
                        className="w-full h-full object-cover"
                        frameBorder="0"
                        scrolling="no"
                        allowTransparency={true}
                        allowFullScreen={true}
                    ></iframe>
                </div>
            </main>

            <footer className="p-4 text-center text-xs text-gray-500">
                <p>No Insta Needed is not affiliated with Instagram.</p>
            </footer>
        </div>
    );
}
