/* eslint-disable @next/next/no-img-element -- Instagram CDN URLs expire and are rendered directly from the current server feed. */
"use client";
import { useState } from "react";
import Link from "next/link";
import type {
  InstagramFeed as Feed,
  InstagramVideo,
} from "@/lib/instagram-media";
import { Icon } from "./icons";

function VideoCard({ video }: { video: InstagramVideo }) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <article className="reel-card">
      <div className="reel-media">
        {playing && !failed ? (
          <video
            src={video.url}
            poster={video.thumbnail || undefined}
            controls
            autoPlay
            playsInline
            preload="none"
            onError={() => setFailed(true)}
            aria-label={video.caption.slice(0, 120)}
          />
        ) : (
          <button
            className="reel-play"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${video.caption.slice(0, 100)}`}
          >
            {video.thumbnail && !failed && (
              /* Meta hosts expiring, authenticated feed images. */ <img
                src={video.thumbnail}
                alt=""
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            )}
            <span>
              <Icon name="play" size={25} />
            </span>
          </button>
        )}
        {failed && (
          <div className="video-error">
            This video couldn’t load.{" "}
            <a href={video.permalink} target="_blank" rel="noreferrer">
              Watch on Instagram <Icon name="diagonal" size={16} />
            </a>
          </div>
        )}
        <span className="reel-label">
          <Icon name="instagram" size={16} /> FROM OUR INSTAGRAM
        </span>
      </div>
      <p>{video.caption}</p>
      <a
        className="text-link"
        href={video.permalink}
        target="_blank"
        rel="noreferrer"
      >
        View on Instagram <Icon name="diagonal" size={15} />
      </a>
    </article>
  );
}

export function InstagramFeed({
  initial,
  username,
  preview = false,
}: {
  initial: Feed;
  username: string;
  preview?: boolean;
}) {
  const [videos, setVideos] = useState(initial.videos);
  const [cursor, setCursor] = useState(initial.nextCursor);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  async function loadMore() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `/api/instagram?after=${encodeURIComponent(cursor || "")}`,
      );
      if (!response.ok)
        throw new Error(
          "The videos are taking a little longer to load. Please try again.",
        );
      const data: Feed = await response.json();
      setVideos((previous) => [
        ...previous,
        ...data.videos.filter((v) => !previous.some((p) => p.id === v.id)),
      ]);
      setCursor(data.nextCursor);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please try again.");
    } finally {
      setLoading(false);
    }
  }
  if (!videos.length && !cursor)
    return (
      <div className="instagram-empty">
        <div className="instagram-empty-art" aria-hidden="true">
          <span className="mini-sparkle">✳</span>
          <Icon name="instagram" size={48} />
          <span className="mini-heart">
            <Icon name="heart" size={25} />
          </span>
        </div>
        <div>
          <span className="pill">LIFE AT SMART CARE</span>
          <h3>
            Good work deserves
            <br />a closer look.
          </h3>
          <p>
            {initial.status === "unavailable"
              ? "Our videos are taking a little break. You can still explore our appliance care guides."
              : "Repairs, everyday care tips, and a peek behind the scenes. Our service stories will be here soon."}
          </p>
          {username ? (
            <a
              className="text-link"
              href={`https://www.instagram.com/${username}/`}
              target="_blank"
              rel="noreferrer"
            >
              Find us @{username} <Icon name="diagonal" size={18} />
            </a>
          ) : (
            <Link className="text-link" href="/guides">
              Explore our care guides <Icon name="diagonal" size={18} />
            </Link>
          )}
        </div>
        <div className="instagram-note">
          A LITTLE
          <br />
          <em>behind</em>
          <br />
          THE SCENES <Icon name="diagonal" size={30} />
        </div>
      </div>
    );
  return (
    <>
      <div className="reel-grid">
        {(preview ? videos.slice(0, 4) : videos).map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
      {!preview && cursor && (
        <div className="load-more">
          <button
            className="button button-outline"
            onClick={loadMore}
            disabled={loading}
          >
            {loading ? "Loading…" : "More from our workbench"}
            <Icon name="down" size={17} />
          </button>
        </div>
      )}
    </>
  );
}
