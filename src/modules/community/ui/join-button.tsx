"use client";

import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/ui/button";
import { useMemberships } from "../hooks/use-memberships";
import type { Community } from "../model/communities";

export function JoinButton({ community }: Readonly<{ community: Community }>) {
  const { joinedIds, isReady, toggleMembership } = useMemberships();
  const [hasError, setError] = useState(false);
  const isJoined = joinedIds.includes(community.id);
  const action = isJoined ? "Ayrıl" : "Katıl";

  return (
    <>
      <Button
        variant={isJoined ? "quiet" : "solid"}
        aria-label={`${community.name}: ${action}`}
        disabled={!isReady}
        onClick={() => setError(!toggleMembership(community.id))}
      >
        {isJoined ? <Check size={16} /> : <Plus size={16} />}
        {action}
      </Button>
      {hasError && (
        <p role="alert" className="text-sm text-flame">
          Tarayıcı kaydı reddetti, katılımın saklanamadı.
        </p>
      )}
    </>
  );
}
