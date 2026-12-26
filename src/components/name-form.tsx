"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/button";
import { NAME_MAX_LENGTH } from "@/lib/player";
import { savePlayerName, usePlayerName } from "@/lib/storage";

/** `nextId` is the element to move to once the name is saved. */
export function NameForm({ nextId }: { nextId: string }) {
  const name = usePlayerName();
  const [isEditing, setIsEditing] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    savePlayerName(String(new FormData(event.currentTarget).get("name")));
    setIsEditing(false);
    const next = document.getElementById(nextId);
    next?.focus({ preventScroll: true });
    next?.scrollIntoView();
  }

  return (
    <div className="flex min-h-44 flex-col justify-center border-4 border-ink bg-paper p-5 shadow-hard sm:p-6">
      {name && !isEditing ? (
        <div className="flex flex-col items-start gap-4">
          <p className="max-w-full text-3xl display wrap-anywhere">Hi, {name}</p>
          <Button variant="paper" onClick={() => setIsEditing(true)}>
            Change name
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <label htmlFor="player-name" className="text-lg font-extrabold">
            Your name
          </label>
          <input
            id="player-name"
            name="name"
            defaultValue={name}
            autoFocus={isEditing}
            required
            pattern=".*\S.*"
            title="Type at least one letter or number"
            maxLength={NAME_MAX_LENGTH}
            autoComplete="nickname"
            className="min-h-12 w-full border-4 border-ink bg-paper px-3 text-lg font-bold"
          />
          <Button type="submit">Pick a game</Button>
        </form>
      )}
    </div>
  );
}
