"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { communityPosts } from "@/lib/data";
import { useGame } from "@/components/GameProvider";

export default function CommunityPage() {
  const { showToast } = useGame();
  const [posts, setPosts] = useState(communityPosts);
  const [draft, setDraft] = useState({ title: "", content: "" });
  const [liked, setLiked] = useState({});

  const handlePost = (e) => {
    e.preventDefault();
    if (!draft.title.trim() || !draft.content.trim()) {
      showToast("Lengkapi judul dan isi post", "⚠️");
      return;
    }
    const newPost = {
      id: Date.now(),
      title: draft.title,
      content: draft.content,
      username: "Kamu",
      role: "Anggota Baru",
      likes: 0,
      comments: 0,
      avatar: "🙋",
      time: "baru saja",
    };
    setPosts((p) => [newPost, ...p]);
    setDraft({ title: "", content: "" });
    showToast("Post terkirim ke komunitas!", "🎉");
  };

  const toggleLike = (id) => {
    setLiked((l) => ({ ...l, [id]: !l[id] }));
    setPosts((arr) =>
      arr.map((p) =>
        p.id === id ? { ...p, likes: p.likes + (liked[id] ? -1 : 1) } : p
      )
    );
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-blue-50 via-white to-primary-50 p-6 sm:p-8">
        <div className="text-xs font-bold uppercase tracking-wide text-blue-600">
          Komunitas
        </div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">
          Diskusi gizi & cerita bareng 💬
        </h1>
        <p className="mt-1 max-w-xl text-sm text-gray-600">
          Bagikan tips, tanya jawab, dan dukungan antar orang tua, guru, dan ahli gizi.
        </p>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1 lg:sticky lg:top-24 lg:self-start">
          <h2 className="text-lg font-extrabold">Bagikan post</h2>
          <p className="text-sm text-gray-500">Cerita pengalaman atau ajukan pertanyaan.</p>

          <form onSubmit={handlePost} className="mt-4 space-y-3">
            <input
              value={draft.title}
              onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
              placeholder="Judul post"
              className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
            />
            <textarea
              rows={4}
              value={draft.content}
              onChange={(e) => setDraft((d) => ({ ...d, content: e.target.value }))}
              placeholder="Tulis cerita atau pertanyaanmu..."
              className="w-full resize-none rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
            />
            <Button type="submit" variant="primary" className="w-full">
              Kirim Post
            </Button>
          </form>
        </Card>

        <div className="space-y-4 lg:col-span-2">
          {posts.map((p) => (
            <Card key={p.id}>
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-2xl">
                  {p.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-extrabold">{p.username}</span>
                    <Badge color="primary">{p.role}</Badge>
                    <span className="text-xs text-gray-400">· {p.time}</span>
                  </div>
                  <h3 className="mt-1 text-base font-extrabold">{p.title}</h3>
                  <p className="mt-1 text-sm text-gray-600">{p.content}</p>

                  <div className="mt-3 flex items-center gap-4 text-xs font-semibold text-gray-500">
                    <button
                      onClick={() => toggleLike(p.id)}
                      className={`flex items-center gap-1 transition ${
                        liked[p.id] ? "text-secondary-500" : "hover:text-secondary-500"
                      }`}
                    >
                      <span>{liked[p.id] ? "❤️" : "🤍"}</span> {p.likes}
                    </button>
                    <button className="flex items-center gap-1 hover:text-primary-600">
                      💬 {p.comments}
                    </button>
                    <button className="flex items-center gap-1 hover:text-primary-600">
                      🔗 Bagikan
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
