"use client";

import { useState } from "react";

import { api } from "~/trpc/react";

export function LatestPost() {
    const [latestPost] = api.post.getLatest.useSuspenseQuery();
    const [allPosts] = api.post.getAll.useSuspenseQuery();

    const utils = api.useUtils();
    const [name, setName] = useState("");
    const createPost = api.post.create.useMutation({
        onSuccess: async () => {
            await utils.post.invalidate();
            setName("");
        },
    });

    return (
        <div className="w-full max-w-xs">
            {latestPost ? (
                <p className="truncate">Your most recent post: {latestPost.name}</p>
            ) : (
                <p>You have no posts yet.</p>
            )}

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    createPost.mutate({ name });
                }}
                className="flex flex-col gap-2 mt-2"
            >
                <input
                    type="text"
                    placeholder="Title"
                    value={name}
                    minLength={1}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full rounded-xl px-4 py-2"
                />
                <button
                    type="submit"
                    className="rounded-xl bg-white/10 px-10 py-3 font-semibold transition hover:bg-white/20"
                    disabled={createPost.isPending}
                >
                    {createPost.isPending ? "Submitting..." : "Submit"}
                </button>
            </form>

            <div>
                <p>Posts</p>
                <div className="flex flex-col gap-2">
                    {allPosts ? allPosts.map((post, index) => (
                        <div key={index} className="bg-card p-4 rounded-xl">
                            <p>Name: {post.name}</p>
                            <p>CreatedBy: {post.createdById}</p>
                        </div>
                    )) : (<p>No posts found</p>)}
                </div>
            </div>
        </div>
    );
}
