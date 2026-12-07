import { useEffect, useRef, useState } from 'react';
import type { Video } from '../data/profile';

export default function YouTube({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);
  useEffect(() => { if (playing) player.current?.focus(); }, [playing]);

  return (
    <article className="video">
      <div className="video-frame">
        {playing ? (
          <iframe ref={player} title={video.title}
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${video.title} on YouTube`}>
            {video.thumbnail && <img src={video.thumbnail} loading="lazy" width="640" height="360" alt="" />}
            <span aria-hidden="true">▶</span>
          </button>
        )}
      </div>
      <p className="meta">{video.category}</p>
      <h3>{video.title}</h3>
      <a href={`https://www.youtube.com/watch?v=${video.id}`}>Watch on YouTube</a>
      {video.resources?.map(resource => <a key={resource.url} href={resource.url}>{resource.label}</a>)}
    </article>
  );
}
