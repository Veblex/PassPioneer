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
        <div className="flex flex-col gap-6">
            <form className="flex flex-col gap-2 mt-2" onSubmit={(e) => {
                e.preventDefault();
                createPost.mutate({ name });
            }} >
                <p className="text-xl">Create new post</p>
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
                    className="rounded-xl bg-secondary px-6 py-2 font-semibold transition hover:bg-secondary/80"
                    disabled={createPost.isPending}
                >
                    {createPost.isPending ? "Submitting..." : "Submit"}
                </button>
            </form>

            <section>
                <p className="text-lg">All your posts</p>
                <p className="truncate text-muted-foreground">
                    {latestPost ? (
                        <>Your most recent post: <span className="text-foreground">{latestPost.name}</span></>
                    ) : (
                        <>You have no posts yet.</>
                    )}
                </p>

                <div className="flex flex-col gap-2 mt-2">
                    {allPosts?.map((post, index) => (
                        <div key={index} className="bg-card p-4 rounded-xl">
                            <p>{post.name}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
