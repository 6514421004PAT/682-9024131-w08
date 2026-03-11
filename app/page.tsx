import SpotifyChart from './components/SpotifyChart';

async function getSpotifyData() {
  try {
    const res = await fetch('http://localhost:3000/api/spotify', { 
      cache: 'no-store',
      next: { revalidate: 0 } 
    });
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    console.error("Fetch error:", error);
    return [];
  }
}

export default async function HomePage() {
  const data = await getSpotifyData();

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col items-center py-12 px-4">
      
      {/* ส่วนหัวข้อ (Header) */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-[#1a202c] mb-2">
          Music Data Analytics 2024
        </h1>
        <p className="text-lg text-gray-600 font-medium">
          สรุปผลยอดสตรีมสูงสุดของศิลปินจากฐานข้อมูล Spotify
        </p>
      </header>

      {/* การ์ดแสดงกราฟ */}
      <div className="w-full max-w-5xl bg-white p-8 rounded-[30px] shadow-sm border border-gray-100">
        
        <h3 className="text-center text-gray-700 font-bold mb-6 text-lg">
          10 อันดับศิลปินที่มีจำนวนการสตรีมสูงสุด (2024)
        </h3>

        {data && data.length > 0 ? (
          <div className="h-[500px] w-full">
            <SpotifyChart data={data} />
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-red-500 font-bold text-xl">❌ ไม่สามารถดึงข้อมูลได้</p>
            <p className="text-gray-400 mt-2">โปรดตรวจสอบการเชื่อมต่อฐานข้อมูล MySQL (3307)</p>
          </div>
        )}
      </div>

      {/* ฟุตเตอร์บอกที่มาข้อมูล */}
      <footer className="mt-10 text-gray-400 text-sm flex flex-col items-center gap-2">
        <p>แหล่งข้อมูล: Kaggle - Most Streamed Spotify Songs 2024</p>
        <div className="h-1 w-20 bg-green-500 rounded-full"></div>
      </footer>
    </div>
  );
}