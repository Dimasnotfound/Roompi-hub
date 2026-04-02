import { useEffect } from 'react';

type RoompiPageEmbedProps = {
  fileName: 'index.html' | 'produk.html' | 'forum.html' | 'kelas.html';
  title: string;
};

export function RoompiPageEmbed({ fileName, title }: RoompiPageEmbedProps) {
  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <main className="roompi-shell">
      <iframe
        key={fileName}
        className="roompi-frame"
        src={`/roompi-pages/${fileName}`}
        title={title}
      />
    </main>
  );
}
