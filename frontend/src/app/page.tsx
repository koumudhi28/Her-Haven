'use client';
import Header from '@/components/Header';
import { useAvatar } from '@avatechai/avatars/react';

export default function Home() {
  const { avatarDisplay } = useAvatar({
    avatarId: 'af3f42c9-d1d7-4e14-bd81-bf2e05fd11a3',
    scale: 1,
  });

  return (
    <main className="h-full">
      <Header />
      <div className="flex justify-center items-center mt-8">
        <div className="w-[500px] h-[500px] bg-white rounded-lg shadow-lg p-4">
          {avatarDisplay}
        </div>
      </div>
    </main>
  );
}
