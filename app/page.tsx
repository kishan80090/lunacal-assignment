import TabsWidget from './components/TabsWidget';
import GalleryWidget from './components/GalleryWidget';

export default function Page() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="hidden md:block w-1/2"></div>
      <div className="w-full md:w-1/2 flex flex-col gap-6 p-6">
        <TabsWidget />
        <GalleryWidget />
      </div>
    </div>
  );
}
