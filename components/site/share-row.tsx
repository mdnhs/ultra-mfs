"use client"

import { useState } from "react"

import { Icon } from "@/components/site/icon"
import { Button } from "@/components/ui/button"

const share =
  "size-10 cursor-pointer rounded-full bg-navy-900 hover:bg-navy-700"

export function ShareRow() {
  const [status, setStatus] = useState("")

  function shareOnLinkedIn() {
    const url = encodeURIComponent(window.location.href)
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      "_blank",
      "noopener,noreferrer"
    )
  }

  // Skype has been retired and Instagram has no share URL, so both copy the link.
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setStatus("Link copied")
    } catch {
      setStatus("Copy the address from your browser")
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <p className="text-base leading-normal font-bold">Share this post</p>
      <Button
        size="icon-lg"
        className={share}
        aria-label="Share on LinkedIn"
        onClick={shareOnLinkedIn}
      >
        <Icon name="linkedin" size={18} />
      </Button>
      <Button
        size="icon-lg"
        className={share}
        aria-label="Copy link to share on Skype"
        onClick={copyLink}
      >
        <Icon name="skype" size={18} />
      </Button>
      <Button
        size="icon-lg"
        className={share}
        aria-label="Copy link to share on Instagram"
        onClick={copyLink}
      >
        <Icon name="instagram-share" size={18} />
      </Button>
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
    </div>
  )
}
